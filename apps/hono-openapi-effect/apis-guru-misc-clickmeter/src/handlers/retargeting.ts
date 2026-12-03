import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiCoreDtoRetargetingRetargetingScriptSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const retargetingHandler = new Hono()
  .get(
    '/retargeting',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'List of all the retargeting scripts associated to the user',
      tags: ['Retargeting'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/retargeting',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Creates a retargeting script',
      tags: ['Retargeting'],
    }),
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          script: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/count',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of retargeting scripts',
      tags: ['Retargeting'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/:id',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a retargeting script object',
      tags: ['Retargeting'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/retargeting/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Updates a retargeting script',
      tags: ['Retargeting'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiCoreDtoRetargetingRetargetingScriptSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          script: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/retargeting/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Deletes a retargeting script (and remove associations)',
      tags: ['Retargeting'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/:id/datapoints',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_GetDatapoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'List of all the datapoints associated to the retargeting script.',
      tags: ['Retargeting'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tags: Schema.optionalKey(Schema.String),
          textSearch: Schema.optionalKey(Schema.String),
          onlyFavorites: Schema.optionalKey(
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
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retargeting/:id/datapoints/count',
    describeRoute({
      deprecated: false,
      operationId: 'Retargeting_GetDatapointsCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Count the datapoints associated to the retargeting script.',
      tags: ['Retargeting'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tags: Schema.optionalKey(Schema.String),
          textSearch: Schema.optionalKey(Schema.String),
          onlyFavorites: Schema.optionalKey(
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
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
