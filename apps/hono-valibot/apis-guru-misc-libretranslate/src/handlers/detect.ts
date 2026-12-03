import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const detectHandler = new Hono().post(
  '/detect',
  sValidator(
    'form',
    v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
