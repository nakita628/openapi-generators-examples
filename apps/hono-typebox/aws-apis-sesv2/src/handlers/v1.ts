import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SelectorSchema, PrivateKeySchema, DkimSigningKeyLengthSchema } from '../components'

export const v1Handler = new Hono().put(
  '/v1/email/identities/:EmailIdentity/dkim/signing',
  tbValidator('param', Type.Object({ EmailIdentity: Type.String({ minLength: 1 }) })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      SigningAttributesOrigin: Type.Union([Type.Literal('AWS_SES'), Type.Literal('EXTERNAL')], {
        description:
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      }),
      SigningAttributes: Type.Optional(
        Type.Object(
          {
            DomainSigningSelector: Type.Optional(
              Type.Intersect([
                SelectorSchema,
                Type.Any({
                  description:
                    "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                }),
              ]),
            ),
            DomainSigningPrivateKey: Type.Optional(
              Type.Intersect([
                PrivateKeySchema,
                Type.Any({
                  description:
                    "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                }),
              ]),
            ),
            NextSigningKeyLength: Type.Optional(
              Type.Intersect([
                DkimSigningKeyLengthSchema,
                Type.Any({
                  description:
                    '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
