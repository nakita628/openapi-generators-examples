import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      created_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
          ),
        ),
      ),
      date_start: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Call start time in UTC UNIX timestamp format'),
        ),
      ),
      desktop_app_join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          ),
        ),
      ),
      external_display_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
          ),
        ),
      ),
      external_unique_id: v.pipe(
        v.string(),
        v.description(
          'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
        ),
      ),
      join_url: v.pipe(
        v.string(),
        v.description('The URL required for a client to join the Call.'),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The name of the Call.'))),
      users: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
