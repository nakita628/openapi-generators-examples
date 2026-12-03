import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatDeleteHandler = new Hono().post(
  '/chat.delete',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .stringbool()
        .meta({
          description:
            'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        })
        .exactOptional(),
      channel: z
        .string()
        .meta({ description: 'Channel containing the message to be deleted.' })
        .exactOptional(),
      ts: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Timestamp of the message to be deleted.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
