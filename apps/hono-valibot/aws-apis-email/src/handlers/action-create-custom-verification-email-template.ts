import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.string(),
        TemplateSubject: v.string(),
        TemplateContent: v.string(),
        SuccessRedirectionURL: v.string(),
        FailureRedirectionURL: v.string(),
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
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
    '/#Action=CreateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      v.object({
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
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
