import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateUserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', sValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
