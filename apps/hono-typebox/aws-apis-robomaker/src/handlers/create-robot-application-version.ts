import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { S3EtagSchema } from '../components'

export const createRobotApplicationVersionHandler = new Hono().post(
  '/createRobotApplicationVersion',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      application: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The application information for the robot application.',
      }),
      currentRevisionId: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.\\-]*',
          minLength: 1,
          maxLength: 40,
          description:
            'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        }),
      ),
      s3Etags: Type.Optional(
        Type.Array(S3EtagSchema, {
          description:
            'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        }),
      ),
      imageDigest: Type.Optional(
        Type.String({
          pattern: '[Ss][Hh][Aa]256:[0-9a-fA-F]{64}',
          minLength: 0,
          maxLength: 72,
          description:
            'A SHA256 identifier for the Docker image that you use for your robot application.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
