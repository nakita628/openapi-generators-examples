import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const regionsHandler = new Hono().get(
  '/regions',
  sValidator('query', z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) })),
  (c) => { throw new Error('Not implemented') },
)
