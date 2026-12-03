import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const mailSettingsRouter = t.router({
  getMailSettings: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        result: type(
          type({
            description: type('string').describe('A description of the mail setting.'),
            enabled: type('boolean').describe(
              'Indicates if this mail setting is currently enabled.',
            ),
            name: type('string').describe('The name of the mail setting.'),
            title: type('string').describe('The title of the mail setting.'),
          }),
        )
          .array()
          .describe('The list of all mail settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsAddressWhitelist: t.procedure
    .output(MailSettingsAddressWhitelabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsAddressWhitelist: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe(
          'Indicates if your email address whitelist is enabled.',
        ),
        'list?': type('string[]').describe(
          'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
        ),
      }),
    )
    .output(MailSettingsAddressWhitelabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsBouncePurge: t.procedure.output(MailSettingsBouncePurgeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsBouncePurge: t.procedure
    .input(MailSettingsBouncePurgeSchema)
    .output(MailSettingsBouncePurgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsFooter: t.procedure.output(MailSettingsFooterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsFooter: t.procedure
    .input(MailSettingsFooterSchema)
    .output(MailSettingsFooterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardBounce: t.procedure.output(MailSettingsForwardBounceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsForwardBounce: t.procedure
    .input(MailSettingsForwardBounceSchema)
    .output(MailSettingsForwardBounceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardSpam: t.procedure.output(MailSettingsForwardSpamSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsForwardSpam: t.procedure
    .input(MailSettingsForwardSpamSchema)
    .output(MailSettingsForwardSpamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsTemplate: t.procedure.output(MailSettingsTemplateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsTemplate: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe(
          'Indicates if you want to enable the legacy email template mail setting.',
        ),
        'html_content?': type('string').describe(
          'The new HTML content for your legacy email template.',
        ),
      }),
    )
    .output(
      type({
        enabled: type('boolean').describe(
          'Indicates if the legacy email template mail setting is enabled.',
        ),
        html_content: type('string').describe('The HTML content of your legacy email template.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
