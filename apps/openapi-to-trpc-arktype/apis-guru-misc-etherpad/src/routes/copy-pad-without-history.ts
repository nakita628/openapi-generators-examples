import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const copyPadWithoutHistoryRouter = t.router({
  getCopyPadWithoutHistory: t.procedure
    .input(type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCopyPadWithoutHistory: t.procedure
    .input(type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
