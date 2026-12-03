import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.looseObject({
                  allow_additional_properties: v.boolean(),
                  description: v.nullable(v.string()),
                  editable_submissions: v.boolean(),
                  expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
                  expire_after: v.optional(v.number()),
                  expire_submissions: v.boolean(),
                  id: v.string(),
                  locked: v.boolean(),
                  name: v.nullable(v.string()),
                  parent_folder_id: v.optional(v.nullable(v.string())),
                  path: v.optional(v.string()),
                  public_submissions: v.boolean(),
                  public_web_form: v.boolean(),
                  redirect_url: v.nullable(v.string()),
                  slack_webhook_url: v.nullable(v.string()),
                  template_type: v.string(),
                  webhook_url: v.nullable(v.string()),
                }),
                v.check((input) => ['page_dimensions'].every((key) => key in input)),
              ),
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
