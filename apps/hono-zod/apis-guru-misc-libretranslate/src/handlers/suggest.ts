import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const suggestHandler = new Hono().post(
  '/suggest',
  sValidator('form', z.string().meta({ examples: ['es'] })),
  (c) => { throw new Error('Not implemented') },
)
