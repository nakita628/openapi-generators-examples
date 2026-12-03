import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DkimSigningKeyLengthSchema,
  PrivateKeySchema,
  PutEmailIdentityDkimSigningAttributesResponseSchema,
  SelectorSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  putV1EmailIdentitiesEmailIdentityDkimSigning: t.procedure
    .input(
      type({
        EmailIdentity: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        SigningAttributesOrigin: type("'AWS_SES' | 'EXTERNAL'").describe(
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
        ),
        'SigningAttributes?': type({
          'DomainSigningSelector?': type(SelectorSchema).and(
            type('unknown').describe(
              "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
            ),
          ),
          'DomainSigningPrivateKey?': type(PrivateKeySchema).and(
            type('unknown').describe(
              "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
            ),
          ),
          'NextSigningKeyLength?': type(DkimSigningKeyLengthSchema).and(
            type('unknown').describe(
              '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
            ),
          ),
        }).describe(
          'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        ),
      }),
    )
    .output(PutEmailIdentityDkimSigningAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
