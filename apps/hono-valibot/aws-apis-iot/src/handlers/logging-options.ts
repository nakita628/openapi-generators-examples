import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AwsArnSchema, LogLevelSchema } from '../components'

export const loggingOptionsHandler = new Hono()
  .get(
    '/loggingOptions',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loggingOptions',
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
        loggingOptionsPayload: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AwsArnSchema,
                v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
              ]),
              logLevel: v.intersect([
                LogLevelSchema,
                v.pipe(v.any(), v.description('The log level.')),
              ]),
            }),
          ),
          v.description('Describes the logging options payload.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
