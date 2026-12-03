import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandingOptionsSchema } from '../components'

const t = initTRPC.create()

export const BrandingRouter = t.router({
  getBrandingConfiguration: t.procedure.output(BrandingOptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCss: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingCssCss: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
