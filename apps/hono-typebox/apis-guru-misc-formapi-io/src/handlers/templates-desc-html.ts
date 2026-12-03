import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesDescHtmlHandler = new Hono().post(
  '/templates?desc=html',
  tbValidator(
    'json',
    Type.Object(
      {
        template: Type.Object({
          allow_additional_properties: Type.Optional(Type.Boolean()),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          editable_submissions: Type.Optional(Type.Boolean()),
          expiration_interval: Type.Optional(
            Type.Union([Type.Literal('minutes'), Type.Literal('hours'), Type.Literal('days')]),
          ),
          expire_after: Type.Optional(Type.Number()),
          expire_submissions: Type.Optional(Type.Boolean()),
          footer_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          header_html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          html: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          name: Type.Union([Type.String(), Type.Null()]),
          public_submissions: Type.Optional(Type.Boolean()),
          public_web_form: Type.Optional(Type.Boolean()),
          redirect_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          scss: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          slack_webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          template_type: Type.Optional(Type.Union([Type.Literal('pdf'), Type.Literal('html')])),
          webhook_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      },
      {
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
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
