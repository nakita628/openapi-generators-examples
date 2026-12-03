import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const emailRouter = t.router({
  putEmailAddressVerifyEmailAddressIdSend: t.procedure
    .input(type({ email_address_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailAddressVerifyEmailAddressIdVerifyActivationToken: t.procedure
    .input(type({ email_address_id: 'number', activation_token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailAddresses: t.procedure
    .input(
      type({
        'Body?': type('string').describe('{\n    "email_address" : "test222@user.com"\n}'),
        email_address: type('string').describe('Your email.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(type({ email_address_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(type({ email_address_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailHistoryExportFilenameFilename: t.procedure
    .input(type({ filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailMasterTemplatesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailMasterTemplatesCategoriesCategoryId: t.procedure
    .input(type({ category_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: t.procedure
    .input(type({ category_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailPrice: t.procedure
    .input(
      type({
        attachments: type('unknown[]').describe(
          'The attachments of the email. See sample request for more details.',
        ),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. See sample request for more details.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. See sample request for more details.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address id."),
        'from.name?': type('string').describe("The sender's name."),
        subject: type('string').describe('The subject of the email.'),
        to: type('unknown[]').describe(
          'The recipients of the email. See sample request for more details.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailReceipts: t.procedure
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailSend: t.procedure
    .input(
      type({
        'attachments?': type('unknown[]').describe('The attachments of the email.'),
        'bcc?': type('unknown[]').describe(
          'The bcc of the email. Follows the same structure as `to`.',
        ),
        body: type('string').describe('The content of the email.'),
        'cc?': type('unknown[]').describe(
          'The cc of the email. Follows the same structure as `to`.',
        ),
        'from.email_address_id': type('number').describe("The sender's email address ID."),
        'from.name?': type('string').describe("The sender's name."),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        to: type('unknown[]').describe('The recipients of the email.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailTemplates: t.procedure
    .input(
      type({
        template_id_master: type('number').describe(
          'The ID of the master template you want to base on.',
        ),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailTemplatesImagesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'image?': type('string').describe('Uploads your selected image file.'),
        'url?': type('string').describe('Uploads the image from the supplied URL.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplatesTemplateId: t.procedure.input(type({ template_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEmailTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: 'number',
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('The intended name for the new template.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
