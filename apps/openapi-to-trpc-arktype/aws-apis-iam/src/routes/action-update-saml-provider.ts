import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateSAMLProviderRouter = t.router({
  getActionUpdateSAMLProvider: t.procedure
    .input(
      type({
        SAMLMetadataDocument: type('string')
          .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          ),
        SAMLProviderArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        Action: "'UpdateSAMLProvider'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSAMLProvider: t.procedure
    .input(type({ Action: "'UpdateSAMLProvider'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
