import { t, type UnwrapSchema } from 'elysia'

export const DeleterecordingconfigurationModel = {
  DeleteRecordingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRecordingConfigurationBody: t.Object({
    arn: t.String({
      pattern: '^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration/[a-zA-Z0-9-]+$',
      minLength: 0,
      maxLength: 128,
      description: 'ARN of the recording configuration to be deleted.',
    }),
  }),
} as const

export type DeleterecordingconfigurationModel = {
  [k in keyof typeof DeleterecordingconfigurationModel]: UnwrapSchema<
    (typeof DeleterecordingconfigurationModel)[k]
  >
}
