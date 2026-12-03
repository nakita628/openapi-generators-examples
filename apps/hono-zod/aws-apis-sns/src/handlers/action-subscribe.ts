import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AttributeValueSchema } from '../components'

export const actionSubscribeHandler = new Hono()
  .get(
    '/#Action=Subscribe',
    sValidator(
      'query',
      z.object({
        TopicArn: z.string(),
        Protocol: z.string(),
        Endpoint: z.string().exactOptional(),
        Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
        ReturnSubscriptionArn: z.stringbool().exactOptional(),
        Action: z.literal('Subscribe'),
        Version: z.literal('2010-03-31'),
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
    '/#Action=Subscribe',
    sValidator(
      'query',
      z.object({ Action: z.literal('Subscribe'), Version: z.literal('2010-03-31') }),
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
