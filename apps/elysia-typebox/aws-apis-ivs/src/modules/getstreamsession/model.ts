import { t, type UnwrapSchema } from 'elysia'

export const GetstreamsessionModel = {
  GetStreamSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStreamSessionBody: t.Object({
    channelArn: t.String({
      pattern: '^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel/[a-zA-Z0-9-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'ARN of the channel resource',
    }),
    streamId: t.Optional(
      t.String({
        pattern: '^st-[a-zA-Z0-9]+$',
        minLength: 26,
        maxLength: 26,
        description:
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
      }),
    ),
  }),
} as const

export type GetstreamsessionModel = {
  [k in keyof typeof GetstreamsessionModel]: UnwrapSchema<(typeof GetstreamsessionModel)[k]>
}
