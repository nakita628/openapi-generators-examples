import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsCreateHandler = new Hono().post(
  '/conversations.create',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      is_private: z
        .stringbool()
        .meta({ description: 'Create a private channel instead of a public one' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the public or private channel to create' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
