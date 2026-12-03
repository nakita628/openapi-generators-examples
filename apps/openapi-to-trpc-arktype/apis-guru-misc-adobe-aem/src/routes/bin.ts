import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const binRouter = t.router({
  getBinQuerybuilderJson: t.procedure
    .input(
      type({
        path: 'string',
        'p.limit': 'number',
        '1_property': 'string',
        '1_property.value': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBinQuerybuilderJson: t.procedure
    .input(
      type({
        path: 'string',
        'p.limit': 'number',
        '1_property': 'string',
        '1_property.value': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
