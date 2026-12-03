import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2LoggingOptionsHandler = new Hono()
  .get(
    '/v2LoggingOptions',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2LoggingOptions',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'roleArn?': type('string').describe(
          'The ARN of the role that allows IoT to write to Cloudwatch logs.',
        ),
        'defaultLogLevel?': type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
          'The default logging level.',
        ),
        'disableAllLogs?': type('boolean').describe(
          'If true all logs are disabled. The default is false.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
