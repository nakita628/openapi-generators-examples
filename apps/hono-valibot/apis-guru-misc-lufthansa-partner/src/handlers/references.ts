import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  sValidator(
    'param',
    v.object({ aircraftCode: v.string(), cabinCode: v.optional(v.string(), 'C') }),
  ),
  sValidator('query', v.partial(v.object({ lang: v.string() }))),
  sValidator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
