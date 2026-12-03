import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStringContainsSchema } from '../components'

export const containsStringHandler = new Hono().post(
  '/ContainsString',
  tbValidator('json', InputStringContainsSchema),
  (c) => { throw new Error('Not implemented') },
)
