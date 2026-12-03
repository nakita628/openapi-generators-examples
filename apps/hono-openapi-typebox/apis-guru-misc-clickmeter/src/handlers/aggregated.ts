import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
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

export const aggregatedHandler = new Hono()
  .get(
    '/aggregated',
    describeRoute({
      deprecated: false,
      operationId: 'Aggregated_GetStatisticsSingle',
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
      summary: 'Retrieve statistics about this customer for a timeframe',
      tags: ['Aggregated'],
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
          onlyFavorites: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/list',
    describeRoute({
      deprecated: false,
      operationId: 'Aggregated_GetStatisticsList',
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
        'Retrieve statistics about this customer for a timeframe grouped by some temporal entity (day/week/month)',
      tags: ['Aggregated'],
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
          groupBy: Type.Optional(Type.Union([Type.Literal('week'), Type.Literal('month')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/conversions',
    describeRoute({
      deprecated: false,
      operationId: 'Aggregated_GetConversionsSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about a subset of conversions for a timeframe with conversions data',
      tags: ['Aggregated'],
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
          sortBy: Type.Optional(Type.String()),
          sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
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
          textSearch: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/datapoints',
    describeRoute({
      deprecated: false,
      operationId: 'Aggregated_GetDatapointsSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
      tags: ['Aggregated'],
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
          type: Type.Union([Type.Literal('tp'), Type.Literal('tl')]),
          fromDay: Type.Optional(Type.String()),
          toDay: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('deleted'),
              Type.Literal('active'),
              Type.Literal('paused'),
              Type.Literal('spam'),
            ]),
          ),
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
          sortBy: Type.Optional(Type.String()),
          sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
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
          groupId: Type.Optional(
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
          textSearch: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aggregated/summary/groups',
    describeRoute({
      deprecated: false,
      operationId: 'Aggregated_GetGroupsSummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve statistics about a subset of groups for a timeframe with groups data',
      tags: ['Aggregated'],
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
          sortBy: Type.Optional(Type.String()),
          sortDirection: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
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
          textSearch: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
