import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateGroupHandler = new Hono().post(
  '/update-group',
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
      GroupName: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_\\.-]+',
          minLength: 1,
          maxLength: 300,
          description: "Don't use this parameter. Use <code>Group</code> instead.",
        }),
      ),
      Group: Type.Optional(
        Type.String({
          pattern:
            '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
          minLength: 1,
          maxLength: 1600,
          description: 'The name or the ARN of the resource group to modify.',
        }),
      ),
      Description: Type.Optional(
        Type.String({
          pattern: '[\\sa-zA-Z0-9_\\.-]*',
          maxLength: 1024,
          description:
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
