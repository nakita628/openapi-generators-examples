import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { HLRrequestSchema } from '../components'

export const hlrHandler = new Hono().post('/hlr', tbValidator('json', HLRrequestSchema), (c) => { throw new Error('Not implemented') })
