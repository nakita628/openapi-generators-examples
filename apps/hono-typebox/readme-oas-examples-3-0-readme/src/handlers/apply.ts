import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ApplySchema } from '../components'

export const applyHandler = new Hono()
  .get('/apply', (c) => { throw new Error('Not implemented') })
  .post('/apply', tbValidator('json', ApplySchema), (c) => { throw new Error('Not implemented') })
