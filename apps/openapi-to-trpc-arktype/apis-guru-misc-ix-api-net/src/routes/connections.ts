import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'mode?': 'string',
        'mode__is_not?': 'string',
        'name?': 'string',
        'metro_area_network?': 'string',
        'pop?': 'string',
        'facility?': 'string',
        'external_ref?': 'string',
      }),
    )
    .output(type(ConnectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
