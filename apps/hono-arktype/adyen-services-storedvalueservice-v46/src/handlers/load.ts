import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueLoadRequestSchema } from '../components'

export const loadHandler = new Hono().post(
  '/load',
  sValidator('json', StoredValueLoadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
