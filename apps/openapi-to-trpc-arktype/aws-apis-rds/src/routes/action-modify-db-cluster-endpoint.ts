import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterEndpointRouter = t.router({
  getActionModifyDBClusterEndpoint: t.procedure
    .input(
      type({
        DBClusterEndpointIdentifier: 'string',
        'EndpointType?': 'string',
        'StaticMembers?': type(StringSchema).array(),
        'ExcludedMembers?': type(StringSchema).array(),
        Action: "'ModifyDBClusterEndpoint'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterEndpoint: t.procedure
    .input(type({ Action: "'ModifyDBClusterEndpoint'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
