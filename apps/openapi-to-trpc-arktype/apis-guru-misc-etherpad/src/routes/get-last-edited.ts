import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getLastEditedRouter = t.router({
  getGetLastEdited: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'lastEdited?': 'number.integer' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetLastEdited: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'lastEdited?': 'number.integer' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
