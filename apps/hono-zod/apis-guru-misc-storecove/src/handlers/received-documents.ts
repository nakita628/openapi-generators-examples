import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReceivedDocumentCreateSchema } from '../components'

export const receivedDocumentsHandler = new Hono()
  .post('/received_documents', sValidator('json', ReceivedDocumentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/received_documents/:guid/:format',
    sValidator('param', z.object({ guid: z.uuid(), format: z.string() })),
    sValidator('query', z.object({ syntax: z.enum(['json', 'original']).default('json') })),
    (c) => { throw new Error('Not implemented') },
  )
