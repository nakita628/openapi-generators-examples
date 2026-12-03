import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('Override the title of the duplicated template.'),
      'collectionId?': type('string.uuid | null').describe(
        "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
