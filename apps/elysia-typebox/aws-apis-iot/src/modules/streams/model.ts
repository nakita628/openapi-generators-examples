import { t, type UnwrapSchema } from 'elysia'
import { StreamFileSchema, TagSchema } from '../../components/schemas'

export const StreamsModel = {
  DescribeStreamParams: t.Object({
    streamId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStreamParams: t.Object({
    streamId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStreamBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'The description of the stream.',
      }),
    ),
    files: t.Optional(
      t.Array(StreamFileSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'The files associated with the stream.',
      }),
    ),
    roleArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'An IAM role that allows the IoT service principal assumes to access your S3 files.',
      }),
    ),
  }),
  CreateStreamParams: t.Object({
    streamId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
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
    description: t.Optional(
      t.String({
        pattern: '[^\\p{C}]+',
        maxLength: 2028,
        description: 'A description of the stream.',
      }),
    ),
    files: t.Array(StreamFileSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The files to stream.',
    }),
    roleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'An IAM role that allows the IoT service principal to access your S3 files.',
    }),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata which can be used to manage streams.' }),
    ),
  }),
  DeleteStreamParams: t.Object({
    streamId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListStreamsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type StreamsModel = {
  [k in keyof typeof StreamsModel]: UnwrapSchema<(typeof StreamsModel)[k]>
}
