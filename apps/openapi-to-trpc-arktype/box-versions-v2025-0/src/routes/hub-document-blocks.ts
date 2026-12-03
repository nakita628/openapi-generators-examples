import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HubDocumentBlocksSchema } from '../components'

const t = initTRPC.create()

export const hubDocumentBlocksRouter = t.router({
  getHubDocumentBlocks: t.procedure
    .input(
      type({
        hub_id: 'string',
        page_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(HubDocumentBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
