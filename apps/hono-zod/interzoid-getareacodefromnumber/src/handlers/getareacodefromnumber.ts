import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  sValidator('query', z.object({ license: z.string(), number: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
