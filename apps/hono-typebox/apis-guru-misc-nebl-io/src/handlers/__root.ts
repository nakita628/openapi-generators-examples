import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RpcRequestSchema } from '../components'

export const rootHandler = new Hono().post('/', tbValidator('json', RpcRequestSchema), (c) => { throw new Error('Not implemented') })
