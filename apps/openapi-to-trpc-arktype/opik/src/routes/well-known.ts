import { initTRPC, TRPCError } from '@trpc/server'
import { AuthorizationServerMetadataSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownOauthAuthorizationServer: t.procedure
    .output(AuthorizationServerMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
