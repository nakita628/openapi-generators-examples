import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ApplySchema } from '../components'

export const applyHandler = new Hono()
  .get('/apply', (c) => { throw new Error('Not implemented') })
  .post('/apply', sValidator('json', ApplySchema), (c) => { throw new Error('Not implemented') })
