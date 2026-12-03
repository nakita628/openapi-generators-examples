import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RealmRepresentationSchema } from '../components'

export const rootHandler = new Hono()
  .get('/', (c) => { throw new Error('Not implemented') })
  .post('/', sValidator('json', Schema.toStandardSchemaV1(RealmRepresentationSchema)), (c) => { throw new Error('Not implemented') })
