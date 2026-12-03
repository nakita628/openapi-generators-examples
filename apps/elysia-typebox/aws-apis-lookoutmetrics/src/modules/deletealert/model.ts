import { t, type UnwrapSchema } from 'elysia'

export const DeletealertModel = {
  DeleteAlertHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAlertBody: t.Object({
    AlertArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the alert to delete.',
    }),
  }),
} as const

export type DeletealertModel = {
  [k in keyof typeof DeletealertModel]: UnwrapSchema<(typeof DeletealertModel)[k]>
}
