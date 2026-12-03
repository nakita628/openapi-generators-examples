import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const voiceRouter = t.router({
  postVoice: t.procedure
    .input(
      type({
        to: 'string',
        text: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'xml?': '1 | 0',
        'from?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
