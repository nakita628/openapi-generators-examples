import { initTRPC, TRPCError } from '@trpc/server'
import { KeycloakConfigSchema } from '../components'

const t = initTRPC.create()

export const keycloakRouter = t.router({
  getKeycloakConfig: t.procedure.output(KeycloakConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
