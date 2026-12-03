import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TaxRateProductCountResponseSchema,
  TaxRateSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Taxes: t.procedure.output(type(TaxRatesResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Taxes: t.procedure
    .input(TaxRatesCreateRequestSchema)
    .output(TaxRatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesCount: t.procedure.output(TaxRateProductCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TaxesSettings: t.procedure.output(TaxSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TaxesSettings: t.procedure
    .input(TaxSettingsUpdateRequestSchema)
    .output(TaxSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesTaxRateUuid: t.procedure
    .input(type({ taxRateUuid: 'string.uuid' }))
    .output(TaxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxesTaxRateUuid: t.procedure
    .input(
      type({
        taxRateUuid: 'string.uuid',
        'default?': 'boolean',
        'label?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'percentage?': 'number <= 100',
      }),
    )
    .output(TaxRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxesTaxRateUuid: t.procedure.input(type({ taxRateUuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
