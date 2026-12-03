import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchSkillGroupsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchSkillGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchSkillGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
          ),
        ),
        'SortCriteria?': type(SortListSchema).and(
          type('unknown').describe(
            'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
          ),
        ),
      }),
    )
    .output(SearchSkillGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
