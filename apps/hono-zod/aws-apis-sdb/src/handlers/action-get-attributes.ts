import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionGetAttributesHandler = new Hono()
  .get(
    '/#Action=GetAttributes',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
        ItemName: z.string(),
        AttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ConsistentRead: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetAttributes',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
