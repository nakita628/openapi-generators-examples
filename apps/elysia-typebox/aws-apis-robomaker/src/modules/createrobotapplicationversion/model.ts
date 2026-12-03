import { t, type UnwrapSchema } from 'elysia'
import { S3EtagSchema } from '../../components/schemas'

export const CreaterobotapplicationversionModel = {
  CreateRobotApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRobotApplicationVersionBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The application information for the robot application.',
    }),
    currentRevisionId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.\\-]*',
        minLength: 1,
        maxLength: 40,
        description:
          'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
      }),
    ),
    s3Etags: t.Optional(
      t.Array(S3EtagSchema, {
        description:
          'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
      }),
    ),
    imageDigest: t.Optional(
      t.String({
        pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
        minLength: 0,
        maxLength: 72,
        description:
          'A SHA256 identifier for the Docker image that you use for your robot application.',
      }),
    ),
  }),
} as const

export type CreaterobotapplicationversionModel = {
  [k in keyof typeof CreaterobotapplicationversionModel]: UnwrapSchema<
    (typeof CreaterobotapplicationversionModel)[k]
  >
}
