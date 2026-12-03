import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
} from '../components'

const t = initTRPC.create()

export const aggregatedRouter = t.router({
  getAggregated: t.procedure
    .input(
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
          hourly: Schema.optionalKey(Schema.Boolean),
          onlyFavorites: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedList: t.procedure
    .input(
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
    )
    .output(
      Schema.toStandardSchemaV1(
        ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryConversions: t.procedure
    .input(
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
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          textSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryDatapoints: t.procedure
    .input(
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
          favourite: Schema.optionalKey(Schema.Boolean),
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          groupId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          textSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAggregatedSummaryGroups: t.procedure
    .input(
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
          favourite: Schema.optionalKey(Schema.Boolean),
          sortBy: Schema.optionalKey(Schema.String),
          sortDirection: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          textSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoAggregatedAggregatedSummaryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
