import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dexIdsHandler = new Hono()
  .get('/dex-ids', (c) => { throw new Error('Not implemented') })
  .get(
    '/dex-ids/:dexId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dexId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
