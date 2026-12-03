import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResultSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const aiAlphaSearchMessagesRouter = t.router({
  postAiAlphaSearchMessages: t.procedure
    .input(SearchRequestSchema)
    .output(
      type({
        ok: type('boolean').describe(
          'Boolean indicating whether or not the request was successful',
        ),
        'results?': type(ResultSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
