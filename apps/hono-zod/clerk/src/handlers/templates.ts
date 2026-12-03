import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    sValidator('param', z.object({ template_type: z.enum(['email', 'sms']) })),
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_type/:slug',
    sValidator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:template_type/:slug',
    sValidator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .meta({ description: 'The user-friendly name of the template' })
          .exactOptional(),
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        markup: z
          .string()
          .nullable()
          .meta({ description: 'The editor markup used to generate the body of the template' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        delivered_by_clerk: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/revert',
    sValidator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/preview',
    sValidator('param', z.object({ template_type: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    sValidator('param', z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        delivered_by_clerk: z
          .boolean()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
