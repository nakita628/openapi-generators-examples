import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  sValidator(
    'json',
    z.strictObject({
      active: z
        .boolean()
        .meta({
          description:
            'This param requires an api key in the request header\nor it will be ignored',
        })
        .exactOptional(),
      approved: z.boolean().exactOptional(),
      email: z.string(),
      external_ids: z.object({}).exactOptional(),
      name: z.string(),
      password: z.string(),
      'user_fields[1]': z.boolean().exactOptional(),
      username: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
