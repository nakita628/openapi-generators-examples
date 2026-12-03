import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetaSchema, RecommendedLocationSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const referenceDataRouter = t.router({
  getReferenceDataRecommendedLocations: t.procedure
    .input(
      type({
        cityCodes: 'string',
        'travelerCountryCode?': type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        'destinationCountryCodes?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(RecommendedLocationSchema).array(),
        'meta?': MetaSchema,
        'warnings?': type(WarningSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
