import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection where the template should be created',
      ),
      publish: type('boolean').describe('Whether the new template should be published'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
