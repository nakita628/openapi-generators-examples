import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v2Handler = new Hono()
  .post('/v2/providers/addon-matomo/resources', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
