import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = CodedErrorSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'An example JSON error response when the user composes a channel message\nand `stream_id` is not specified:\n',
                    jsonSchemaExamples: [
                      { code: 'BAD_REQUEST', msg: 'Missing channel ID', result: 'error' },
                    ],
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.Literals(['direct', 'stream', 'channel'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('direct')))
          .annotate({
            description:
              'Type of the message being composed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate a channel message is\nbeing composed.\n\nIn Zulip 8.0 (feature level 215), stopped supporting\n`"private"` as a valid value for this parameter.\n\nIn Zulip 7.0 (feature level 174), `"direct"` was added\nas the preferred way to indicate a direct message is being composed,\nbecoming the default value for this parameter and deprecating the\noriginal `"private"`.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n',
            jsonSchemaExamples: ['direct'],
          }),
        op: Schema.Literals(['start', 'stop']).annotate({
          description: 'Whether the user has started (`"start"`) or stopped (`"stop"`) typing.\n',
          jsonSchemaExamples: ['start'],
        }),
        to: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            ),
          ).annotate({
            description:
              'User IDs of the recipients of the message being typed. Required for the\n`"direct"` type. Ignored in the case of `"stream"` or `"channel"` type.\n\nClients should send a JSON-encoded list of user IDs, even if there is only\none recipient.\n\n**Changes**: In Zulip 8.0 (feature level 215), stopped using this parameter\nfor the `"stream"` type. Previously, in the case of the `"stream"` type, it\naccepted a single-element list containing the ID of the channel. A new parameter,\n`stream_id`, is now used for this. Note that the `"channel"` type did not\nexist at this feature level.\n\nSupport for typing notifications for channel\' messages\nis new in Zulip 4.0 (feature level 58). Previously, typing\nnotifications were only for direct messages.\n\nBefore Zulip 2.0.0, this parameter accepted only a JSON-encoded\nlist of email addresses. Support for the email address-based format was\nremoved in Zulip 3.0 (feature level 11).\n',
            jsonSchemaExamples: [[9, 10]],
          }),
        ),
        stream_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'ID of the channel in which the message is being typed. Required for the `"stream"`\nor `"channel"` type. Ignored in the case of `"direct"` type.\n\n**Changes**: New in Zulip 8.0 (feature level 215). Previously, a single-element\nlist containing the ID of the channel was passed in `to` parameter.\n',
              jsonSchemaExamples: [7],
            }),
        ),
        topic: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Topic to which message is being typed. Required for the `"stream"` or `"channel"`\ntype. Ignored in the case of `"direct"` type.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 372),\n`"(no topic)"` was not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 4.0 (feature level 58). Previously, typing notifications\nwere only for direct messages.\n',
            jsonSchemaExamples: ['typing notifications'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
