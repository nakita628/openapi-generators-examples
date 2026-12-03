import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  sValidator(
    'query',
    v.object({
      filter: v.optional(v.picklist(['active', 'inactive'])),
      filterLegacy: v.optional(v.picklist(['active', 'inactive'])),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
            v.metadata({ deprecated: true }),
          ),
        ),
      ),
    }),
  ),
  sValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
