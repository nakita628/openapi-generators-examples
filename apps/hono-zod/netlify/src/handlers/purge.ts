import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PurgeSchema } from '../components'

export const purgeHandler = new Hono().post('/purge', sValidator('json', PurgeSchema), (c) => { throw new Error('Not implemented') })
