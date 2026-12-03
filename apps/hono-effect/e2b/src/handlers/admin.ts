import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NewTeamAPIKeySchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sandboxes/running-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sandboxes/:sandboxID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/builds/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NewTeamAPIKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()), apiKeyID: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
