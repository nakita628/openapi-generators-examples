import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupReferencesRouter = t.router({
  getActionDescribeSecurityGroupReferences: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        GroupId: type(type(SecurityGroupIdSchema).and('unknown')).array(),
        Action: "'DescribeSecurityGroupReferences'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroupReferences: t.procedure
    .input(type({ Action: "'DescribeSecurityGroupReferences'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
