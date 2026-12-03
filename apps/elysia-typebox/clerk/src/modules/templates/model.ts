import { t, type UnwrapSchema } from 'elysia'
import { TemplateSchema } from '../../components/schemas'

export const TemplatesModel = {
  GetTemplateListParams: t.Object({
    template_type: t.UnionEnum(['email', 'sms'], { default: undefined }),
  }),
  GetTemplateListQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  GetTemplateListResponse200: t.Array(TemplateSchema),
  GetTemplateParams: t.Object({
    template_type: t.UnionEnum(['email', 'sms'], { default: undefined }),
    slug: t.String(),
  }),
  UpsertTemplateParams: t.Object({
    template_type: t.UnionEnum(['email', 'sms'], { default: undefined }),
    slug: t.String(),
  }),
  UpsertTemplateBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The user-friendly name of the template' })),
      subject: t.Optional(
        t.Union([
          t.String({ description: 'The email subject.\nApplicable only to email templates.' }),
          t.Null(),
        ]),
      ),
      markup: t.Optional(
        t.Union([
          t.String({ description: 'The editor markup used to generate the body of the template' }),
          t.Null(),
        ]),
      ),
      body: t.Optional(
        t.String({ description: 'The template body before variable interpolation' }),
      ),
      delivered_by_clerk: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          }),
          t.Null(),
        ]),
      ),
      from_email_name: t.Optional(
        t.String({
          description:
            "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        }),
      ),
      reply_to_email_name: t.Optional(
        t.String({
          description:
            "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  RevertTemplateParams: t.Object({
    template_type: t.UnionEnum(['email', 'sms'], { default: undefined }),
    slug: t.String(),
  }),
  PreviewTemplateParams: t.Object({ template_type: t.String(), slug: t.String() }),
  PreviewTemplateBody: t.Object(
    {
      subject: t.Optional(
        t.Union([
          t.String({ description: 'The email subject.\nApplicable only to email templates.' }),
          t.Null(),
        ]),
      ),
      body: t.Optional(
        t.String({ description: 'The template body before variable interpolation' }),
      ),
      from_email_name: t.Optional(
        t.String({
          description:
            "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        }),
      ),
      reply_to_email_name: t.Optional(
        t.String({
          description:
            "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  PreviewTemplateResponse200: t.Object({}),
  ToggleTemplateDeliveryParams: t.Object({
    template_type: t.UnionEnum(['email', 'sms'], { default: undefined }),
    slug: t.String(),
  }),
  ToggleTemplateDeliveryBody: t.Object(
    {
      delivered_by_clerk: t.Optional(
        t.Boolean({
          description:
            'Whether Clerk should deliver emails or SMS messages based on the current template',
        }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
