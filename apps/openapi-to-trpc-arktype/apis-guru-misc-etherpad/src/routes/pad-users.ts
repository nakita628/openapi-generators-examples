import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const padUsersRouter = t.router({
  getPadUsers: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'padUsers?': type(
            type({
              'colorId?': 'string',
              'id?': 'string',
              'name?': 'string',
              'timestamp?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPadUsers: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'padUsers?': type(
            type({
              'colorId?': 'string',
              'id?': 'string',
              'name?': 'string',
              'timestamp?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
