import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const assumeDecoratedRoleWithSamlHandler = new Hono().post(
  '/AssumeDecoratedRoleWithSAML',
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
      SAMLAssertion: Type.String({
        minLength: 4,
        maxLength: 100000,
        description:
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
      }),
      RoleArn: Type.String({
        pattern: 'arn:aws:iam::[0-9]*:role/.*',
        description:
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
      }),
      PrincipalArn: Type.String({
        pattern: 'arn:aws:iam::[0-9]*:saml-provider/.*',
        description:
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
      }),
      DurationSeconds: Type.Optional(
        Type.Integer({
          minimum: 900,
          maximum: 43200,
          description:
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
