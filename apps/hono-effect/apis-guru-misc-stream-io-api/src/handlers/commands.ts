import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateCommandRequestSchema, UpdateCommandRequestSchema } from '../components'

export const commandsHandler = new Hono()
  .get('/commands', (c) => { throw new Error('Not implemented') })
  .post(
    '/commands',
    sValidator('json', Schema.toStandardSchemaV1(CreateCommandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/commands/:name', (c) => { throw new Error('Not implemented') })
  .put(
    '/commands/:name',
    sValidator('json', Schema.toStandardSchemaV1(UpdateCommandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/commands/:name', (c) => { throw new Error('Not implemented') })
