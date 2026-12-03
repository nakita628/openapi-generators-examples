import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .get('/anything/array-of-primitives', (c) => { throw new Error('Not implemented') })
  .get('/anything/object', sValidator('json', Schema.toStandardSchemaV1(ObjectSchema)), (c) => { throw new Error('Not implemented') })
  .get('/anything/markdown', (c) => { throw new Error('Not implemented') })
  .get('/anything/array-of-objects', (c) => { throw new Error('Not implemented') })
  .get('/anything/polymorphism', (c) => { throw new Error('Not implemented') })
  .get('/anything/recursive', (c) => { throw new Error('Not implemented') })
  .get('/anything/returns-as-json-but-is-actually-string', (c) => { throw new Error('Not implemented') })
