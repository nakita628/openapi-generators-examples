import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueRequestSchema } from '../components'

export const storedvalueHandler = new Hono().post(
  '/storedvalue',
  sValidator('json', StoredValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
