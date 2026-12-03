import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateChannelTypeRequestSchema, UpdateChannelTypeRequestSchema } from '../components'

export const channeltypesHandler = new Hono()
  .get('/channeltypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/channeltypes',
    sValidator('json', Schema.toStandardSchemaV1(CreateChannelTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channeltypes/:name', (c) => { throw new Error('Not implemented') })
  .put(
    '/channeltypes/:name',
    sValidator('json', Schema.toStandardSchemaV1(UpdateChannelTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/channeltypes/:name', (c) => { throw new Error('Not implemented') })
