import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const idsHandler = new Hono().get(
  '/ids',
  sValidator(
    'query',
    z.object({ type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
