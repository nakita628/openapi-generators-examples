import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReceivedDocumentCreateSchema } from '../components'

export const receivedDocumentsHandler = new Hono()
  .post('/received_documents', sValidator('json', ReceivedDocumentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/received_documents/:guid/:format',
    sValidator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.string(),
      }),
    ),
    sValidator('query', v.object({ syntax: v.optional(v.picklist(['json', 'original']), 'json') })),
    (c) => { throw new Error('Not implemented') },
  )
