import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

const t = initTRPC.create()

export const LocalizationRouter = t.router({
  getLocalizationCountries: t.procedure.output(type(CountryInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationCultures: t.procedure.output(type(CultureDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationOptions: t.procedure.output(type(LocalizationOptionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationParentalRatings: t.procedure
    .output(type(ParentalRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
