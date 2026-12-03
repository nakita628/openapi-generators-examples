import { t, type UnwrapSchema } from 'elysia'
import { S3EtagSchema } from '../../components/schemas'

export const CreatesimulationapplicationversionModel = {
  CreateSimulationApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSimulationApplicationVersionBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The application information for the simulation application.',
    }),
    currentRevisionId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.\\-]*',
        minLength: 1,
        maxLength: 40,
        description:
          'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
      }),
    ),
    s3Etags: t.Optional(
      t.Array(S3EtagSchema, {
        description:
          'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
      }),
    ),
    imageDigest: t.Optional(
      t.String({
        pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
        minLength: 0,
        maxLength: 72,
        description:
          'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
      }),
    ),
  }),
} as const

export type CreatesimulationapplicationversionModel = {
  [k in keyof typeof CreatesimulationapplicationversionModel]: UnwrapSchema<
    (typeof CreatesimulationapplicationversionModel)[k]
  >
}
