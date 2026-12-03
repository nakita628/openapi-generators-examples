import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentBlockListSchema } from '../components'

const t = initTRPC.create()

export const documentBlocksRouter = t.router({
  getDocumentBlocks: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(DocumentBlockListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
