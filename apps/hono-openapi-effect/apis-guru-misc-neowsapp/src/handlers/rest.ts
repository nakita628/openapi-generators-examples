import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  NearEarthObjectSchema,
  NearEarthObjectListSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

export const restHandler = new Hono()
  .get(
    '/rest/v1/feed',
    describeRoute({
      deprecated: false,
      description:
        'Get a list of Near Earth Objects within a date range, The max range in one query is 7 days',
      operationId: 'retrieveNearEarthObjectFeed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NearEarthObjectListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects by date',
      tags: ['feed'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/feed/today',
    describeRoute({
      deprecated: false,
      description: 'Get a list of Near Earth Objects for today',
      operationId: 'retrieveNEOFeedToday',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NearEarthObjectListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects for today',
      tags: ['feed'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/browse',
    describeRoute({
      deprecated: false,
      description: 'Retieve a paginated list of Near Earth Objects',
      operationId: 'browseNearEarthObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NearEarthObjectSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Browse the Near Earth Objects service',
      tags: ['neo'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/sentry',
    describeRoute({
      deprecated: false,
      description: 'Retrieves Near Earth Objects listed in the NASA sentry data set',
      operationId: 'retrieveSentryRiskData',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentryObjectPagingDtoSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objects',
      tags: ['neosentry'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/sentry/:asteroid_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves Sentry Near Earth Object by ID',
      operationId: 'retrieveSentryRiskDataById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentryImpactRiskObjectSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objectby ID ',
      tags: ['neosentry'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/:asteroid_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieve a Near Earth Objects with a given id',
      operationId: 'retrieveNearEarthObjectById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NearEarthObjectSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects by id',
      tags: ['neo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/stats',
    describeRoute({
      deprecated: false,
      description: 'retrieveCurrentNeoStatistics',
      operationId: 'retrieveCurrentNeoStatistics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatisticsSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get the Near Earth Object data set totals',
      tags: ['stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
