import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  sValidator(
    'query',
    z.object({
      filter: z.enum(['active', 'inactive']).exactOptional(),
      filterLegacy: z.enum(['active', 'inactive']).exactOptional(),
      status: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['available', 'pending', 'sold']).default('available').meta({ deprecated: true }),
        ),
      ),
    }),
  ),
  sValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
