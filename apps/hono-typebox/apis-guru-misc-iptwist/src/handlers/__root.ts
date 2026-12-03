import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RequestSchema } from '../components'

export const rootHandler = new Hono().post('/', tbValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
