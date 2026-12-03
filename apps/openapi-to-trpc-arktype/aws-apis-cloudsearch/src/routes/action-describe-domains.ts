import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DomainNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDomainsRouter = t.router({
  getActionDescribeDomains: t.procedure
    .input(
      type({
        'DomainNames?': type(DomainNameSchema).array().describe('A list of domain names.'),
        Action: "'DescribeDomains'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDomains: t.procedure
    .input(type({ Action: "'DescribeDomains'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
