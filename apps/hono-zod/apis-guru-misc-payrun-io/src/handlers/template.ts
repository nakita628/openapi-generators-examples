import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  sValidator('param', z.object({ DtoDataType: z.string() })),
  sValidator(
    'header',
    z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
