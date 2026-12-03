import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      type({
        TemplateName: 'string',
        FromEmailAddress: 'string',
        TemplateSubject: 'string',
        TemplateContent: 'string',
        SuccessRedirectionURL: 'string',
        FailureRedirectionURL: 'string',
        Action: "'CreateCustomVerificationEmailTemplate'",
        Version: "'2010-12-01'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateCustomVerificationEmailTemplate',
    sValidator(
      'query',
      type({ Action: "'CreateCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
