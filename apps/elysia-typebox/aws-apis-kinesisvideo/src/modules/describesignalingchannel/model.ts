import { t, type UnwrapSchema } from 'elysia'

export const DescribesignalingchannelModel = {
  DescribeSignalingChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSignalingChannelBody: t.Object({
    ChannelName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'The name of the signaling channel that you want to describe.',
      }),
    ),
    ChannelARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description: 'The ARN of the signaling channel that you want to describe.',
      }),
    ),
  }),
} as const

export type DescribesignalingchannelModel = {
  [k in keyof typeof DescribesignalingchannelModel]: UnwrapSchema<
    (typeof DescribesignalingchannelModel)[k]
  >
}
