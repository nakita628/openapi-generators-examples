import { t, type UnwrapSchema } from 'elysia'
import { AuthInfoSchema, PolicyNameSchema } from '../../components/schemas'

export const TestAuthorizationModel = {
  TestAuthorizationQuery: t.Object({ clientId: t.Optional(t.String()) }),
  TestAuthorizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestAuthorizationBody: t.Object({
    principal: t.Optional(
      t.String({
        description:
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      }),
    ),
    cognitoIdentityPoolId: t.Optional(t.String({ description: 'The Cognito identity pool ID.' })),
    authInfos: t.Array(AuthInfoSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
    }),
    policyNamesToAdd: t.Optional(
      t.Array(PolicyNameSchema, {
        description:
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
      }),
    ),
    policyNamesToSkip: t.Optional(
      t.Array(PolicyNameSchema, {
        description:
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
      }),
    ),
  }),
} as const

export type TestAuthorizationModel = {
  [k in keyof typeof TestAuthorizationModel]: UnwrapSchema<(typeof TestAuthorizationModel)[k]>
}
