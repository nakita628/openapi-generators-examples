import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      desktop_app_join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          ),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      ),
      join_url: v.optional(
        v.pipe(v.string(), v.description('The URL required for a client to join the Call.')),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The name of the Call.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
