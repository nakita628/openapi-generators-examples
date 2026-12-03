import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HolidaySchema, ProvinceSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      type({
        '_links?': type({
          'holidays?': type({ 'href?': type('string').describe('Domain to get all holidays') }),
          'provinces?': type({ 'href?': type('string').describe('Domain to get all provinces') }),
          'self?': type({ 'href?': type('string').describe('Root domain') }),
          'spec?': type({ 'href?': 'string' }),
        }),
        'message?': type('string').describe('A welcome message'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Holidays: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2016 & number.integer <= 2029',
        'federal?': "'1' | '0' | 'true' | 'false'",
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    )
    .output(type({ 'holidays?': type(HolidaySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HolidaysHolidayId: t.procedure
    .input(
      type({
        holidayId: 'number.integer >= 1 & number.integer <= 32',
        'year?': 'number.integer >= 2016 & number.integer <= 2029',
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    )
    .output(type({ 'holiday?': HolidaySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Provinces: t.procedure
    .input(
      type({
        'year?': 'number.integer >= 2016 & number.integer <= 2029',
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    )
    .output(type({ 'provinces?': type(ProvinceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProvincesProvinceId: t.procedure
    .input(
      type({
        provinceId:
          "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
        'year?': 'number.integer >= 2016 & number.integer <= 2029',
        'optional?': "'1' | '0' | 'true' | 'false'",
      }),
    )
    .output(type({ 'province?': ProvinceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
