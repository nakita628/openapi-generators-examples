import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandingThemesSchema, PaymentServiceSchema, PaymentServicesSchema } from '../components'

const t = initTRPC.create()

export const BrandingThemesRouter = t.router({
  getBrandingThemes: t.procedure.output(BrandingThemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingThemesBrandingThemeID: t.procedure
    .input(type({ BrandingThemeID: 'string.uuid' }))
    .output(BrandingThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(type({ BrandingThemeID: 'string.uuid' }))
    .output(PaymentServicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingThemesBrandingThemeIDPaymentServices: t.procedure
    .input(
      type({
        BrandingThemeID: 'string.uuid',
        'PaymentServices?': type(PaymentServiceSchema).array(),
      }),
    )
    .output(PaymentServicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
