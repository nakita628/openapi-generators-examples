import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePrincipalIdFormatRouter = t.router({
  getActionDescribePrincipalIdFormat: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Resource?': type(type(StringSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribePrincipalIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePrincipalIdFormat: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribePrincipalIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
