import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsRestoreHandler = new Hono().post(
  '/documents.restore',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to restore the document to.',
      ),
      'revisionId?': type('string.uuid').describe('Identifier for the revision to restore to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
