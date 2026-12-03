import { t, type UnwrapSchema } from 'elysia'

export const DeletesignalingchannelModel = {
  DeleteSignalingChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSignalingChannelBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
    }),
    CurrentVersion: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9]+',
        minLength: 1,
        maxLength: 64,
        description:
          'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
      }),
    ),
  }),
} as const

export type DeletesignalingchannelModel = {
  [k in keyof typeof DeletesignalingchannelModel]: UnwrapSchema<
    (typeof DeletesignalingchannelModel)[k]
  >
}
