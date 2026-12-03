import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RpcRequestSchema } from '../components'

export const rootHandler = new Hono().post('/', sValidator('json', RpcRequestSchema), (c) => { throw new Error('Not implemented') })
