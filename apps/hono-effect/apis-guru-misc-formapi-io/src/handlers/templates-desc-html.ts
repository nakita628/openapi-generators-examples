import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        template: Schema.Struct({
          allow_additional_properties: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          editable_submissions: Schema.optionalKey(Schema.Boolean),
          expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
          expire_after: Schema.optionalKey(Schema.Number),
          expire_submissions: Schema.optionalKey(Schema.Boolean),
          footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
          header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
          html: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.NullOr(Schema.String),
          public_submissions: Schema.optionalKey(Schema.Boolean),
          public_web_form: Schema.optionalKey(Schema.Boolean),
          redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
          slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          template_type: Schema.optionalKey(Schema.Literals(['pdf', 'html'])),
          webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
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
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
