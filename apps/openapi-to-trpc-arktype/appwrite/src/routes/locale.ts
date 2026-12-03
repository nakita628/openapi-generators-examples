import { initTRPC, TRPCError } from '@trpc/server'
import {
  ContinentListSchema,
  CountryListSchema,
  CurrencyListSchema,
  LanguageListSchema,
  LocaleCodeListSchema,
  LocaleSchema,
  PhoneListSchema,
} from '../components'

const t = initTRPC.create()

export const localeRouter = t.router({
  getLocale: t.procedure.output(LocaleSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCodes: t.procedure.output(LocaleCodeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleContinents: t.procedure.output(ContinentListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCountries: t.procedure.output(CountryListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCountriesEu: t.procedure.output(CountryListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCountriesPhones: t.procedure.output(PhoneListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCurrencies: t.procedure.output(CurrencyListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleLanguages: t.procedure.output(LanguageListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
