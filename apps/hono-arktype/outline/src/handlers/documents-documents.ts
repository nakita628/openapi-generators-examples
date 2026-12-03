import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsDocumentsHandler = new Hono().post(
  '/documents.documents',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
