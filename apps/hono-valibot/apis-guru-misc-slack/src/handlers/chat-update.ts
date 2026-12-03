import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      as_user: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
          ),
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
          ),
        ),
      ),
      blocks: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
          ),
        ),
      ),
      channel: v.pipe(v.string(), v.description('Channel containing the message to be updated.')),
      link_names: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
          ),
        ),
      ),
      parse: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
          ),
        ),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
          ),
        ),
      ),
      ts: v.pipe(v.string(), v.description('Timestamp of the message to be updated.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
