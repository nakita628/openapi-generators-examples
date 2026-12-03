import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const assumeDecoratedRoleWithSamlHandler = new Hono().post(
  '/AssumeDecoratedRoleWithSAML',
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
      SAMLAssertion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
        v.description(
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
        ),
      ),
      RoleArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
        v.description(
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
        ),
      ),
      PrincipalArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)),
        v.description(
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
        ),
      ),
      DurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
