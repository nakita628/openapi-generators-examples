import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const emailRouter = t.router({
  putEmailAddressVerifyEmailAddressIdSend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailAddressVerifyEmailAddressIdVerifyActivationToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_address_id: Schema.Number, activation_token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Body: Schema.optionalKey(
            Schema.String.annotate({
              description: '{\n    "email_address" : "test222@user.com"\n}',
            }),
          ),
          email_address: Schema.String.annotate({ description: 'Your email.' }),
        }).annotate({ jsonSchemaExamples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_address_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailHistoryExportFilenameFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.Array(Schema.Unknown).annotate({
            description: 'The attachments of the email. See sample request for more details.',
          }),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The bcc of the email. See sample request for more details.',
            }),
          ),
          body: Schema.String.annotate({ description: 'The content of the email.' }),
          cc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The cc of the email. See sample request for more details.',
            }),
          ),
          'from.email_address_id': Schema.Number.annotate({
            description: "The sender's email address id.",
          }),
          'from.name': Schema.optionalKey(
            Schema.String.annotate({ description: "The sender's name." }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
          to: Schema.Array(Schema.Unknown).annotate({
            description: 'The recipients of the email. See sample request for more details.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              attachments: [
                {
                  content: '<string>',
                  content_id: '<string>',
                  disposition: '<string>',
                  filename: '<string>',
                  type: '<string>',
                },
              ],
              bcc: [{ email: '<string>', name: '<string>' }],
              body: '<string>|required',
              cc: [{ email: '<string>', name: '<string>' }],
              from: { email_address_id: '<integer>|required', name: '<string>' },
              schedule: '<integer>',
              subject: '<string>|required',
              to: [{ email: '<string>|required', name: '<string>' }],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'The attachments of the email.' }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The bcc of the email. Follows the same structure as `to`.',
            }),
          ),
          body: Schema.String.annotate({ description: 'The content of the email.' }),
          cc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The cc of the email. Follows the same structure as `to`.',
            }),
          ),
          'from.email_address_id': Schema.Number.annotate({
            description: "The sender's email address ID.",
          }),
          'from.name': Schema.optionalKey(
            Schema.String.annotate({ description: "The sender's name." }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          to: Schema.Array(Schema.Unknown).annotate({
            description: 'The recipients of the email.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              attachments: [
                {
                  content: 'ZmlsZSBjb250ZW50cw==',
                  content_id: 'text',
                  disposition: 'attachment',
                  filename: 'text.txt',
                  type: 'text/plain',
                },
              ],
              bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
              body: 'Lorem ipsum',
              cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
              from: { email_address_id: 1, name: 'Joanne Doe' },
              subject: 'Test subject',
              to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id_master: Schema.Number.annotate({
            description: 'The ID of the master template you want to base on.',
          }),
          template_name: Schema.String.annotate({
            description: 'The intended name for the new template.',
          }),
        }).annotate({ jsonSchemaExamples: [{ template_id_master: 57, template_name: 'Minions' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailTemplatesImagesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'Uploads your selected image file.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Uploads the image from the supplied URL.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.Number,
          body: Schema.String.annotate({ description: 'Your template body.' }),
          template_name: Schema.String.annotate({
            description: 'The intended name for the new template.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
