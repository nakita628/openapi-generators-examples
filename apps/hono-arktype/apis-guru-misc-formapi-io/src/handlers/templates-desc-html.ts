import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  sValidator(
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
