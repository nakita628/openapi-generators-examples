import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oneOfWithTypeRouter = t.router({
  postOneOfWithType: t.procedure
    .input(
      type({
        'event?': type(type('unknown').describe('oneof one')).or(
          type('unknown').describe('oneof two'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
