import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contentBlocksRouter = t.router({
  getContentBlocksInfo: t.procedure
    .input(type({ 'content_block_id?': 'string', 'include_inclusion_data?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentBlocksList: t.procedure
    .input(
      type({
        'modified_after?': 'string',
        'modified_before?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
