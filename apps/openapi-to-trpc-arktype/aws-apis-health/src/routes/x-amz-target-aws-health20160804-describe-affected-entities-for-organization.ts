import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEntityFiltersListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        organizationEntityFilters: type(OrganizationEntityFiltersListSchema).and(
          type('unknown').describe(
            'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
          ),
        ),
        'locale?': type(LocaleSchema).and(
          type('unknown').describe(
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
          ),
        ),
      }),
    )
    .output(DescribeAffectedEntitiesForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
