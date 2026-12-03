import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2LoggingOptionsHandler = new Hono()
  .get(
    '/v2LoggingOptions',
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
    '/v2LoggingOptions',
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
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.string(),
            v.description('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
          ),
          defaultLogLevel: v.pipe(
            v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
            v.description('The default logging level.'),
          ),
          disableAllLogs: v.pipe(
            v.boolean(),
            v.description('If true all logs are disabled. The default is false.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
