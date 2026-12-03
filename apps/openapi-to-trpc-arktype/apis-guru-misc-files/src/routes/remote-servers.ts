import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

const t = initTRPC.create()

export const remoteServersRouter = t.router({
  getRemoteServers: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(RemoteServerEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemoteServers: t.procedure.output(RemoteServerEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRemoteServersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemoteServerEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemoteServersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRemoteServersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemoteServerEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRemoteServersIdConfigurationFile: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemoteServerConfigurationFileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemoteServersIdConfigurationFile: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemoteServerConfigurationFileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
