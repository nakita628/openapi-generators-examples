import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of a single key to set. Usable only if `profile` is not passed.',
          }),
        ),
        profile: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
          }),
        ),
        user: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID of user to change. This argument may only be specified by team admins on paid teams.',
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value to set a single key to. Usable only if `profile` is not passed.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
