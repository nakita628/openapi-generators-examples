import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  sValidator('query', z.object({ macAddress: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
