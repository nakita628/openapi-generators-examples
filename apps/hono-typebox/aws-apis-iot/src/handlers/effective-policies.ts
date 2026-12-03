import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const effectivePoliciesHandler = new Hono().post(
  '/effective-policies',
  tbValidator(
    'query',
    Type.Object({
      thingName: Type.Optional(
        Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      ),
    }),
  ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
