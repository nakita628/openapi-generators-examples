import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateType: t.procedure
    .input(
      type({
        template_type: "'email' | 'sms'",
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(TemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateTypeSlug: t.procedure
    .input(type({ template_type: "'email' | 'sms'", slug: 'string' }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateTypeSlug: t.procedure
    .input(
      type({
        template_type: "'email' | 'sms'",
        slug: 'string',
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
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugRevert: t.procedure
    .input(type({ template_type: "'email' | 'sms'", slug: 'string' }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugPreview: t.procedure
    .input(
      type({
        template_type: 'string',
        slug: 'string',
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
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugToggleDelivery: t.procedure
    .input(
      type({
        template_type: "'email' | 'sms'",
        slug: 'string',
        'delivered_by_clerk?': type('boolean').describe(
          'Whether Clerk should deliver emails or SMS messages based on the current template',
        ),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
