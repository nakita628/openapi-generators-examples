import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  sValidator('form', z.string().meta({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  (c) => { throw new Error('Not implemented') },
)
