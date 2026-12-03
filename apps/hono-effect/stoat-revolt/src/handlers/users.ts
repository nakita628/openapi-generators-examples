import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IdSchema,
  DataEditUserSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users/@me', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(DataEditUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/flags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/@me/username',
    sValidator('json', Schema.toStandardSchemaV1(DataChangeUsernameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/default_avatar',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/profile',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/dms', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:target/dm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:target/mutual',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:target/friend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:target/friend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:target/block',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:target/block',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/friend',
    sValidator('json', Schema.toStandardSchemaV1(DataSendFriendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
