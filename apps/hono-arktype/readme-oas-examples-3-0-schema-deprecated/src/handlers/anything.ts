import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  sValidator(
    'query',
    type({
      'filter?': "'active' | 'inactive'",
      'filterLegacy?': "'active' | 'inactive'",
      status: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'available' | 'pending' | 'sold'").array(),
      ),
    }),
  ),
  sValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
