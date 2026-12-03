import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  sValidator(
    'json',
    v.strictObject({
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This param requires an api key in the request header\nor it will be ignored',
          ),
        ),
      ),
      approved: v.optional(v.boolean()),
      email: v.string(),
      external_ids: v.optional(v.object({})),
      name: v.string(),
      password: v.string(),
      'user_fields[1]': v.optional(v.boolean()),
      username: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
