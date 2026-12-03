import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateBlockListRequestSchema, UpdateBlockListRequestSchema } from '../components'

export const blocklistsHandler = new Hono()
  .get('/blocklists', (c) => { throw new Error('Not implemented') })
  .post(
    '/blocklists',
    sValidator('json', Schema.toStandardSchemaV1(CreateBlockListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/blocklists/:name', (c) => { throw new Error('Not implemented') })
  .put(
    '/blocklists/:name',
    sValidator('json', Schema.toStandardSchemaV1(UpdateBlockListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/blocklists/:name', (c) => { throw new Error('Not implemented') })
