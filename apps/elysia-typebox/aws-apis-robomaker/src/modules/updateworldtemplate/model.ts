import { t, type UnwrapSchema } from 'elysia'
import { S3BucketSchema, S3KeySchema } from '../../components/schemas'

export const UpdateworldtemplateModel = {
  UpdateWorldTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorldTemplateBody: t.Object({
    template: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (arn) of the world template to update.',
    }),
    name: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 255,
        description: 'The name of the template.',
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
  }),
} as const

export type UpdateworldtemplateModel = {
  [k in keyof typeof UpdateworldtemplateModel]: UnwrapSchema<(typeof UpdateworldtemplateModel)[k]>
}
