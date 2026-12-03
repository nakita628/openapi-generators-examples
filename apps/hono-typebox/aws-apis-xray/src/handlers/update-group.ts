import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NullableBooleanSchema } from '../components'

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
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
          minLength: 1,
          maxLength: 32,
          description: 'The case-sensitive name of the group.',
        }),
      ),
      GroupARN: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 400,
          description: 'The ARN that was generated upon creation.',
        }),
      ),
      FilterExpression: Type.Optional(
        Type.String({
          description: 'The updated filter expression defining criteria by which to group traces.',
        }),
      ),
      InsightsConfiguration: Type.Optional(
        Type.Object(
          {
            InsightsEnabled: Type.Optional(
              Type.Intersect([
                NullableBooleanSchema,
                Type.Any({
                  description:
                    'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                }),
              ]),
            ),
            NotificationsEnabled: Type.Optional(
              Type.Intersect([
                NullableBooleanSchema,
                Type.Any({
                  description:
                    'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                }),
              ]),
            ),
          },
          { description: 'The structure containing configurations related to insights.' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
