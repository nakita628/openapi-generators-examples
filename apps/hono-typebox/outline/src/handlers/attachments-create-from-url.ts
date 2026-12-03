import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  tbValidator(
    'json',
    Type.Object({
      url: Type.String({ format: 'uri', description: 'The remote URL to fetch the file from.' }),
      documentId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the associated document, if any.',
        }),
      ),
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'An optional client-generated identifier for the attachment.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
