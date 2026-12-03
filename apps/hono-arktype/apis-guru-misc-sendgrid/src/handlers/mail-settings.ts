import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
} from '../components'

export const mailSettingsHandler = new Hono()
  .get(
    '/mail_settings',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/address_whitelist',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/address_whitelist',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Indicates if your email address whitelist is enabled.',
        ),
        'list?': type('string[]').describe(
          'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/bounce_purge',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/bounce_purge',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', MailSettingsBouncePurgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/footer',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/footer',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', MailSettingsFooterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_bounce',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_bounce',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', MailSettingsForwardBounceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_spam',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_spam',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', MailSettingsForwardSpamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/template',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/template',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Indicates if you want to enable the legacy email template mail setting.',
        ),
        'html_content?': type('string').describe(
          'The new HTML content for your legacy email template.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
