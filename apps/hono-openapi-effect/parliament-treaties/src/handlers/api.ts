import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceSchema,
  TreatyResourceCollectionSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    describeRoute({
      operationId: 'GetBusinessItemById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceSchema)),
            },
          },
          description: 'The requested business item',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the item doesn't exist" },
      },
      summary: 'Returns business item by ID.',
      tags: ['BusinessItem'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Business item with the ID specified',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/GovernmentOrganisation',
    describeRoute({
      operationId: 'GetOrganisations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all government organisations.',
      tags: ['GovernmentOrganisation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SeriesMembership',
    describeRoute({
      operationId: 'GetSeriesMemberships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SeriesMembershipResourceCollectionSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all series memberships.',
      tags: ['SeriesMembership'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty',
    describeRoute({
      operationId: 'GetTreaties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TreatyResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(TreatyResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(TreatyResourceCollectionSchema)),
            },
          },
          description: 'A list of treaties',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of treaties.',
      tags: ['Treaty'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchText: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Treaties which contains the search text specified',
            }),
          ),
          GovernmentOrganisationId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt32(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ),
                ),
              ),
            ).annotate({ description: 'Treaties with the government organisation id specified' }),
          ),
          Series: Schema.optionalKey(SeriesMembershipTypeSchema),
          ParliamentaryProcess: Schema.optionalKey(ParliamentaryProcessSchema),
          DebateScheduled: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ).annotate({ description: 'Treaties which contain a scheduled debate' }),
          ),
          MotionToNotRatify: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ).annotate({ description: 'Treaties which contain a motion to not ratify' }),
          ),
          RecommendedNotRatify: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            ).annotate({ description: 'Treaties which are recommended to not ratify' }),
          ),
          House: Schema.optionalKey(HouseSchema),
          Skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({
                description: 'The number of records to skip from the first, default is 0',
              }),
          ),
          Take: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ description: 'The number of records to return, default is 20' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id',
    describeRoute({
      operationId: 'GetTreatyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TreatyResourceSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(TreatyResourceSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(TreatyResourceSchema)) },
          },
          description: 'Details of the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the treaty can't be found" },
      },
      summary: 'Returns a treaty by ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({ description: 'Treaty with ID specified' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByTreatyId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema)),
            },
          },
          description: 'The business items for the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'If the treaty cannot be found' },
      },
      summary: 'Returns business items belonging to the treaty with ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Business items belonging to treaty with the ID specified',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
