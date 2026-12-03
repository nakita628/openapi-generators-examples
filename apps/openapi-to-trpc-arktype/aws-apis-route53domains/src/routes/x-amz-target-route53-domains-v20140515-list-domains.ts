import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterConditionsSchema,
  ListDomainsResponseSchema,
  SortConditionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListDomainsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListDomains: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        'FilterConditions?': type(FilterConditionsSchema).and(
          type('unknown').describe(
            'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
          ),
        ),
        'SortCondition?': type(SortConditionSchema).and(
          type('unknown').describe(
            'A complex type that contains information about the requested ordering of domains in the returned list.',
          ),
        ),
      }),
    )
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
