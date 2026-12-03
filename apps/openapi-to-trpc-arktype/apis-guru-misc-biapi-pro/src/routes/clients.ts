import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClientSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        clients: type(ClientSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClients: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsIdClient: t.procedure
    .input(type({ id_client: 'number.integer', 'expand?': 'string' }))
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdClient: t.procedure
    .input(type({ id_client: 'number.integer', 'expand?': 'string' }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClient: t.procedure
    .input(type({ id_client: 'number.integer', 'expand?': 'string' }))
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsIdClientLogo: t.procedure
    .input(type({ id_client: 'number.integer', 'expand?': 'string' }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClientLogo: t.procedure
    .input(type({ id_client: 'number.integer', 'expand?': 'string' }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
