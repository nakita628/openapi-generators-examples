import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, TagValueSchema } from '../components'

export const actionCreateQueueHandler = new Hono()
  .get(
    '/#Action=CreateQueue',
    sValidator(
      'query',
      z.object({
        QueueName: z.string(),
        Attribute: z.record(z.string(), StringSchema).exactOptional(),
        Tag: z.record(z.string(), TagValueSchema).exactOptional(),
        Action: z.literal('CreateQueue'),
        Version: z.literal('2012-11-05'),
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
    '/#Action=CreateQueue',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateQueue'), Version: z.literal('2012-11-05') }),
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
