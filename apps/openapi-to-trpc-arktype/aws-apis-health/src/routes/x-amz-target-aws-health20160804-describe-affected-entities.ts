import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeAffectedEntitiesResponseSchema,
  EntityFilterSchema,
  LocaleSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntities: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        filter: type(EntityFilterSchema).and(
          type('unknown').describe(
            'Values to narrow the results returned. At least one event ARN is required.',
          ),
        ),
        'locale?': type(LocaleSchema).and(
          type('unknown').describe(
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
          ),
        ),
      }),
    )
    .output(DescribeAffectedEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
