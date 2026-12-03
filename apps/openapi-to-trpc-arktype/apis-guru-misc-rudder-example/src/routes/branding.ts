import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandingConfSchema } from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .output(
      type({
        action: type("'getBrandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBranding: t.procedure
    .input(BrandingConfSchema)
    .output(
      type({
        action: type("'updateBRandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingReload: t.procedure
    .output(
      type({
        action: type("'getBrandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
