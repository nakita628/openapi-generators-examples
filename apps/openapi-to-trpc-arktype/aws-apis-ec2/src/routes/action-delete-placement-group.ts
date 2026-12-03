import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeletePlacementGroupRouter = t.router({
  getActionDeletePlacementGroup: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        GroupName: 'string',
        Action: "'DeletePlacementGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlacementGroup: t.procedure
    .input(type({ Action: "'DeletePlacementGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
