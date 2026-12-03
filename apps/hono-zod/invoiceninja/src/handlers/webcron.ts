import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webcronHandler = new Hono().get(
  '/webcron',
  sValidator(
    'header',
    z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
