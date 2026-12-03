import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'json',
    z.object({
      id: z.string().exactOptional(),
      propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
      propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
