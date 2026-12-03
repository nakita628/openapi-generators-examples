import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    sValidator('param', v.object({ template_type: v.picklist(['email', 'sms']) })),
    sValidator(
      'query',
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_type/:slug',
    sValidator(
      'param',
      v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    sValidator(
      'param',
      v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(v.string(), v.description('The user-friendly name of the template')),
          subject: v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
          markup: v.pipe(
            v.nullable(v.string()),
            v.description('The editor markup used to generate the body of the template'),
          ),
          body: v.pipe(
            v.string(),
            v.description('The template body before variable interpolation'),
          ),
          delivered_by_clerk: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
          from_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
          reply_to_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/revert',
    sValidator(
      'param',
      v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    sValidator('param', v.object({ template_type: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          subject: v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
          body: v.pipe(
            v.string(),
            v.description('The template body before variable interpolation'),
          ),
          from_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
          reply_to_email_name: v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    sValidator(
      'param',
      v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          delivered_by_clerk: v.pipe(
            v.boolean(),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
