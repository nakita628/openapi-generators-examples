import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  sValidator(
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
