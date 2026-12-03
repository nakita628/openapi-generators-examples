import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotFoundExceptionSchema,
  SelectorSchema,
  PrivateKeySchema,
  DkimSigningKeyLengthSchema,
  PutEmailIdentityDkimSigningAttributesResponseSchema,
} from '../components'

export const v1Handler = new Hono().put(
  '/v1/email/identities/:EmailIdentity/dkim/signing',
  describeRoute({
    operationId: 'PutEmailIdentityDkimSigningAttributes',
    description:
      '<p>Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following:</p> <ul> <li> <p>Update the signing attributes for an identity that uses Bring Your Own DKIM (BYODKIM).</p> </li> <li> <p>Update the key length that should be used for Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using BYODKIM.</p> </li> <li> <p>Change from using Easy DKIM to using BYODKIM.</p> </li> <li> <p>Change from using BYODKIM to using Easy DKIM.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(PutEmailIdentityDkimSigningAttributesResponseSchema),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      EmailIdentity: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  ),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
