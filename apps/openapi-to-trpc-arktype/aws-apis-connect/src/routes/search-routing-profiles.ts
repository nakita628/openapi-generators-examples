import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ControlPlaneTagFilterSchema,
  RoutingProfileSearchConditionListSchema,
  SearchRoutingProfilesResponseSchema,
  StringConditionSchema,
} from '../components'

const t = initTRPC.create()

export const searchRoutingProfilesRouter = t.router({
  postSearchRoutingProfiles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        'SearchFilter?': type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
          'Filters to be applied to search results.',
        ),
        'SearchCriteria?': type({
          'OrConditions?': type(RoutingProfileSearchConditionListSchema).and(
            type('unknown').describe(
              'A list of conditions which would be applied together with an OR condition.',
            ),
          ),
          'AndConditions?': type(RoutingProfileSearchConditionListSchema).and(
            type('unknown').describe(
              'A list of conditions which would be applied together with an AND condition.',
            ),
          ),
          'StringCondition?': StringConditionSchema,
        }).describe(
          '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        ),
      }),
    )
    .output(SearchRoutingProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
