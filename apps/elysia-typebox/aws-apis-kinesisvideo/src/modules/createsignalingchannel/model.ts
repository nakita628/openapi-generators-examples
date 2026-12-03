import { t, type UnwrapSchema } from 'elysia'
import { MessageTtlSecondsSchema, TagSchema } from '../../components/schemas'

export const CreatesignalingchannelModel = {
  CreateSignalingChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSignalingChannelBody: t.Object({
    ChannelName: t.String({
      pattern: '[a-zA-Z0-9_.-]+',
      minLength: 1,
      maxLength: 256,
      description:
        'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
    }),
    ChannelType: t.Optional(
      t.UnionEnum(['SINGLE_MASTER', 'FULL_MESH'], {
        description:
          'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        default: undefined,
      }),
    ),
    SingleMasterConfiguration: t.Optional(
      t.Object(
        { MessageTtlSeconds: t.Optional(t.Intersect([MessageTtlSecondsSchema, t.Unknown()])) },
        {
          description:
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'A set of tags (key-value pairs) that you want to associate with this channel.',
      }),
    ),
  }),
} as const

export type CreatesignalingchannelModel = {
  [k in keyof typeof CreatesignalingchannelModel]: UnwrapSchema<
    (typeof CreatesignalingchannelModel)[k]
  >
}
