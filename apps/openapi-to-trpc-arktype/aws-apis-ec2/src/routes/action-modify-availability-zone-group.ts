import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyAvailabilityZoneGroupRouter = t.router({
  getActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      type({
        GroupName: 'string',
        OptInStatus: "'opted-in' | 'not-opted-in'",
        'DryRun?': 'boolean',
        Action: "'ModifyAvailabilityZoneGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAvailabilityZoneGroup: t.procedure
    .input(type({ Action: "'ModifyAvailabilityZoneGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
