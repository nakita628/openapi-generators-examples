import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationOptionSettingSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateplatformversionModel = {
  GET_CreatePlatformVersionQuery: t.Object({
    PlatformName: t.String(),
    PlatformVersion: t.String(),
    PlatformDefinitionBundle: t.ObjectString(
      {
        S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
      },
      { description: 'The bucket and key of an item stored in Amazon S3.' },
    ),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    OptionSettings: t.Optional(t.Array(ConfigurationOptionSettingSchema)),
    Tags: t.Optional(t.Array(TagSchema)),
    Action: t.Literal('CreatePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreatePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePlatformVersionQuery: t.Object({
    Action: t.Literal('CreatePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreatePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateplatformversionModel = {
  [k in keyof typeof ActionCreateplatformversionModel]: UnwrapSchema<
    (typeof ActionCreateplatformversionModel)[k]
  >
}
