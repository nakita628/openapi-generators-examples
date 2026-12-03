import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDeleteDomainHandler = new Hono()
  .get(
    '/#Action=DeleteDomain',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DeleteDomain'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDomain',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DeleteDomain'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
