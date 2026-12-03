import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AwsArnSchema, LogLevelSchema } from '../components'

export const loggingOptionsHandler = new Hono()
  .get(
    '/loggingOptions',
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
    '/loggingOptions',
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
        loggingOptionsPayload: type({
          'roleArn?': type(AwsArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that grants access.'),
          ),
          'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
        }).describe('Describes the logging options payload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
