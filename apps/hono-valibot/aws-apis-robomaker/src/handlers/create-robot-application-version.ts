import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3EtagSchema } from '../components'

export const createRobotApplicationVersionHandler = new Hono().post(
  '/createRobotApplicationVersion',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the robot application.'),
      ),
      currentRevisionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description(
            'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          ),
        ),
      ),
      s3Etags: v.optional(
        v.pipe(
          v.array(S3EtagSchema),
          v.description(
            'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
          ),
        ),
      ),
      imageDigest: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
            v.minCodePoints(0),
            v.maxCodePoints(72),
          ),
          v.description(
            'A SHA256 identifier for the Docker image that you use for your robot application.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
