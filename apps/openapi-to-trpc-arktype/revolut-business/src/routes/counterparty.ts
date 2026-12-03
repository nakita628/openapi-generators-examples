import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CounterpartySchema, CreateCounterpartyRequestSchema } from '../components'

const t = initTRPC.create()

export const counterpartyRouter = t.router({
  postCounterparty: t.procedure
    .input(CreateCounterpartyRequestSchema)
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartyCounterpartyId: t.procedure
    .input(type({ counterparty_id: 'string.uuid' }))
    .output(CounterpartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCounterpartyCounterpartyId: t.procedure
    .input(type({ counterparty_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
