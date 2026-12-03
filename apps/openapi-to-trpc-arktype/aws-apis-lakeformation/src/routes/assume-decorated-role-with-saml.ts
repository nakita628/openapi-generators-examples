import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssumeDecoratedRoleWithSAMLResponseSchema } from '../components'

const t = initTRPC.create()

export const AssumeDecoratedRoleWithSAMLRouter = t.router({
  postAssumeDecoratedRoleWithSAML: t.procedure
    .input(
      type({
        SAMLAssertion: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe(
            'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
          ),
        RoleArn: type('string')
          .and(/arn:aws:iam::[0-9]*:role\/.*/)
          .describe(
            'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
          ),
        PrincipalArn: type('string')
          .and(/arn:aws:iam::[0-9]*:saml-provider\/.*/)
          .describe(
            'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
          ),
        'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
          'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
        ),
      }),
    )
    .output(AssumeDecoratedRoleWithSAMLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
