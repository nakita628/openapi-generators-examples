import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreatestreamModel = {
  CreateStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStreamBody: t.Object({
    DeviceName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 128,
        description:
          '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
      }),
    ),
    StreamName: t.String({
      pattern: '[a-zA-Z0-9_.-]+',
      minLength: 1,
      maxLength: 256,
      description:
        '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
    }),
    MediaType: t.Optional(
      t.String({
        pattern: '[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+(,[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+)*',
        minLength: 1,
        maxLength: 128,
        description:
          '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
      }),
    ),
    KmsKeyId: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 2048,
        description:
          '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
      }),
    ),
    DataRetentionInHours: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
      }),
    ),
  }),
} as const

export type CreatestreamModel = {
  [k in keyof typeof CreatestreamModel]: UnwrapSchema<(typeof CreatestreamModel)[k]>
}
