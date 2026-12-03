import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  tbValidator(
    'json',
    Type.Object(
      {
        template: Type.Object({
          allow_additional_properties: Type.Optional(Type.Boolean()),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          document: Type.Optional(
            Type.Object({
              id: Type.String(),
              metadata: Type.Object({
                filename: Type.String(),
                mime_type: Type.Literal('application/pdf'),
                size: Type.Integer(),
              }),
              storage: Type.Literal('cache'),
            }),
          ),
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
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
