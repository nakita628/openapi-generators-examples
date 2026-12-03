import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const refreshHandler = new Hono().post(
  '/refresh',
  sValidator(
    'json',
    type({
      'authorizationToken?': 'string',
      entityRef: type('string').describe(
        'The reference to a single entity that should be refreshed',
      ),
      '+': 'reject',
    }).describe('Options for requesting a refresh of entities in the catalog.'),
  ),
  (c) => { throw new Error('Not implemented') },
)
