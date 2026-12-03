import { t, type UnwrapSchema } from 'elysia'

export const StopstreamModel = {
  StopStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopStreamBody: t.Object({
    channelArn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'ARN of the channel for which the stream is to be stopped.',
    }),
  }),
} as const

export type StopstreamModel = {
  [k in keyof typeof StopstreamModel]: UnwrapSchema<(typeof StopstreamModel)[k]>
}
