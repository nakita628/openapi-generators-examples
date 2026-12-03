import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateOpenIDConnectProviderThumbprintRouter = t.router({
  getActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      type({
        OpenIDConnectProviderArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ThumbprintList: type(ThumbprintTypeSchema)
          .array()
          .describe('Contains a list of thumbprints of identity provider server certificates.'),
        Action: "'UpdateOpenIDConnectProviderThumbprint'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(type({ Action: "'UpdateOpenIDConnectProviderThumbprint'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
