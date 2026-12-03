import { t, type UnwrapSchema } from 'elysia'
import { MessageTtlSecondsSchema } from '../../components/schemas'

export const UpdatesignalingchannelModel = {
  UpdateSignalingChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSignalingChannelBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
    }),
    CurrentVersion: t.String({
      pattern: '[a-zA-Z0-9]+',
      minLength: 1,
      maxLength: 64,
      description: 'The current version of the signaling channel that you want to update.',
    }),
    SingleMasterConfiguration: t.Optional(
      t.Object(
        { MessageTtlSeconds: t.Optional(t.Intersect([MessageTtlSecondsSchema, t.Unknown()])) },
        {
          description:
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        },
      ),
    ),
  }),
} as const

export type UpdatesignalingchannelModel = {
  [k in keyof typeof UpdatesignalingchannelModel]: UnwrapSchema<
    (typeof UpdatesignalingchannelModel)[k]
  >
}
