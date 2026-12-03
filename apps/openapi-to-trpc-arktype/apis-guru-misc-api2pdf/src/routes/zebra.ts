import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const zebraRouter = t.router({
  getZebra: t.procedure
    .input(
      type({
        format: 'string',
        value: 'string',
        'showlabel?': 'boolean',
        'height?': 'number.integer',
        'width?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
