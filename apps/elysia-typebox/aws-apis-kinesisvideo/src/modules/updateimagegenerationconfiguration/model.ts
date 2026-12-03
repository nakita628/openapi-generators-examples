import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationStatusSchema,
  FormatSchema,
  FormatConfigSchema,
  HeightPixelsSchema,
  ImageGenerationDestinationConfigSchema,
  ImageSelectorTypeSchema,
  SamplingIntervalSchema,
  WidthPixelsSchema,
} from '../../components/schemas'

export const UpdateimagegenerationconfigurationModel = {
  UpdateImageGenerationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateImageGenerationConfigurationBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    ImageGenerationConfiguration: t.Optional(
      t.Object(
        {
          Status: t.Optional(t.Intersect([ConfigurationStatusSchema, t.Unknown()])),
          ImageSelectorType: t.Optional(t.Intersect([ImageSelectorTypeSchema, t.Unknown()])),
          DestinationConfig: t.Optional(
            t.Intersect([ImageGenerationDestinationConfigSchema, t.Unknown()]),
          ),
          SamplingInterval: t.Optional(t.Intersect([SamplingIntervalSchema, t.Unknown()])),
          Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
          FormatConfig: t.Optional(t.Intersect([FormatConfigSchema, t.Unknown()])),
          WidthPixels: t.Optional(t.Intersect([WidthPixelsSchema, t.Unknown()])),
          HeightPixels: t.Optional(t.Intersect([HeightPixelsSchema, t.Unknown()])),
        },
        {
          description:
            'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
        },
      ),
    ),
  }),
} as const

export type UpdateimagegenerationconfigurationModel = {
  [k in keyof typeof UpdateimagegenerationconfigurationModel]: UnwrapSchema<
    (typeof UpdateimagegenerationconfigurationModel)[k]
  >
}
