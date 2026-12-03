import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConnectionRequestSchema } from '../components'

export const connHandler = new Hono()
  .post('/conn/remove', tbValidator('json', ConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conn/kick', tbValidator('json', ConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
