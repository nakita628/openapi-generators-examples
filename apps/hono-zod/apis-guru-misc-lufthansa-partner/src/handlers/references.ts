import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  sValidator('param', z.object({ aircraftCode: z.string(), cabinCode: z.string().default('C') })),
  sValidator('query', z.object({ lang: z.string().exactOptional() })),
  sValidator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
