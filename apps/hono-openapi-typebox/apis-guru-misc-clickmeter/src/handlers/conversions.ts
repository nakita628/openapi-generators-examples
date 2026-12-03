import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreRequestsConversionPatchBodySchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodyBatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const conversionsHandler = new Hono()
  .get(
    '/conversions',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a list of conversions',
      tags: ['Conversions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
          textSearch: Type.Optional(Type.String()),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a conversion',
      tags: ['Conversions'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(Type.String()),
          creationDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(Type.String()),
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.Union([Type.Literal('Http'), Type.Literal('Https')])),
          value: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/aggregated/list',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetStatisticsAllList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about this customer for a timeframe related to a subset of conversions grouped by some temporal entity (day/week/month)',
      tags: ['Conversions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeFrame: Type.Union([
            Type.Literal('today'),
            Type.Literal('yesterday'),
            Type.Literal('last7'),
            Type.Literal('last30'),
            Type.Literal('lastmonth'),
            Type.Literal('currentmonth'),
            Type.Literal('previousmonth'),
            Type.Literal('last90'),
            Type.Literal('last120'),
            Type.Literal('last180'),
            Type.Literal('last12months'),
            Type.Literal('lastyear'),
            Type.Literal('currentyear'),
            Type.Literal('beginning'),
            Type.Literal('custom'),
          ]),
          fromDay: Type.Optional(Type.String()),
          toDay: Type.Optional(Type.String()),
          status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
          groupBy: Type.Optional(Type.Union([Type.Literal('week'), Type.Literal('month')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/count',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a count of conversions',
      tags: ['Conversions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('deleted'), Type.Literal('active')])),
          textSearch: Type.Optional(Type.String()),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve conversion specified by id',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions/:conversionId',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update conversion specified by id',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreDtoConversionsConversionSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(Type.String()),
          creationDate: Type.Optional(
            Type.String({
              description: ' (A date in "YmdHis" format)',
              examples: ['20120203120530'],
            }),
          ),
          deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(Type.String()),
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          protocol: Type.Optional(Type.Union([Type.Literal('Http'), Type.Literal('Https')])),
          value: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversions/:conversionId',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete conversion specified by id',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetStatisticsSingle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve statistics about this conversion for a timeframe',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeFrame: Type.Union([
            Type.Literal('today'),
            Type.Literal('yesterday'),
            Type.Literal('last7'),
            Type.Literal('last30'),
            Type.Literal('lastmonth'),
            Type.Literal('currentmonth'),
            Type.Literal('previousmonth'),
            Type.Literal('last90'),
            Type.Literal('last120'),
            Type.Literal('last180'),
            Type.Literal('last12months'),
            Type.Literal('lastyear'),
            Type.Literal('currentyear'),
            Type.Literal('beginning'),
            Type.Literal('custom'),
          ]),
          fromDay: Type.Optional(Type.String()),
          toDay: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          favourite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hourly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated/list',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetStatisticsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about this conversion for a timeframe grouped by some temporal entity (day/week/month)',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeFrame: Type.Union([
            Type.Literal('today'),
            Type.Literal('yesterday'),
            Type.Literal('last7'),
            Type.Literal('last30'),
            Type.Literal('lastmonth'),
            Type.Literal('currentmonth'),
            Type.Literal('previousmonth'),
            Type.Literal('last90'),
            Type.Literal('last120'),
            Type.Literal('last180'),
            Type.Literal('last12months'),
            Type.Literal('lastyear'),
            Type.Literal('currentyear'),
            Type.Literal('beginning'),
            Type.Literal('custom'),
          ]),
          fromDay: Type.Optional(Type.String()),
          toDay: Type.Optional(Type.String()),
          groupBy: Type.Optional(Type.Union([Type.Literal('week'), Type.Literal('month')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/datapoints',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetDatapoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a list of datapoints connected to this conversion',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(Type.Union([Type.Literal('tp'), Type.Literal('tl')])),
          status: Type.Optional(
            Type.Union([
              Type.Literal('deleted'),
              Type.Literal('active'),
              Type.Literal('paused'),
              Type.Literal('spam'),
            ]),
          ),
          tags: Type.Optional(Type.String()),
          textSearch: Type.Optional(Type.String()),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/batch/patch',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Modify the association between a conversion and multiple datapoints',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreRequestsPatchBodyBatchSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          PatchRequests: Type.Optional(
            Type.Array(
              Type.Object({
                Action: Type.Optional(Type.String()),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/datapoints/count',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetDatapointsCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a count of datapoints connected to this conversion',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
          textSearch: Type.Optional(Type.String()),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/patch',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_Patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Modify the association between a conversion and a datapoint',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreRequestsConversionPatchBodySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Optional(Type.String()),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ReplaceId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/hits',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_GetHits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve the list of events related to this conversion.',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeframe: Type.Union([
            Type.Literal('yesterday'),
            Type.Literal('last7'),
            Type.Literal('last30'),
            Type.Literal('lastmonth'),
            Type.Literal('currentmonth'),
            Type.Literal('previousmonth'),
            Type.Literal('last90'),
            Type.Literal('last120'),
            Type.Literal('last180'),
            Type.Literal('custom'),
          ]),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          fromDay: Type.Optional(Type.String()),
          toDay: Type.Optional(Type.String()),
          filter: Type.Optional(
            Type.Union([
              Type.Literal('spiders'),
              Type.Literal('uniques'),
              Type.Literal('nonuniques'),
              Type.Literal('conversions'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/notes',
    describeRoute({
      deprecated: false,
      operationId: 'Conversions_PatchNotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Fast patch the "notes" field of a conversion',
      tags: ['Conversions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          conversionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)),
    validator('form', toStandardSchemaV1(ApiCoreRequestsGenericTextPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
