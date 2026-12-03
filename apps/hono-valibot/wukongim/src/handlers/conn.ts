import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConnectionRequestSchema } from '../components'

export const connHandler = new Hono()
  .post('/conn/remove', sValidator('json', ConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conn/kick', sValidator('json', ConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
