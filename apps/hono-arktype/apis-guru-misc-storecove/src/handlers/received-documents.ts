import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReceivedDocumentCreateSchema } from '../components'

export const receivedDocumentsHandler = new Hono()
  .post('/received_documents', sValidator('json', ReceivedDocumentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/received_documents/:guid/:format',
    sValidator('param', type({ guid: 'string.uuid', format: 'string' })),
    sValidator('query', type({ syntax: "'json' | 'original'" })),
    (c) => { throw new Error('Not implemented') },
  )
