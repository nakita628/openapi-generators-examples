import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeletePolicyVersionRouter = t.router({
  getActionDeletePolicyVersion: t.procedure
    .input(
      type({
        PolicyArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        VersionId: type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
        Action: "'DeletePolicyVersion'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePolicyVersion: t.procedure
    .input(type({ Action: "'DeletePolicyVersion'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
