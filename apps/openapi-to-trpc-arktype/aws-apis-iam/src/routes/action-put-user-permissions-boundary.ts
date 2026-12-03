import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPutUserPermissionsBoundaryRouter = t.router({
  getActionPutUserPermissionsBoundary: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        PermissionsBoundary: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        Action: "'PutUserPermissionsBoundary'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutUserPermissionsBoundary: t.procedure
    .input(type({ Action: "'PutUserPermissionsBoundary'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
