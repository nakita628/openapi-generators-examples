import { t, type UnwrapSchema } from 'elysia'

export const TemplatesDescHtmlModel = {
  createHTMLTemplateBody: t.Object(
    {
      template: t.Object(
        {
          allow_additional_properties: t.Optional(t.Boolean()),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          editable_submissions: t.Optional(t.Boolean()),
          expiration_interval: t.Optional(
            t.UnionEnum(['minutes', 'hours', 'days'], { default: undefined }),
          ),
          expire_after: t.Optional(t.Number()),
          expire_submissions: t.Optional(t.Boolean()),
          footer_html: t.Optional(t.Union([t.String(), t.Null()])),
          header_html: t.Optional(t.Union([t.String(), t.Null()])),
          html: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Union([t.String(), t.Null()]),
          public_submissions: t.Optional(t.Boolean()),
          public_web_form: t.Optional(t.Boolean()),
          redirect_url: t.Optional(t.Union([t.String(), t.Null()])),
          scss: t.Optional(t.Union([t.String(), t.Null()])),
          slack_webhook_url: t.Optional(t.Union([t.String(), t.Null()])),
          template_type: t.Optional(t.UnionEnum(['pdf', 'html'], { default: undefined })),
          webhook_url: t.Optional(t.Union([t.String(), t.Null()])),
        },
        { title: 'html_template_data' },
      ),
    },
    {
      example: {
        template: {
          description: 'HTML template created via API',
          footer_html: 'Test Footer',
          header_html: 'Test Header',
          html: '<html><body><p>Test Content</p></body></html>',
          name: 'Test HTML Template',
          scss: 'body { color: #444; }',
          template_type: 'html',
        },
      },
      title: 'create_html_template_data',
    },
  ),
  createHTMLTemplateResponse201: t.Object(
    {
      allow_additional_properties: t.Boolean(),
      description: t.Union([t.String(), t.Null()]),
      editable_submissions: t.Boolean(),
      expiration_interval: t.Optional(
        t.UnionEnum(['minutes', 'hours', 'days'], { default: undefined }),
      ),
      expire_after: t.Optional(t.Number()),
      expire_submissions: t.Boolean(),
      id: t.String(),
      locked: t.Boolean(),
      name: t.Union([t.String(), t.Null()]),
      parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
      path: t.Optional(t.String()),
      public_submissions: t.Boolean(),
      public_web_form: t.Boolean(),
      redirect_url: t.Union([t.String(), t.Null()]),
      slack_webhook_url: t.Union([t.String(), t.Null()]),
      template_type: t.String(),
      webhook_url: t.Union([t.String(), t.Null()]),
    },
    { title: 'pending_template' },
  ),
} as const

export type TemplatesDescHtmlModel = {
  [k in keyof typeof TemplatesDescHtmlModel]: UnwrapSchema<(typeof TemplatesDescHtmlModel)[k]>
}
