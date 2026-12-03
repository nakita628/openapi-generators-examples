import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  sValidator(
    'query',
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      email: z.string(),
      key: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
