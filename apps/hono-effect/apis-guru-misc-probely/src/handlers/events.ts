import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IdSchema } from '../components'

export const eventsHandler = new Hono()
  .get('/events/', (c) => { throw new Error('Not implemented') })
  .get(
    '/events/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
