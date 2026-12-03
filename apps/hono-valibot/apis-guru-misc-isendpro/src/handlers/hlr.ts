import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { HLRrequestSchema } from '../components'

export const hlrHandler = new Hono().post('/hlr', sValidator('json', HLRrequestSchema), (c) => { throw new Error('Not implemented') })
