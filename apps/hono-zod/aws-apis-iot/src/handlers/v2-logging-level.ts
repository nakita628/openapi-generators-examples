import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LogTargetTypeSchema, LogTargetNameSchema } from '../components'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    sValidator(
      'query',
      z.object({
        targetType: z
          .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    ),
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
    '/v2LoggingLevel',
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
        logTarget: z
          .object({
            targetType: z
              .intersection(LogTargetTypeSchema, z.any().meta({ description: 'The target type.' }))
              .exactOptional(),
            targetName: z
              .intersection(LogTargetNameSchema, z.any().meta({ description: 'The target name.' }))
              .exactOptional(),
          })
          .meta({ description: 'A log target.' }),
        logLevel: z
          .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
          .meta({ description: 'The log level.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
