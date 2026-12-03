import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagOpenIDConnectProviderRouter = t.router({
  getActionUntagOpenIDConnectProvider: t.procedure
    .input(
      type({
        OpenIDConnectProviderArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        TagKeys: type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
        Action: "'UntagOpenIDConnectProvider'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagOpenIDConnectProvider: t.procedure
    .input(type({ Action: "'UntagOpenIDConnectProvider'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
