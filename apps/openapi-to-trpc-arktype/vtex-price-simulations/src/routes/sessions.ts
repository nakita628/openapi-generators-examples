import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      type({
        public: type({
          customSessionKeys: type({
            value: type('string').describe('Order Configuration criteria'),
          }).describe('Contains every schema criteria. This is a serialized JSON object'),
        }).describe('Object to register session criteria'),
      }).describe(''),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
