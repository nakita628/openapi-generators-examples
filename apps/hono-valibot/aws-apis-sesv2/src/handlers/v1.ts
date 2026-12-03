import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SelectorSchema, PrivateKeySchema, DkimSigningKeyLengthSchema } from '../components'

export const v1Handler = new Hono().put(
  '/v1/email/identities/:EmailIdentity/dkim/signing',
  sValidator('param', v.object({ EmailIdentity: v.pipe(v.string(), v.minCodePoints(1)) })),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      SigningAttributesOrigin: v.pipe(
        v.picklist(['AWS_SES', 'EXTERNAL']),
        v.description(
          '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
        ),
      ),
      SigningAttributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DomainSigningSelector: v.intersect([
                SelectorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "[Bring Your Own DKIM] A string that's used to identify a public key in the DNS configuration for a domain.",
                  ),
                ),
              ]),
              DomainSigningPrivateKey: v.intersect([
                PrivateKeySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>[Bring Your Own DKIM] A private key that's used to generate a DKIM signature.</p> <p>The private key must use 1024 or 2048-bit RSA encryption, and must be encoded using base64 encoding.</p>",
                  ),
                ),
              ]),
              NextSigningKeyLength: v.intersect([
                DkimSigningKeyLengthSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[Easy DKIM] The key length of the future DKIM key pair to be generated. This can be changed at most once per day.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
