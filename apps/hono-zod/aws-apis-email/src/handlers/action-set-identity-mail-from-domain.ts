import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionSetIdentityMailFromDomainHandler = new Hono()
  .get(
    '/#Action=SetIdentityMailFromDomain',
    sValidator(
      'query',
      z.object({
        Identity: z.string(),
        MailFromDomain: z.string().exactOptional(),
        BehaviorOnMXFailure: z.enum(['UseDefaultValue', 'RejectMessage']).exactOptional(),
        Action: z.literal('SetIdentityMailFromDomain'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=SetIdentityMailFromDomain',
    sValidator(
      'query',
      z.object({
        Action: z.literal('SetIdentityMailFromDomain'),
        Version: z.literal('2010-12-01'),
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
