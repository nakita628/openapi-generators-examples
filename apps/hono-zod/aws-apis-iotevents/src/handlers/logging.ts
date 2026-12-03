import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logging',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        loggingOptions: z
          .object({
            roleArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(LoggingLevelSchema, z.any().meta({ description: 'The logging level.' }))
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
              )
              .exactOptional(),
            detectorDebugOptions: z
              .intersection(
                DetectorDebugOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The values of the AWS IoT Events logging options.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
