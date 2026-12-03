import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NetworkSchema } from '../components'

export const networkHandler = new Hono()
  .get('/network', (c) => { throw new Error('Not implemented') })
  .patch('/network', sValidator('json', Schema.toStandardSchemaV1(NetworkSchema)), (c) => { throw new Error('Not implemented') })
