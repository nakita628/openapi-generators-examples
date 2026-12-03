import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const badWordsRouter = t.router({
  getBadWords: t.procedure
    .input(
      type({
        key: 'string',
        text: 'string',
        'listBadWords?': 'string',
        'scoreOnly?': 'string',
        'format?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
