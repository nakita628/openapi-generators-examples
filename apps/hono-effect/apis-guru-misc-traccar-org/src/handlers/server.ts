import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ServerSchema } from '../components'

export const serverHandler = new Hono()
  .get('/server', (c) => { throw new Error('Not implemented') })
  .put('/server', sValidator('json', Schema.toStandardSchemaV1(ServerSchema)), (c) => { throw new Error('Not implemented') })
