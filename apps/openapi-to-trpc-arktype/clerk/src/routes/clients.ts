import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Client2Schema, ClientSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(ClientSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsVerify: t.procedure
    .input(
      type({
        token: type('string').describe('A JWT that represents the active client.'),
        '+': 'reject',
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsClientIdRevoke: t.procedure
    .input(type({ client_id: 'string' }))
    .output(Client2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
