import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ResourceArnSchema } from '../components'

export const ungroupResourcesHandler = new Hono().post(
  '/ungroup-resources',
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
      Group: Type.String({
        pattern:
          '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
        minLength: 1,
        maxLength: 1600,
        description:
          'The name or the ARN of the resource group from which to remove the resources.',
      }),
      ResourceArns: Type.Array(ResourceArnSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'The ARNs of the resources to be removed from the group.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
