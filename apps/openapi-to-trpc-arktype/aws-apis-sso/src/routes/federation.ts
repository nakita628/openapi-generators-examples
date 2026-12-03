import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetRoleCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const federationRouter = t.router({
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken: t.procedure
    .input(type({ role_name: 'string', account_id: 'string' }))
    .output(GetRoleCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
