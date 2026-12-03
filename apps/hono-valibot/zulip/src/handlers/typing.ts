import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const typingHandler = new Hono().post(
  '/typing',
  sValidator(
    'form',
    v.object({
      type: v.pipe(
        v.optional(v.picklist(['direct', 'stream', 'channel']), 'direct'),
        v.description(
          'Type of the message being composed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate a channel message is\nbeing composed.\n\nIn Zulip 8.0 (feature level 215), stopped supporting\n`"private"` as a valid value for this parameter.\n\nIn Zulip 7.0 (feature level 174), `"direct"` was added\nas the preferred way to indicate a direct message is being composed,\nbecoming the default value for this parameter and deprecating the\noriginal `"private"`.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n',
        ),
        v.metadata({ examples: ['direct'] }),
      ),
      op: v.pipe(
        v.picklist(['start', 'stop']),
        v.description('Whether the user has started (`"start"`) or stopped (`"stop"`) typing.\n'),
        v.metadata({ examples: ['start'] }),
      ),
      to: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'User IDs of the recipients of the message being typed. Required for the\n`"direct"` type. Ignored in the case of `"stream"` or `"channel"` type.\n\nClients should send a JSON-encoded list of user IDs, even if there is only\none recipient.\n\n**Changes**: In Zulip 8.0 (feature level 215), stopped using this parameter\nfor the `"stream"` type. Previously, in the case of the `"stream"` type, it\naccepted a single-element list containing the ID of the channel. A new parameter,\n`stream_id`, is now used for this. Note that the `"channel"` type did not\nexist at this feature level.\n\nSupport for typing notifications for channel\' messages\nis new in Zulip 4.0 (feature level 58). Previously, typing\nnotifications were only for direct messages.\n\nBefore Zulip 2.0.0, this parameter accepted only a JSON-encoded\nlist of email addresses. Support for the email address-based format was\nremoved in Zulip 3.0 (feature level 11).\n',
          ),
          v.metadata({ examples: [[9, 10]] }),
        ),
      ),
      stream_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'ID of the channel in which the message is being typed. Required for the `"stream"`\nor `"channel"` type. Ignored in the case of `"direct"` type.\n\n**Changes**: New in Zulip 8.0 (feature level 215). Previously, a single-element\nlist containing the ID of the channel was passed in `to` parameter.\n',
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      topic: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Topic to which message is being typed. Required for the `"stream"` or `"channel"`\ntype. Ignored in the case of `"direct"` type.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 372),\n`"(no topic)"` was not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n',
          ),
          v.metadata({ examples: ['typing notifications'] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
