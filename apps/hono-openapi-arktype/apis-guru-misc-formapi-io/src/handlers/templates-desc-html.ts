import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                allow_additional_properties: 'boolean',
                description: 'string | null',
                editable_submissions: 'boolean',
                'expiration_interval?': "'minutes' | 'hours' | 'days'",
                'expire_after?': 'number',
                expire_submissions: 'boolean',
                id: 'string',
                locked: 'boolean',
                name: 'string | null',
                'parent_folder_id?': 'string | null',
                'path?': 'string',
                public_submissions: 'boolean',
                public_web_form: 'boolean',
                redirect_url: 'string | null',
                slack_webhook_url: 'string | null',
                template_type: 'string',
                webhook_url: 'string | null',
                page_dimensions: 'unknown',
              }),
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
    type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'editable_submissions?': 'boolean',
        'expiration_interval?': "'minutes' | 'hours' | 'days'",
        'expire_after?': 'number',
        'expire_submissions?': 'boolean',
        'footer_html?': 'string | null',
        'header_html?': 'string | null',
        'html?': 'string | null',
        name: 'string | null',
        'public_submissions?': 'boolean',
        'public_web_form?': 'boolean',
        'redirect_url?': 'string | null',
        'scss?': 'string | null',
        'slack_webhook_url?': 'string | null',
        'template_type?': "'pdf' | 'html'",
        'webhook_url?': 'string | null',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
