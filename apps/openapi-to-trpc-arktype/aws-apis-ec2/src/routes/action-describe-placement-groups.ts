import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, PlacementGroupIdSchema, PlacementGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePlacementGroupsRouter = t.router({
  getActionDescribePlacementGroups: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'GroupName?': type(PlacementGroupNameSchema).array(),
        'GroupId?': type(type(PlacementGroupIdSchema).and('unknown')).array(),
        Action: "'DescribePlacementGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePlacementGroups: t.procedure
    .input(type({ Action: "'DescribePlacementGroups'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
