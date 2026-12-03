import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReceivedDocumentCreateSchema } from '../components'

export const receivedDocumentsHandler = new Hono()
  .post('/received_documents', tbValidator('json', ReceivedDocumentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/received_documents/:guid/:format',
    tbValidator(
      'param',
      Type.Object({ guid: Type.String({ format: 'uuid' }), format: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        syntax: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('original')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
