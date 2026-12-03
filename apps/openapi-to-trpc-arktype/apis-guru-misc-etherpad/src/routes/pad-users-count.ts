import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const padUsersCountRouter = t.router({
  getPadUsersCount: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padUsersCount?': 'number.integer' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPadUsersCount: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padUsersCount?': 'number.integer' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
