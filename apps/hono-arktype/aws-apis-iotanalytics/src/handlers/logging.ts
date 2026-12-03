import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleArnSchema, LoggingLevelSchema, LoggingEnabledSchema } from '../components'

export const loggingHandler = new Hono()
  .get(
    '/logging',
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
  .put(
    '/logging',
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
        loggingOptions: type({
          'roleArn?': type(RoleArnSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to IoT Analytics to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(
            type('unknown').describe('The logging level. Currently, only ERROR is supported.'),
          ),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If true, logging is enabled for IoT Analytics.'),
          ),
        }).describe('Information about logging options.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
