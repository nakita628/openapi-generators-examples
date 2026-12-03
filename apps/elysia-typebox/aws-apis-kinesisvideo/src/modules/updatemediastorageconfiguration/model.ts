import { t, type UnwrapSchema } from 'elysia'
import { MediaStorageConfigurationStatusSchema, ResourceARNSchema } from '../../components/schemas'

export const UpdatemediastorageconfigurationModel = {
  UpdateMediaStorageConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMediaStorageConfigurationBody: t.Object({
    ChannelARN: t.String({
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description: 'The Amazon Resource Name (ARN) of the channel.',
    }),
    MediaStorageConfiguration: t.Object(
      {
        StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
        Status: t.Optional(t.Intersect([MediaStorageConfigurationStatusSchema, t.Unknown()])),
      },
      {
        description:
          'A structure that encapsulates, or contains, the media storage configuration properties.',
      },
    ),
  }),
} as const

export type UpdatemediastorageconfigurationModel = {
  [k in keyof typeof UpdatemediastorageconfigurationModel]: UnwrapSchema<
    (typeof UpdatemediastorageconfigurationModel)[k]
  >
}
