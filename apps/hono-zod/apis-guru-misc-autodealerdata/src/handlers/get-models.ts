import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getModelsHandler = new Hono().get(
  '/getModels',
  sValidator('query', z.object({ jwt: z.string(), brandName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
