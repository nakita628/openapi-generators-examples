import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStringContainsSchema } from '../components'

export const containsStringHandler = new Hono().post(
  '/ContainsString',
  sValidator('json', InputStringContainsSchema),
  (c) => { throw new Error('Not implemented') },
)
