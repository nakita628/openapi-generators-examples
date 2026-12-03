import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      name: z
        .string()
        .meta({
          description: 'Name of a single key to set. Usable only if `profile` is not passed.',
        })
        .exactOptional(),
      profile: z
        .string()
        .meta({
          description:
            'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
        })
        .exactOptional(),
      user: z
        .string()
        .meta({
          description:
            'ID of user to change. This argument may only be specified by team admins on paid teams.',
        })
        .exactOptional(),
      value: z
        .string()
        .meta({
          description: 'Value to set a single key to. Usable only if `profile` is not passed.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
