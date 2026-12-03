import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PurgeSchema } from '../components'

export const purgeHandler = new Hono().post('/purge', tbValidator('json', PurgeSchema), (c) => { throw new Error('Not implemented') })
