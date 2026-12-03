import { t, type UnwrapSchema } from 'elysia'

export const EmailModel = {
  SendVerificationTokenParams: t.Object({ email_address_id: t.Number() }),
  VerifyAllowedEmailAddressParams: t.Object({
    email_address_id: t.Number(),
    activation_token: t.String(),
  }),
  CreateAllowedEmailAddressBody: t.Object(
    {
      Body: t.Optional(t.String({ description: '{\n    "email_address" : "test222@user.com"\n}' })),
      email_address: t.String({ description: 'Your email.' }),
    },
    { example: { Body: '', email_address: 'johndoe1@user.com' } },
  ),
  GetSpecificAllowedEmailAddressParams: t.Object({ email_address_id: t.Number() }),
  DeleteAllowedEmailAddressParams: t.Object({ email_address_id: t.Number() }),
  ExportHistoryParams: t.Object({ filename: t.String() }),
  GetSpecificEmailTemplateCategoryParams: t.Object({ category_id: t.String() }),
  GetAllTemplatesForCategoryParams: t.Object({ category_id: t.String() }),
  GetSpecificMasterTemplateParams: t.Object({ template_id: t.String() }),
  EmailPriceBody: t.Object(
    {
      attachments: t.Array(t.Unknown(), {
        description: 'The attachments of the email. See sample request for more details.',
      }),
      bcc: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The bcc of the email. See sample request for more details.',
        }),
      ),
      body: t.String({ description: 'The content of the email.' }),
      cc: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The cc of the email. See sample request for more details.',
        }),
      ),
      'from.email_address_id': t.Number({ description: "The sender's email address id." }),
      'from.name': t.Optional(t.String({ description: "The sender's name." })),
      subject: t.String({ description: 'The subject of the email.' }),
      to: t.Array(t.Unknown(), {
        description: 'The recipients of the email. See sample request for more details.',
      }),
    },
    {
      example: {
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
    },
  ),
  postEmailReceiptsBody: t.Object(
    {
      url: t.String({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    },
    { example: { url: 'http://yourdomain.com' } },
  ),
  EmailSendBody: t.Object(
    {
      attachments: t.Optional(
        t.Array(t.Unknown(), { description: 'The attachments of the email.' }),
      ),
      bcc: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The bcc of the email. Follows the same structure as `to`.',
        }),
      ),
      body: t.String({ description: 'The content of the email.' }),
      cc: t.Optional(
        t.Array(t.Unknown(), {
          description: 'The cc of the email. Follows the same structure as `to`.',
        }),
      ),
      'from.email_address_id': t.Number({ description: "The sender's email address ID." }),
      'from.name': t.Optional(t.String({ description: "The sender's name." })),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      to: t.Array(t.Unknown(), { description: 'The recipients of the email.' }),
    },
    {
      example: {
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
    },
  ),
  CreateNewEmailTemplateFromMasterTemplateBody: t.Object(
    {
      template_id_master: t.Number({
        description: 'The ID of the master template you want to base on.',
      }),
      template_name: t.String({ description: 'The intended name for the new template.' }),
    },
    { example: { template_id_master: 57, template_name: 'Minions' } },
  ),
  UploadImageToSpecificTemplateParams: t.Object({ template_id: t.String() }),
  UploadImageToSpecificTemplateBody: t.Object(
    {
      image: t.Optional(t.String({ description: 'Uploads your selected image file.' })),
      url: t.Optional(t.String({ description: 'Uploads the image from the supplied URL.' })),
    },
    { example: { image: 'image.png', url: 'http://yourdomain.com/image.png' } },
  ),
  GetSpecificEmailTemplateParams: t.Object({ template_id: t.Number() }),
  UpdateAnEmailTemplateParams: t.Object({ template_id: t.Number() }),
  UpdateAnEmailTemplateBody: t.Object({
    body: t.String({ description: 'Your template body.' }),
    template_name: t.String({ description: 'The intended name for the new template.' }),
  }),
  DeleteEmailTemplateParams: t.Object({ template_id: t.Number() }),
} as const

export type EmailModel = { [k in keyof typeof EmailModel]: UnwrapSchema<(typeof EmailModel)[k]> }
