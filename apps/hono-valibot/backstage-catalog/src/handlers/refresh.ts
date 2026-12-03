import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const refreshHandler = new Hono().post(
  '/refresh',
  sValidator(
    'json',
    v.pipe(
      v.strictObject({
        authorizationToken: v.optional(v.string()),
        entityRef: v.pipe(
          v.string(),
          v.description('The reference to a single entity that should be refreshed'),
        ),
      }),
      v.description('Options for requesting a refresh of entities in the catalog.'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
