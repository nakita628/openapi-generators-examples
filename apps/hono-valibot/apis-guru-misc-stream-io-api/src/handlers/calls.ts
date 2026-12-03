import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetCallTokenRequestSchema } from '../components'

export const callsHandler = new Hono()
  .post('/calls/', sValidator('json', GetCallTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/calls/:call_id', sValidator('json', GetCallTokenRequestSchema), (c) => { throw new Error('Not implemented') })
