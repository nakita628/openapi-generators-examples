import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reactionsGetRouter = t.router({
  getReactionsGet: t.procedure
    .input(
      type({
        token: 'string',
        'channel?': 'string',
        'file?': 'string',
        'file_comment?': 'string',
        'full?': 'boolean',
        'timestamp?': 'string',
      }),
    )
    .output(type({}).describe('Schema for successful response from reactions.get method'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
