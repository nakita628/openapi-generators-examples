import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  sValidator(
    'json',
    z
      .object({
        template: z.object({
          allow_additional_properties: z.boolean().exactOptional(),
          description: z.string().nullable().exactOptional(),
          document: z
            .object({
              id: z.string(),
              metadata: z.object({
                filename: z.string(),
                mime_type: z.literal('application/pdf'),
                size: z.int(),
              }),
              storage: z.literal('cache'),
            })
            .exactOptional(),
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
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
