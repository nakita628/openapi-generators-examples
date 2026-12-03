import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const trafficDistributionGroupsRouter = t.router({
  getTrafficDistributionGroups: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 10',
        'nextToken?': 'string',
        'instanceId?': type('string')
          .and(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListTrafficDistributionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
