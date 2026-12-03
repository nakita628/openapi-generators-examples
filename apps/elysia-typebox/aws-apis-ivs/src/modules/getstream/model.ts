import { t, type UnwrapSchema } from 'elysia'

export const GetstreamModel = {
  GetStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStreamBody: t.Object({
    channelArn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'Channel ARN for stream to be accessed.',
    }),
  }),
} as const

export type GetstreamModel = {
  [k in keyof typeof GetstreamModel]: UnwrapSchema<(typeof GetstreamModel)[k]>
}
