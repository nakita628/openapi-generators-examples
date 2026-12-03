import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RequestSchema } from '../components'

export const rootHandler = new Hono().post('/', sValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
