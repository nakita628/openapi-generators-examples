import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ChannelSchema, DisplayNameUserSchema, ImageUrlSchema, NameUserSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
        }).annotate({ description: 'Create a Member in invite state ' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(ChannelSchema),
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/conversations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
