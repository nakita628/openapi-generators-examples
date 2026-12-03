import { t, type UnwrapSchema } from 'elysia'

export const DeletegroupModel = {
  DeleteGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteGroupBody: t.Object({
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
        description: 'The ARN of the group that was generated on creation.',
      }),
    ),
  }),
} as const

export type DeletegroupModel = {
  [k in keyof typeof DeletegroupModel]: UnwrapSchema<(typeof DeletegroupModel)[k]>
}
