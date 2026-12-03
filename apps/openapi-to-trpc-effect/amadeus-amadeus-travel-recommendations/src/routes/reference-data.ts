import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MetaSchema, RecommendedLocationSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const referenceDataRouter = t.router({
  getReferenceDataRecommendedLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cityCodes: Schema.String,
          travelerCountryCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 2, {
              expected: 'a string of 2 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('FR'))),
          destinationCountryCodes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(RecommendedLocationSchema)),
          meta: Schema.optionalKey(MetaSchema),
          warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
