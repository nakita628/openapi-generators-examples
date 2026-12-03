import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'detach?': type('boolean').describe('Whether to detach the document from the collection'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
