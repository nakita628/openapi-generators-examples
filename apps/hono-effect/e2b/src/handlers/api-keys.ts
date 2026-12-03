import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NewTeamAPIKeySchema, UpdateTeamAPIKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api-keys', (c) => { throw new Error('Not implemented') })
  .post('/api-keys', sValidator('json', Schema.toStandardSchemaV1(NewTeamAPIKeySchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api-keys/:apiKeyID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:apiKeyID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
