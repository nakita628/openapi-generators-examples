import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountCopyIndexRouter = t.router({
  getAccountCopyIndex: t.procedure
    .input(
      type({
        sourceIndexName: 'string',
        destinationAppID: 'string',
        destinationApiKey: 'string',
        destinationIndexName: 'string',
        'batchSize?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
