import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListOriginationNumbersRouter = t.router({
  getActionListOriginationNumbers: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 30',
        Action: "'ListOriginationNumbers'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListOriginationNumbers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListOriginationNumbers'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
