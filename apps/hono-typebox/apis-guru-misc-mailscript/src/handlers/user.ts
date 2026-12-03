import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateUserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', tbValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
