import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    sValidator('param', type({ template_type: "'email' | 'sms'" })),
    sValidator(
      'query',
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_type/:slug',
    sValidator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    sValidator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The user-friendly name of the template'),
        'subject?': type('string | null').describe(
          'The email subject.\nApplicable only to email templates.',
        ),
        'markup?': type('string | null').describe(
          'The editor markup used to generate the body of the template',
        ),
        'body?': type('string').describe('The template body before variable interpolation'),
        'delivered_by_clerk?': type('boolean | null').describe(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
        'from_email_name?': type('string').describe(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        'reply_to_email_name?': type('string').describe(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/revert',
    sValidator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    sValidator('param', type({ template_type: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        'subject?': type('string | null').describe(
          'The email subject.\nApplicable only to email templates.',
        ),
        'body?': type('string').describe('The template body before variable interpolation'),
        'from_email_name?': type('string').describe(
          "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        'reply_to_email_name?': type('string').describe(
          "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    sValidator('param', type({ template_type: "'email' | 'sms'", slug: 'string' })),
    sValidator(
      'json',
      type({
        'delivered_by_clerk?': type('boolean').describe(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
