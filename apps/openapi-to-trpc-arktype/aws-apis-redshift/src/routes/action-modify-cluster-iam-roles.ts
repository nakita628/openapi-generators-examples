import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterIamRolesRouter = t.router({
  getActionModifyClusterIamRoles: t.procedure
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AddIamRoles?': type(type(StringSchema).and('unknown')).array(),
        'RemoveIamRoles?': type(type(StringSchema).and('unknown')).array(),
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'ModifyClusterIamRoles'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterIamRoles: t.procedure
    .input(type({ Action: "'ModifyClusterIamRoles'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
