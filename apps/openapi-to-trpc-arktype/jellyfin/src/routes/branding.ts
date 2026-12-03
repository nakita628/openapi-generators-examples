import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandingOptionsDtoSchema, ImageFormatSchema } from '../components'

const t = initTRPC.create()

export const BrandingRouter = t.router({
  getBrandingConfiguration: t.procedure.output(BrandingOptionsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCss: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCssCss: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingSplashscreen: t.procedure
    .input(type({ 'tag?': 'string', 'format?': ImageFormatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingSplashscreen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBrandingSplashscreen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
