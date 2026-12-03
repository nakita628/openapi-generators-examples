import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  sValidator(
    'param',
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
