import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      desktop_app_join_url: z
        .string()
        .meta({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
      join_url: z
        .string()
        .meta({ description: 'The URL required for a client to join the Call.' })
        .exactOptional(),
      title: z.string().meta({ description: 'The name of the Call.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
