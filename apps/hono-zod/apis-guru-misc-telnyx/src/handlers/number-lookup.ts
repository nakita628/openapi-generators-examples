import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  sValidator('param', z.object({ phone_number: z.string().meta({ examples: ['+18665552368'] }) })),
  sValidator('query', z.object({ type: z.enum(['carrier', 'caller-name']).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
