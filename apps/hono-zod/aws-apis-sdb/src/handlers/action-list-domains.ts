import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListDomains'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        MaxNumberOfDomains: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListDomains',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListDomains'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        MaxNumberOfDomains: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
