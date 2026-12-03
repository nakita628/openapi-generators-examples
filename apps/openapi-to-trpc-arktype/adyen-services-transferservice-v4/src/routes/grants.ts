import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CapitalGrantInfoSchema, CapitalGrantSchema, CapitalGrantsSchema } from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(type({ 'counterpartyAccountHolderId?': 'string' }))
    .output(CapitalGrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(CapitalGrantInfoSchema)
    .output(CapitalGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CapitalGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
