import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueRequestSchema } from '../components'

export const storedvalueHandler = new Hono().post(
  '/storedvalue',
  tbValidator('json', StoredValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
