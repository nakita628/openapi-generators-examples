import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ItineraryPriceMetricSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsItineraryPriceMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          originIataCode: Schema.String.check(
            Schema.isPattern(/[a-zA-Z]{3}/),
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ),
          destinationIataCode: Schema.String.check(
            Schema.isPattern(/[a-zA-Z]{3}/),
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ),
          departureDate: Schema.String,
          currencyCode: Schema.String.check(
            Schema.isPattern(/[a-zA-Z]{3}/),
            Schema.makeFilter((input) => [...input].length === 3, {
              expected: 'a string of 3 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('EUR'))),
          oneWay: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ItineraryPriceMetricSchema)),
          meta: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'URL value',
                }),
              ),
              methods: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
                ).annotate({ description: 'HTTP methods supported by the sibling URI' }),
              ),
            }).annotate({ description: 'Links related to the returned objects(s)' }),
          ),
          warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
