import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({ description: 'Name of the file attachment.', examples: ['image.png'] }),
      documentId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
        }),
      ),
      contentType: Type.String({
        description: 'MIME type of the file attachment.',
        examples: ['image/png'],
      }),
      size: Type.Integer({ minimum: 0, description: 'Size of the file attachment in bytes.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
