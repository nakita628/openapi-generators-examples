import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchAppClientIdSchema, PostAppClientsSchema } from '../components'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appClients',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostAppClientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/appClients', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/appClients/:appClientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appClientId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/appClients/:appClientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appClientId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appClients/:appClientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appClientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchAppClientIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
