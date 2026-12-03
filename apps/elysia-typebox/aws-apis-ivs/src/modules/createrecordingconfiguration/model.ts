import { t, type UnwrapSchema } from 'elysia'
import {
  RecordingModeSchema,
  S3DestinationConfigurationSchema,
  TagValueSchema,
  TargetIntervalSecondsSchema,
} from '../../components/schemas'

export const CreaterecordingconfigurationModel = {
  CreateRecordingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRecordingConfigurationBody: t.Object({
    destinationConfiguration: t.Object(
      { s3: t.Optional(t.Intersect([S3DestinationConfigurationSchema, t.Unknown()])) },
      {
        description:
          'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
      },
    ),
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 0,
        maxLength: 128,
        description: 'Recording-configuration name. The value does not need to be unique.',
      }),
    ),
    recordingReconnectWindowSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 300,
        description:
          'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      }),
    ),
    thumbnailConfiguration: t.Optional(
      t.Object(
        {
          recordingMode: t.Optional(t.Intersect([RecordingModeSchema, t.Unknown()])),
          targetIntervalSeconds: t.Optional(
            t.Intersect([TargetIntervalSecondsSchema, t.Unknown()]),
          ),
        },
        { description: 'An object representing a configuration of thumbnails for recorded video.' },
      ),
    ),
  }),
} as const

export type CreaterecordingconfigurationModel = {
  [k in keyof typeof CreaterecordingconfigurationModel]: UnwrapSchema<
    (typeof CreaterecordingconfigurationModel)[k]
  >
}
