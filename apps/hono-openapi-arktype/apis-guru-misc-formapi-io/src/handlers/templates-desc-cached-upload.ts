import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AuthenticationErrorSchema } from '../components'

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  describeRoute({
    operationId: 'createPDFTemplateFromUpload',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  allow_additional_properties: false,
                  description: null,
                  document_filename: 'fw8ben-presigned.pdf',
                  document_processed: false,
                  document_state: 'pending',
                  document_url: '/uploads/test/cache/b6903dbfb15c13bbad1444c35064df9e',
                  editable_submissions: false,
                  expiration_interval: 'days',
                  expire_after: 7,
                  expire_submissions: false,
                  id: 'tpl_000000000000000004',
                  locked: false,
                  name: 'Test Template Presigned',
                  page_count: 0,
                  page_dimensions: null,
                  parent_folder_id: null,
                  path: '/',
                  permanent_document_url: null,
                  public_submissions: false,
                  public_web_form: false,
                  redirect_url: null,
                  slack_webhook_url: null,
                  template_type: 'pdf',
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
        description: 'returns a pending template',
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
    summary: 'Create a new PDF template from a cached presign upload',
    tags: ['PDF'],
  }),
  validator(
    'json',
    type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'document?': type({
          id: 'string',
          metadata: type({
            filename: 'string',
            mime_type: "'application/pdf'",
            size: 'number.integer',
          }),
          storage: "'cache'",
        }),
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
