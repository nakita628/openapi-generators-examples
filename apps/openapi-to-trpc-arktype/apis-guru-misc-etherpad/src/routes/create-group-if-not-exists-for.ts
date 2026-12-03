import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createGroupIfNotExistsForRouter = t.router({
  getCreateGroupIfNotExistsFor: t.procedure
    .input(type({ 'groupMapper?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateGroupIfNotExistsFor: t.procedure
    .input(type({ 'groupMapper?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
