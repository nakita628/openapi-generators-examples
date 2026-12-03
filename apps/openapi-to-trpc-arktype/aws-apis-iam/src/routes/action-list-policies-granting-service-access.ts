import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceNamespaceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionListPoliciesGrantingServiceAccessRouter = t.router({
  getActionListPoliciesGrantingServiceAccess: t.procedure
    .input(
      type({
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Arn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ServiceNamespaces: type(type(ServiceNamespaceTypeSchema).array()).and(
          type('1 <= unknown[] <= 200'),
        ),
        Action: "'ListPoliciesGrantingServiceAccess'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPoliciesGrantingServiceAccess: t.procedure
    .input(type({ Action: "'ListPoliciesGrantingServiceAccess'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
