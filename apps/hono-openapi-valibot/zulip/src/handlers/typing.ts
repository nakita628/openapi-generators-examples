import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CodedErrorSchema, SimpleSuccessResponse } from '../components'

export const typingHandler = new Hono().post(
  '/typing',
  describeRoute({
    operationId: 'set-typing-status',
    summary: 'Set "typing" status',
    tags: ['users'],
    description:
      'Notify other users whether the current user is\n[typing a message][help-typing].\n\nClients implementing Zulip\'s typing notifications\nprotocol should work as follows:\n\n- Send a request to this endpoint with `"op": "start"` when a user\n  starts composing a message.\n- While the user continues to actively type or otherwise interact with\n  the compose UI (e.g. interacting with the compose box emoji picker),\n  send regular `"op": "start"` requests to this endpoint, using\n  `server_typing_started_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response as the time interval\n  between each request.\n- Send a request to this endpoint with `"op": "stop"` when a user\n  has stopped using the compose UI for the time period indicated by\n  `server_typing_stopped_wait_period_milliseconds` in the\n  [`POST /register`][api-register] response or when a user\n  cancels the compose action (if it had previously sent a "start"\n  notification for that compose action).\n- Start displaying a visual typing indicator for a given conversation\n  when a [`typing op:start`][start-typing] event is received\n  from the server.\n- Continue displaying a visual typing indicator for the conversation\n  until a [`typing op:stop`][stop-typing] event is received\n  from the server or the time period indicated by\n  `server_typing_started_expiry_period_milliseconds` in the\n  [`POST /register`][api-register] response has passed without\n  a new `typing "op": "start"` event for the conversation.\n\nThis protocol is designed to allow the server-side typing notifications\nimplementation to be stateless while being resilient as network failures\nwill not result in a user being incorrectly displayed as perpetually\ntyping.\n\nSee the subsystems documentation on [typing indicators][typing-protocol-docs]\nfor additional design details on Zulip\'s typing notifications protocol.\n\n**Changes**: Clients shouldn\'t care about the APIs prior to Zulip 8.0 (feature level 215)\nfor channel typing notifications, as no client actually implemented\nthe previous API for those.\n\nSupport for displaying channel typing notifications was new\nin Zulip 4.0 (feature level 58). Clients should indicate they support\nprocessing channel typing notifications via the `stream_typing_notifications`\nvalue in the `client_capabilities` parameter of the\n[`POST /register`][client-capabilities] endpoint.\n\n[help-typing]: /help/typing-notifications\n[api-register]: /api/register-queue\n[start-typing]: /api/get-events#typing-start\n[stop-typing]: /api/get-events#typing-stop\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n[typing-protocol-docs]: https://zulip.readthedocs.io/en/latest/subsystems/typing-indicators.html\n',
    responses: {
      '200': SimpleSuccessResponse,
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                CodedErrorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An example JSON error response when the user composes a channel message\nand `stream_id` is not specified:\n',
                  ),
                  v.metadata({
                    examples: [{ code: 'BAD_REQUEST', msg: 'Missing channel ID', result: 'error' }],
                  }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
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
