import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuthInfoSchema, PolicyNameSchema } from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  tbValidator('query', Type.Object({ clientId: Type.Optional(Type.String()) })),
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
      principal: Type.Optional(
        Type.String({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        }),
      ),
      cognitoIdentityPoolId: Type.Optional(
        Type.String({ description: 'The Cognito identity pool ID.' }),
      ),
      authInfos: Type.Array(AuthInfoSchema, {
        minItems: 1,
        maxItems: 10,
        description:
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
      }),
      policyNamesToAdd: Type.Optional(
        Type.Array(PolicyNameSchema, {
          description:
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        }),
      ),
      policyNamesToSkip: Type.Optional(
        Type.Array(PolicyNameSchema, {
          description:
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
