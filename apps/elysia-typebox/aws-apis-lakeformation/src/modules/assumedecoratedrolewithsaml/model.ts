import { t, type UnwrapSchema } from 'elysia'

export const AssumedecoratedrolewithsamlModel = {
  AssumeDecoratedRoleWithSAMLHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssumeDecoratedRoleWithSAMLBody: t.Object({
    SAMLAssertion: t.String({
      minLength: 4,
      maxLength: 100000,
      description:
        'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
    }),
    RoleArn: t.String({
      pattern: 'arn:aws:iam::[0-9]*:role/.*',
      description:
        'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
    }),
    PrincipalArn: t.String({
      pattern: 'arn:aws:iam::[0-9]*:saml-provider/.*',
      description:
        'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
    }),
    DurationSeconds: t.Optional(
      t.Integer({
        minimum: 900,
        maximum: 43200,
        description:
          'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
      }),
    ),
  }),
} as const

export type AssumedecoratedrolewithsamlModel = {
  [k in keyof typeof AssumedecoratedrolewithsamlModel]: UnwrapSchema<
    (typeof AssumedecoratedrolewithsamlModel)[k]
  >
}
