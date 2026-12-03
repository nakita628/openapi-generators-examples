import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NetworkSchema } from '../components'

export const networkHandler = new Hono()
  .get('/network', (c) => { throw new Error('Not implemented') })
  .patch('/network', tbValidator('json', NetworkSchema), (c) => { throw new Error('Not implemented') })
