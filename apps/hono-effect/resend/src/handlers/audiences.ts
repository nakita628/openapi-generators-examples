import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAudienceOptionsSchema } from '../components'

export const audiencesHandler = new Hono()
  .get('/audiences', (c) => { throw new Error('Not implemented') })
  .post(
    '/audiences',
    sValidator('json', Schema.toStandardSchemaV1(CreateAudienceOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audiences/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
