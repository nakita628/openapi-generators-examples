import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueLoadRequestSchema } from '../components'

export const loadHandler = new Hono().post(
  '/load',
  tbValidator('json', StoredValueLoadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
