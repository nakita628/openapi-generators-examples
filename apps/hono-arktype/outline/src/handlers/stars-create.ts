import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  sValidator(
    'json',
    type({
      'documentId?': type('string').describe(
        'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'index?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
