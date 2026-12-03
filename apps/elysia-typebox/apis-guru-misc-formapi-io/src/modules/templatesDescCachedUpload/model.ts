import { t, type UnwrapSchema } from 'elysia'

export const TemplatesDescCachedUploadModel = {
  createPDFTemplateFromUploadBody: t.Object(
    {
      template: t.Object(
        {
          allow_additional_properties: t.Optional(t.Boolean()),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          document: t.Optional(
            t.Object({
              id: t.String(),
              metadata: t.Object({
                filename: t.String(),
                mime_type: t.Literal('application/pdf'),
                size: t.Integer({ maximum: 9007199254740991 }),
              }),
              storage: t.Literal('cache'),
            }),
          ),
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
        { title: 'upload_template_data' },
      ),
    },
    {
      example: {
        template: {
          document: {
            id: 'b6903dbfb15c13bbad1444c35064df9e',
            metadata: {
              filename: 'fw8ben-presigned.pdf',
              mime_type: 'application/pdf',
              size: 5885,
            },
            storage: 'cache',
          },
          name: 'Test Template Presigned',
        },
      },
      title: 'create_template_from_upload_data',
    },
  ),
  createPDFTemplateFromUploadResponse201: t.Object(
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

export type TemplatesDescCachedUploadModel = {
  [k in keyof typeof TemplatesDescCachedUploadModel]: UnwrapSchema<
    (typeof TemplatesDescCachedUploadModel)[k]
  >
}
