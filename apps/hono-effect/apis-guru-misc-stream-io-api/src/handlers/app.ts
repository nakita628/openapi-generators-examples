import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateAppRequestSchema } from '../components'

export const appHandler = new Hono()
  .get('/app', (c) => { throw new Error('Not implemented') })
  .patch('/app', sValidator('json', Schema.toStandardSchemaV1(UpdateAppRequestSchema)), (c) => { throw new Error('Not implemented') })
