import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AuthenticationErrorSchema } from '../components'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  describeRoute({
    operationId: 'createHTMLTemplate',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  allow_additional_properties: false,
                  description: 'HTML template created via API',
                  document_filename: null,
                  document_processed: false,
                  document_state: 'pending',
                  document_url: null,
                  editable_submissions: false,
                  expiration_interval: 'days',
                  expire_after: 7,
                  expire_submissions: false,
                  id: 'tpl_000000000000000004',
                  locked: false,
                  name: 'Test HTML Template',
                  page_count: 1,
                  page_dimensions: null,
                  parent_folder_id: null,
                  path: '/',
                  permanent_document_url: null,
                  public_submissions: false,
                  public_web_form: false,
                  redirect_url: null,
                  slack_webhook_url: null,
                  template_type: 'html',
                  webhook_url: null,
                },
              },
            },
            schema: resolver(
              z
                .looseObject({
                  allow_additional_properties: z.boolean(),
                  description: z.string().nullable(),
                  editable_submissions: z.boolean(),
                  expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
                  expire_after: z.number().exactOptional(),
                  expire_submissions: z.boolean(),
                  id: z.string(),
                  locked: z.boolean(),
                  name: z.string().nullable(),
                  parent_folder_id: z.string().nullable().exactOptional(),
                  path: z.string().exactOptional(),
                  public_submissions: z.boolean(),
                  public_web_form: z.boolean(),
                  redirect_url: z.string().nullable(),
                  slack_webhook_url: z.string().nullable(),
                  template_type: z.string(),
                  webhook_url: z.string().nullable(),
                })
                .refine((val) => ['page_dimensions'].every((key) => key in val)),
            ),
          },
        },
        description: 'returns a created template',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(AuthenticationErrorSchema),
          },
        },
        description: 'authentication failed',
      },
    },
    security: [{ api_token_basic: [] }],
    summary: 'Create a new HTML template',
    tags: ['PDF'],
  }),
  validator(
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
