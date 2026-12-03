import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const validateKanaRouter = t.router({
  postValidateKana: t.procedure
    .input(type({ text: type('string').describe('判定する対象の文字列') }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
