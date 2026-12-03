import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteResourcePolicyHandler = new Hono().post(
  '/deleteResourcePolicy',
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
      policyId: Type.String({
        minLength: 0,
        maxLength: 256,
        description: "The ID of the resource policy you're deleting.",
      }),
      resourceArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
