import { t, type UnwrapSchema } from 'elysia'

export const DeleterobotapplicationModel = {
  DeleteRobotApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRobotApplicationBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the the robot application.',
    }),
    applicationVersion: t.Optional(
      t.String({
        pattern: '(\\$LATEST)|[0-9]*',
        minLength: 1,
        maxLength: 255,
        description: 'The version of the robot application to delete.',
      }),
    ),
  }),
} as const

export type DeleterobotapplicationModel = {
  [k in keyof typeof DeleterobotapplicationModel]: UnwrapSchema<
    (typeof DeleterobotapplicationModel)[k]
  >
}
