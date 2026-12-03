import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApplySchema } from '../components'

export const applyHandler = new Hono()
  .get('/apply', (c) => { throw new Error('Not implemented') })
  .post('/apply', sValidator('json', Schema.toStandardSchemaV1(ApplySchema)), (c) => { throw new Error('Not implemented') })
