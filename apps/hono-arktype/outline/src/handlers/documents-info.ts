import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  sValidator(
    'json',
    type({
      'id?': type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'shareId?': type('string.uuid').describe(
        'Unique identifier for a document share, a shareId may be used in place of a document UUID',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
