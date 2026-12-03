import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

export const profilesHandler = new Hono()
  .get(
    '/profiles/:profileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/profiles/:profileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profiles/:profileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
