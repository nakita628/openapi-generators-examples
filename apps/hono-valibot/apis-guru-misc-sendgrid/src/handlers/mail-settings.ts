import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/address_whitelist',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/address_whitelist',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates if your email address whitelist is enabled.'),
            ),
            list: v.pipe(
              v.array(v.string()),
              v.description(
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/bounce_purge',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/bounce_purge',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', MailSettingsBouncePurgeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/footer',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/footer',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', MailSettingsFooterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_bounce',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_bounce',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', MailSettingsForwardBounceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/forward_spam',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/forward_spam',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', MailSettingsForwardSpamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail_settings/template',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mail_settings/template',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if you want to enable the legacy email template mail setting.',
              ),
            ),
            html_content: v.pipe(
              v.string(),
              v.description('The new HTML content for your legacy email template.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
