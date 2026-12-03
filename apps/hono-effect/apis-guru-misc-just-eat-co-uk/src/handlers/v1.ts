import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OfflineRestaurantsRequestModelSchema, UserRoleSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:tenant/restaurants/event/offline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-je-requester': Schema.String, 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OfflineRestaurantsRequestModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:tenant/restaurants/:id/event/offline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-je-requester': Schema.String, 'x-je-user-role': UserRoleSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
