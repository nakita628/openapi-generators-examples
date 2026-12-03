import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  sValidator(
    'json',
    z
      .object({
        template: z.object({
          allow_additional_properties: z.boolean().exactOptional(),
          description: z.string().nullable().exactOptional(),
          editable_submissions: z.boolean().exactOptional(),
          expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
          expire_after: z.number().exactOptional(),
          expire_submissions: z.boolean().exactOptional(),
          footer_html: z.string().nullable().exactOptional(),
          header_html: z.string().nullable().exactOptional(),
          html: z.string().nullable().exactOptional(),
          name: z.string().nullable(),
          public_submissions: z.boolean().exactOptional(),
          public_web_form: z.boolean().exactOptional(),
          redirect_url: z.string().nullable().exactOptional(),
          scss: z.string().nullable().exactOptional(),
          slack_webhook_url: z.string().nullable().exactOptional(),
          template_type: z.enum(['pdf', 'html']).exactOptional(),
          webhook_url: z.string().nullable().exactOptional(),
        }),
      })
      .meta({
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
  (c) => { throw new Error('Not implemented') },
)
