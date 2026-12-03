import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[connection_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    )
    .output(type({ 'data?': type(ConnectionSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': ConnectionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
