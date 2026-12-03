import { t, type UnwrapSchema } from 'elysia'
import {
  BoxedIntSchema,
  ComputeTypeSchema,
  NonEmptyStringSchema,
  S3BucketSchema,
  S3KeySchema,
  SourceLocationSchema,
  SourceRepositorySchema,
  SourceTypeSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateapplicationversionModel = {
  GET_CreateApplicationVersionQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    VersionLabel: t.String({ minLength: 1, maxLength: 100 }),
    Description: t.Optional(t.String({ maxLength: 200 })),
    SourceBuildInformation: t.Optional(
      t.ObjectString(
        {
          SourceType: t.Intersect([SourceTypeSchema, t.Unknown()]),
          SourceRepository: t.Intersect([SourceRepositorySchema, t.Unknown()]),
          SourceLocation: t.Intersect([SourceLocationSchema, t.Unknown()]),
        },
        { description: 'Location of the source code for an application version.' },
      ),
    ),
    SourceBundle: t.Optional(
      t.ObjectString(
        {
          S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
          S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        },
        { description: 'The bucket and key of an item stored in Amazon S3.' },
      ),
    ),
    BuildConfiguration: t.Optional(
      t.ObjectString(
        {
          ArtifactName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          CodeBuildServiceRole: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
          ComputeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
          Image: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
          TimeoutInMinutes: t.Optional(t.Intersect([BoxedIntSchema, t.Unknown()])),
        },
        { description: 'Settings for an AWS CodeBuild build.' },
      ),
    ),
    AutoCreateApplication: t.Optional(t.Boolean()),
    Process: t.Optional(t.Boolean()),
    Tags: t.Optional(t.Array(TagSchema)),
    Action: t.Literal('CreateApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateApplicationVersionQuery: t.Object({
    Action: t.Literal('CreateApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateapplicationversionModel = {
  [k in keyof typeof ActionCreateapplicationversionModel]: UnwrapSchema<
    (typeof ActionCreateapplicationversionModel)[k]
  >
}
