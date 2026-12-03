import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  sValidator(
    'json',
    v.pipe(
      v.object({
        template: v.object({
          allow_additional_properties: v.optional(v.boolean()),
          description: v.optional(v.nullable(v.string())),
          editable_submissions: v.optional(v.boolean()),
          expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
          expire_after: v.optional(v.number()),
          expire_submissions: v.optional(v.boolean()),
          footer_html: v.optional(v.nullable(v.string())),
          header_html: v.optional(v.nullable(v.string())),
          html: v.optional(v.nullable(v.string())),
          name: v.nullable(v.string()),
          public_submissions: v.optional(v.boolean()),
          public_web_form: v.optional(v.boolean()),
          redirect_url: v.optional(v.nullable(v.string())),
          scss: v.optional(v.nullable(v.string())),
          slack_webhook_url: v.optional(v.nullable(v.string())),
          template_type: v.optional(v.picklist(['pdf', 'html'])),
          webhook_url: v.optional(v.nullable(v.string())),
        }),
      }),
      v.metadata({
        examples: [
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
