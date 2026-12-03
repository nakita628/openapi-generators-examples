import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RoleArnSchema, LoggingLevelSchema, LoggingEnabledSchema } from '../components'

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
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to IoT Analytics to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({ description: 'The logging level. Currently, only ERROR is supported.' }),
              )
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If true, logging is enabled for IoT Analytics.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about logging options.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
