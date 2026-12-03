import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribePoliciesRouter = t.router({
  getActionDescribePolicies: t.procedure
    .input(
      type({
        'AutoScalingGroupName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'PolicyNames?': type(ResourceNameSchema).array(),
        'PolicyTypes?': type(XmlStringMaxLen64Schema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribePolicies'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePolicies: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribePolicies'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
