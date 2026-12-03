import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const opinionsHandler = new Hono().post(
  '/opinions',
  sValidator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
