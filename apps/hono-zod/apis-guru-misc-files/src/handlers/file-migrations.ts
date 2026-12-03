import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileMigrationsHandler = new Hono().get(
  '/file_migrations/:id',
  sValidator(
    'param',
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
