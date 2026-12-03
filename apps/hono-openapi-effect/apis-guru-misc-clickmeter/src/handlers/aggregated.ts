import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
} from '../components'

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
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          hourly: Schema.optionalKey(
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
          onlyFavorites: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literals(['week', 'month'])),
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
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          textSearch: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          type: Schema.Literals(['tp', 'tl']),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active', 'paused', 'spam'])),
          tag: Schema.optionalKey(Schema.String),
          favourite: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          groupId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          textSearch: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.Literals([
            'today',
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'last12months',
            'lastyear',
            'currentyear',
            'beginning',
            'custom',
          ]),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['deleted', 'active'])),
          tag: Schema.optionalKey(Schema.String),
          favourite: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          textSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
