import { t, type UnwrapSchema } from 'elysia'
import { S3BucketSchema, S3KeySchema, TagValueSchema } from '../../components/schemas'

export const CreateworldtemplateModel = {
  CreateWorldTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorldTemplateBody: t.Object({
    clientRequestToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 255,
        description: 'The name of the world template.',
      }),
    ),
    templateBody: t.Optional(
      t.String({
        pattern: '[\\S\\s]+',
        minLength: 1,
        maxLength: 262144,
        description: 'The world template body.',
      }),
    ),
    templateLocation: t.Optional(
      t.Object(
        {
          s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
          s3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        },
        { description: 'Information about a template location.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the world template.',
      }),
    ),
  }),
} as const

export type CreateworldtemplateModel = {
  [k in keyof typeof CreateworldtemplateModel]: UnwrapSchema<(typeof CreateworldtemplateModel)[k]>
}
