import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetLaunchTemplateDataRouter = t.router({
  getActionGetLaunchTemplateData: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceId: 'string',
        Action: "'GetLaunchTemplateData'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetLaunchTemplateData: t.procedure
    .input(type({ Action: "'GetLaunchTemplateData'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
