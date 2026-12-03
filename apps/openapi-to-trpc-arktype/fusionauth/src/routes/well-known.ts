import { initTRPC, TRPCError } from '@trpc/server'
import { JWKSResponseSchema, OpenIdConfigurationSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure.output(JWKSResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownOpenidConfiguration: t.procedure.output(OpenIdConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
