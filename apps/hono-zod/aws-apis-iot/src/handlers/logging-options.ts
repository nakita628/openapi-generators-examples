import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AwsArnSchema, LogLevelSchema } from '../components'

export const loggingOptionsHandler = new Hono()
  .get(
    '/loggingOptions',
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
  .post(
    '/loggingOptions',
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
        loggingOptionsPayload: z
          .object({
            roleArn: z
              .intersection(
                AwsArnSchema,
                z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
              )
              .exactOptional(),
            logLevel: z
              .intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the logging options payload.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
