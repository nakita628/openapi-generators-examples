import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSetIdentityMailFromDomainHandler = new Hono()
  .get(
    '/#Action=SetIdentityMailFromDomain',
    sValidator(
      'query',
      v.object({
        Identity: v.string(),
        MailFromDomain: v.optional(v.string()),
        BehaviorOnMXFailure: v.optional(v.picklist(['UseDefaultValue', 'RejectMessage'])),
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetIdentityMailFromDomain',
    sValidator(
      'query',
      v.object({
        Action: v.literal('SetIdentityMailFromDomain'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
