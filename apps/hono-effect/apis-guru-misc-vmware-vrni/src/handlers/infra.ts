import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const infraHandler = new Hono()
  .get('/infra/nodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/infra/nodes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
