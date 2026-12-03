import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const raritiesHandler = new Hono()
  .get('/rarities', (c) => { throw new Error('Not implemented') })
  .get(
    '/rarities/:rarity',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rarity: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
