import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachClassicLinkVpcRouter = t.router({
  getActionAttachClassicLinkVpc: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        SecurityGroupId: type(type(SecurityGroupIdSchema).and('unknown')).array(),
        InstanceId: 'string',
        VpcId: 'string',
        Action: "'AttachClassicLinkVpc'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachClassicLinkVpc: t.procedure
    .input(type({ Action: "'AttachClassicLinkVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
