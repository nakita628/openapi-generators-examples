import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsOpenHandler = new Hono().post(
  '/conversations.open',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
        })
        .exactOptional(),
      return_im: z
        .stringbool()
        .meta({
          description:
            'Boolean, indicates you want the full IM channel definition in the response.',
        })
        .exactOptional(),
      users: z
        .string()
        .meta({
          description:
            'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
