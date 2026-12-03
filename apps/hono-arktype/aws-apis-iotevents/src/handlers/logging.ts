import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AmazonResourceNameSchema,
  LoggingLevelSchema,
  LoggingEnabledSchema,
  DetectorDebugOptionsSchema,
} from '../components'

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
          'roleArn?': type(AmazonResourceNameSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
          ),
          'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
            type('unknown').describe(
              'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
            ),
          ),
        }).describe('The values of the AWS IoT Events logging options.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
