import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .put(
    '/logging',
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
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  ),
                ),
              ]),
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The logging level.')),
              ]),
              enabled: v.intersect([
                LoggingEnabledSchema,
                v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
              ]),
              detectorDebugOptions: v.intersect([
                DetectorDebugOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The values of the AWS IoT Events logging options.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
