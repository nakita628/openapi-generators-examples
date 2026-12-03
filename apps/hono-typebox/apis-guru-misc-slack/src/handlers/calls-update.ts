import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      desktop_app_join_url: Type.Optional(
        Type.String({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        }),
      ),
      id: Type.String({
        description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
      }),
      join_url: Type.Optional(
        Type.String({ description: 'The URL required for a client to join the Call.' }),
      ),
      title: Type.Optional(Type.String({ description: 'The name of the Call.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
