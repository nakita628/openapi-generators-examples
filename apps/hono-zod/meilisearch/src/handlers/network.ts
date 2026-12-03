import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NetworkSchema } from '../components'

export const networkHandler = new Hono()
  .get('/network', (c) => { throw new Error('Not implemented') })
  .patch('/network', sValidator('json', NetworkSchema), (c) => { throw new Error('Not implemented') })
