import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetCallTokenRequestSchema } from '../components'

export const callsHandler = new Hono()
  .post('/calls/', tbValidator('json', GetCallTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/calls/:call_id', tbValidator('json', GetCallTokenRequestSchema), (c) => { throw new Error('Not implemented') })
