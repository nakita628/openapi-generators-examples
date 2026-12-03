import { t, type UnwrapSchema } from 'elysia'
import { NullableBooleanSchema } from '../../components/schemas'

export const UpdategroupModel = {
  UpdateGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGroupBody: t.Object({
    GroupName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description: 'The case-sensitive name of the group.',
      }),
    ),
    GroupARN: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 400,
        description: 'The ARN that was generated upon creation.',
      }),
    ),
    FilterExpression: t.Optional(
      t.String({
        description: 'The updated filter expression defining criteria by which to group traces.',
      }),
    ),
    InsightsConfiguration: t.Optional(
      t.Object(
        {
          InsightsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          NotificationsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
        },
        { description: 'The structure containing configurations related to insights.' },
      ),
    ),
  }),
} as const

export type UpdategroupModel = {
  [k in keyof typeof UpdategroupModel]: UnwrapSchema<(typeof UpdategroupModel)[k]>
}
