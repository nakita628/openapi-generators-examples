import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AnchorSchema,
  AttachmentSchema,
  MessagesBaseSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  InvalidMessageErrorSchema,
  NonExistingChannelNameErrorSchema,
  RequiredContentSchema,
  OptionalContentSchema,
  ReactionTypeSchema,
  EmojiCodeSchema,
  SimpleSuccessResponse,
} from '../components'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    describeRoute({
      operationId: 'get-messages',
      summary: 'Get messages',
      tags: ['messages'],
      description:
        "This endpoint is the primary way to fetch messages. It is used by all official\nZulip clients (e.g. the web, desktop, mobile, and terminal clients) as well as\nmany bots, API clients, backup scripts, etc.\n\nMost queries will specify a [narrow filter](/api/get-messages#parameter-narrow),\nto fetch the messages matching any supported [search\nquery](/help/search-for-messages). If not specified, it will return messages\ncorresponding to the user's [combined feed](/help/combined-feed). There are two\nways to specify which messages matching the narrow filter to fetch:\n\n- A range of messages, described by an `anchor` message ID (or a string-format\n  specification of how the server should computer an anchor to use) and a maximum\n  number of messages in each direction from that anchor.\n\n- A rarely used variant (`message_ids`) where the client specifies the message IDs\n  to fetch.\n\nThe server returns the matching messages, sorted by message ID, as well as some\nmetadata that makes it easy for a client to determine whether there are more\nmessages matching the query that were not returned due to the `num_before` and\n`num_after` limits.\n\nNote that a user's message history does not contain messages sent to\nchannels before they [subscribe](/api/subscribe), and newly created\nbot users are not usually subscribed to any channels.\n\nWe recommend requesting at most 1000 messages in a batch, to avoid generating very\nlarge HTTP responses. A maximum of 5000 messages can be obtained per request;\nattempting to exceed this will result in an error.\n\n**Changes**: The `message_ids` option is new in Zulip 10.0 (feature level 300).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.Unknown,
                        msg: Schema.Unknown,
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        anchor: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
                          }),
                        ),
                        found_newest: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
                          }),
                        ),
                        found_oldest: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
                          }),
                        ),
                        found_anchor: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
                          }),
                        ),
                        history_limited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
                          }),
                        ),
                        messages: Schema.Array(
                          (() => {
                            const M0 = MessagesBaseSchema
                            const M1 = Schema.StructWithRest(
                              Schema.Struct({
                                avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                                client: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                content_type: Schema.optionalKey(Schema.Unknown),
                                display_recipient: Schema.optionalKey(Schema.Unknown),
                                edit_history: Schema.optionalKey(Schema.Unknown),
                                id: Schema.optionalKey(Schema.Unknown),
                                is_me_message: Schema.optionalKey(Schema.Unknown),
                                last_edit_timestamp: Schema.optionalKey(Schema.Unknown),
                                last_moved_timestamp: Schema.optionalKey(Schema.Unknown),
                                reactions: Schema.optionalKey(Schema.Unknown),
                                recipient_id: Schema.optionalKey(Schema.Unknown),
                                sender_email: Schema.optionalKey(Schema.Unknown),
                                sender_full_name: Schema.optionalKey(Schema.Unknown),
                                sender_id: Schema.optionalKey(Schema.Unknown),
                                sender_realm_str: Schema.optionalKey(Schema.Unknown),
                                stream_id: Schema.optionalKey(Schema.Unknown),
                                subject: Schema.optionalKey(Schema.Unknown),
                                submessages: Schema.optionalKey(Schema.Unknown),
                                timestamp: Schema.optionalKey(Schema.Unknown),
                                topic_links: Schema.optionalKey(Schema.Unknown),
                                type: Schema.optionalKey(Schema.Unknown),
                                flags: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                  }),
                                ),
                                match_content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                                  }),
                                ),
                                match_subject: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'avatar_url',
                                    'client',
                                    'content',
                                    'content_type',
                                    'display_recipient',
                                    'edit_history',
                                    'id',
                                    'is_me_message',
                                    'last_edit_timestamp',
                                    'last_moved_timestamp',
                                    'reactions',
                                    'recipient_id',
                                    'sender_email',
                                    'sender_full_name',
                                    'sender_id',
                                    'sender_realm_str',
                                    'stream_id',
                                    'subject',
                                    'submessages',
                                    'timestamp',
                                    'topic_links',
                                    'type',
                                    'flags',
                                    'match_content',
                                    'match_subject',
                                  ].includes(key),
                                ),
                              ),
                            )
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ).annotate({
                          description:
                            'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'anchor',
                              'found_newest',
                              'found_oldest',
                              'found_anchor',
                              'history_limited',
                              'messages',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            anchor: 21,
                            found_newest: true,
                            found_anchor: true,
                            result: 'success',
                            msg: '',
                            messages: [
                              {
                                subject: '',
                                sender_realm_str: 'zulip',
                                type: 'private',
                                content:
                                  '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                                flags: ['read'],
                                id: 16,
                                display_recipient: [
                                  {
                                    id: 4,
                                    is_mirror_dummy: false,
                                    email: 'hamlet@zulip.com',
                                    full_name: 'King Hamlet',
                                  },
                                  {
                                    id: 5,
                                    is_mirror_dummy: false,
                                    email: 'iago@zulip.com',
                                    full_name: 'Iago',
                                  },
                                  {
                                    id: 8,
                                    is_mirror_dummy: false,
                                    email: 'prospero@zulip.com',
                                    full_name: 'Prospero from The Tempest',
                                  },
                                ],
                                content_type: 'text/html',
                                is_me_message: false,
                                timestamp: 1527921326,
                                sender_id: 4,
                                sender_full_name: 'King Hamlet',
                                recipient_id: 27,
                                topic_links: [],
                                client: 'ZulipDataImport',
                                avatar_url:
                                  'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                                submessages: [],
                                sender_email: 'hamlet@zulip.com',
                                reactions: [],
                              },
                              {
                                subject: 'Verona3',
                                stream_id: 5,
                                sender_realm_str: 'zulip',
                                type: 'stream',
                                content:
                                  '<p>Wait, is this from the frontend js code or backend python code</p>',
                                flags: ['read'],
                                id: 21,
                                display_recipient: 'Verona',
                                content_type: 'text/html',
                                is_me_message: false,
                                timestamp: 1527939746,
                                sender_id: 4,
                                sender_full_name: 'King Hamlet',
                                recipient_id: 20,
                                topic_links: [],
                                client: 'ZulipDataImport',
                                avatar_url:
                                  'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                                submessages: [],
                                sender_email: 'hamlet@zulip.com',
                                reactions: [],
                              },
                            ],
                          },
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anchor: Schema.optionalKey(AnchorSchema),
          include_anchor: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          anchor_date: Schema.optionalKey(Schema.String),
          num_before: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          num_after: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          client_gravatar: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          apply_markdown: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          use_first_unread_anchor: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          allow_empty_topic_name: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages',
    describeRoute({
      operationId: 'send-message',
      summary: 'Send a message',
      tags: ['messages'],
      description:
        'Send a [channel message](/help/introduction-to-topics) or a\n[direct message](/help/direct-messages).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The unique ID assigned to the sent message.\n',
                        }),
                        message_url: Schema.String.annotate({
                          description:
                            "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
                        }),
                        message_link: Schema.String.annotate({
                          description:
                            'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
                        }),
                        automatic_new_visibility_policy: Schema.optionalKey(
                          Schema.Literals([2, 3]).annotate({
                            description:
                              "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'id',
                              'message_url',
                              'message_link',
                              'automatic_new_visibility_policy',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            msg: '',
                            id: 42,
                            message_url:
                              'https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42',
                            message_link:
                              '[#test here > test @ 💬](https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42)',
                            automatic_new_visibility_policy: 2,
                            result: 'success',
                          },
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
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = NonExistingChannelNameErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'A typical failed JSON response for when a channel message is sent to a channel\nthat does not exist:\n',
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'A typical failed JSON response for when a direct message is sent to a user\nthat does not exist:\n',
                        jsonSchemaExamples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: "Invalid email 'eeshan@zulip.com'",
                            result: 'error',
                          },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the message was rejected because\nthe message contains a stream wildcard mention, but the user doesn\'t have\npermission to use such a mention in this channel as the user is not present\nin `can_mention_many_users_group` and the channel contains a large number\nof subscribers.\n\n**Changes**: New in Zulip 8.0 (feature level 229). Previously, this\nerror returned the `"BAD_REQUEST"` code.\n',
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: 'You do not have permission to use channel wildcard mentions in this channel.',
                            code: 'STREAM_WILDCARD_MENTION_NOT_ALLOWED',
                          },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          "An example JSON error response for when the message was rejected because\nthe message contains a topic wildcard mention, but the user doesn't have\npermission to use such a mention in this topic as the user is not present\nin `can_mention_many_users_group` and the topic contains a large number\nof participants.\n\n**Changes**: New in Zulip 8.0 (feature level 229). Previously,\n`wildcard_mention_policy` was not enforced for topic mentions.\n",
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: 'You do not have permission to use topic wildcard mentions in this topic.',
                            code: 'TOPIC_WILDCARD_MENTION_NOT_ALLOWED',
                          },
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
                  ]),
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
          type: Schema.Literals(['direct', 'channel', 'stream', 'private']).annotate({
            description:
              'The type of message to be sent.\n\n`"direct"` for a direct message and `"stream"` or `"channel"` for a\nchannel message.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to request a channel message.\n\nIn Zulip 7.0 (feature level 174), `"direct"` was added as\nthe preferred way to request a direct message, deprecating the original\n`"private"`. While `"private"` is still supported for requesting direct\nmessages, clients are encouraged to use to the modern convention with\nservers that support it, because support for `"private"` will eventually\nbe removed.\n',
            jsonSchemaExamples: ['direct'],
          }),
          to: Schema.Union([
            Schema.String,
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
            ),
          ]).annotate({
            description:
              'The channel or users receiving the message.\n\nFor channel messages, this is either the name or integer ID of the\nchannel.\n\nFor direct messages, this is either a list containing integer user IDs or\na list containing string Zulip API email addresses. The ID or email\naddress of the user sending the message can be included in the list, but\nwill be ignored by the server, unless the user sending the message is the\nonly recipient of the message.\n\n**Changes**: In Zulip 2.0.0, support for using user/channel IDs was added.\n',
            jsonSchemaExamples: [[9, 10]],
          }),
          content: RequiredContentSchema,
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded\nthis as `subject`, which is currently a deprecated alias.\n',
              jsonSchemaExamples: ['Castle'],
            }),
          ),
          queue_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\nthe [event queue](/api/register-queue) ID for the client.\n\nIf passed, `local_id` is required.\n\nIf the message is successfully sent, the server will include\n`local_message_id` in the [`message` event](/api/get-events#message) that\nthe client with this `queue_id` will receive.\n',
              jsonSchemaExamples: ['fb67bf8a-c031-47cc-84cf-ed80accacda8'],
            }),
          ),
          local_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\na unique string-format identifier chosen freely by the client.\n\nIf passed, `queue_id` is required.\n\nIf the message is successfully sent, the server will pass it back to\nthe client without inspecting it as `local_message_id` in the\n[`message` event](/api/get-events#message) that the client with the\nabove `queue_id` will receive.\n',
              jsonSchemaExamples: ['100.01'],
            }),
          ),
          read_by_sender: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether the message should be initially marked read by its\nsender. If unspecified, the server uses a heuristic based\non the client name.\n\n**Changes**: New in Zulip 8.0 (feature level 236).\n',
                jsonSchemaExamples: [true],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:message_id/history',
    describeRoute({
      operationId: 'get-message-history',
      summary: "Get a message's edit history",
      tags: ['messages'],
      description:
        'Fetch the message edit history of a previously edited message.\n\nNote that edit history may be disabled in some organizations; see the\n[Zulip help center documentation on editing messages][edit-settings].\n\n[edit-settings]: /help/view-a-messages-edit-history\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        message_history: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                topic: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The topic of the message immediately\nafter this edit event.\n',
                                  }),
                                ),
                                prev_topic: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
                                  }),
                                ),
                                stream: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
                                  }),
                                ),
                                prev_stream: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
                                  }),
                                ),
                                content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
                                  }),
                                ),
                                rendered_content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                  }),
                                ),
                                prev_content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
                                  }),
                                ),
                                prev_rendered_content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                  }),
                                ),
                                user_id: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                    description:
                                      'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
                                  }),
                                ),
                                content_html_diff: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
                                  }),
                                ),
                                timestamp: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'The UNIX timestamp for this edit.\n',
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'topic',
                                    'prev_topic',
                                    'stream',
                                    'prev_stream',
                                    'content',
                                    'rendered_content',
                                    'prev_content',
                                    'prev_rendered_content',
                                    'user_id',
                                    'content_html_diff',
                                    'timestamp',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ).annotate({
                            description:
                              'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'message_history',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            message_history: [
                              {
                                content: 'Hello!',
                                topic: 'party at my houz',
                                rendered_content: '<p>Hello!</p>',
                                timestamp: 1530129122,
                                user_id: 5,
                              },
                              {
                                topic: 'party at my house',
                                content: 'Howdy!',
                                prev_content: 'Hello!',
                                rendered_content: '<p>Howdy!</p>',
                                user_id: 5,
                                prev_rendered_content: '<p>Hello!</p>',
                                content_html_diff:
                                  '<div><p><span class="highlight_text_inserted">Howdy!</span></p> <p><span class="highlight_text_deleted">Hello!</span></p></div>',
                                prev_topic: 'party at my houz',
                                timestamp: 1530129134,
                              },
                            ],
                            msg: '',
                            result: 'success',
                          },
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
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = InvalidMessageErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'An example JSON response for when the specified message does not exist:\n',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_empty_topic_name: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/flags',
    describeRoute({
      operationId: 'update-message-flags',
      summary: 'Update personal message flags',
      tags: ['messages'],
      description:
        'Add or remove personal message flags like `read` and `starred`\non a collection of message IDs.\n\nSee also the endpoint for [updating flags on a range of\nmessages within a narrow](/api/update-message-flags-for-narrow).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        messages: Schema.optionalKey(
                          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                            description: 'An array with the IDs of the modified messages.\n',
                          }),
                        ),
                        ignored_because_not_subscribed_channels: Schema.optionalKey(
                          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'messages',
                              'ignored_because_not_subscribed_channels',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            msg: '',
                            messages: [4, 18, 15],
                            ignored_because_not_subscribed_channels: [12, 13, 9],
                            result: 'success',
                          },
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
          messages: Schema.Unknown.pipe(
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
            description: 'An array containing the IDs of the target messages.\n',
            jsonSchemaExamples: [[4, 8, 15]],
          }),
          op: Schema.Literals(['add', 'remove']).annotate({
            description: 'Whether to `add` the flag or `remove` it.\n',
            jsonSchemaExamples: ['add'],
          }),
          flag: Schema.String.annotate({
            description: 'The flag that should be added/removed.\n',
            jsonSchemaExamples: ['read'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/flags/narrow',
    describeRoute({
      operationId: 'update-message-flags-for-narrow',
      summary: 'Update personal message flags for narrow',
      tags: ['messages'],
      description:
        'Add or remove personal message flags like `read` and `starred`\non a range of messages within a narrow.\n\nSee also [the endpoint for updating flags on specific message\nIDs](/api/update-message-flags).\n\n**Changes**: New in Zulip 6.0 (feature level 155).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        processed_count: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
                        }),
                        updated_count: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
                        }),
                        first_processed_id: Schema.NullOr(
                          Schema.Number.check(Schema.isInt()),
                        ).annotate({
                          description:
                            'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
                        }),
                        last_processed_id: Schema.NullOr(
                          Schema.Number.check(Schema.isInt()),
                        ).annotate({
                          description:
                            'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
                        }),
                        found_oldest: Schema.Boolean.annotate({
                          description:
                            'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
                        }),
                        found_newest: Schema.Boolean.annotate({
                          description:
                            'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
                        }),
                        ignored_because_not_subscribed_channels: Schema.optionalKey(
                          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'processed_count',
                              'updated_count',
                              'first_processed_id',
                              'last_processed_id',
                              'found_oldest',
                              'found_newest',
                              'ignored_because_not_subscribed_channels',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            result: 'success',
                            msg: '',
                            processed_count: 11,
                            updated_count: 8,
                            first_processed_id: 35,
                            last_processed_id: 55,
                            found_oldest: false,
                            found_newest: true,
                            ignored_because_not_subscribed_channels: [12, 13, 9],
                          },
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
          anchor: (() => {
            const M0 = AnchorSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'Integer message ID to anchor updating of flags. Supports special\nstring values for when the client wants the server to compute the anchor\nto use:\n\n- `newest`: The most recent message.\n- `oldest`: The oldest message.\n- `first_unread`: The oldest unread message matching the\n  query, if any; otherwise, the most recent message.\n',
              jsonSchemaExamples: ['43'],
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          include_anchor: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                'Whether a message with the specified ID matching the narrow\nshould be included in the update range.\n',
              jsonSchemaExamples: [false],
            }),
          num_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .annotate({
              description:
                'Limit the number of messages preceding the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
              jsonSchemaExamples: [4],
            }),
          num_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .annotate({
              description:
                'Limit the number of messages following the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
              jsonSchemaExamples: [8],
            }),
          narrow: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      operator: Schema.String,
                      operand: Schema.Union([
                        Schema.String,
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
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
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
                        ),
                      ]),
                      negated: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        ).pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['operator', 'operand', 'negated'].includes(key),
                      ),
                    ),
                  ),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String).check(Schema.isBetweenLength(2, 2)),
                    ),
                  ),
                ]),
              ),
            ),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                'The narrow you want update flags within. See how to\n[construct a narrow](/api/construct-narrow).\n\nNote that, when adding the `read` flag to messages, clients should\nconsider including a narrow with the `is:unread` filter as an\noptimization. Including that filter takes advantage of the fact that\nthe server has a database index for unread messages.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
              jsonSchemaExamples: [[{ operand: 'Denmark', operator: 'channel' }]],
            }),
          op: Schema.Literals(['add', 'remove']).annotate({
            description: 'Whether to `add` the flag or `remove` it.\n',
            jsonSchemaExamples: ['add'],
          }),
          flag: Schema.String.annotate({
            description:
              'The flag that should be added/removed. See [available\nflags](/api/update-message-flags#available-flags).\n',
            jsonSchemaExamples: ['read'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/render',
    describeRoute({
      operationId: 'render-message',
      summary: 'Render a message',
      tags: ['messages'],
      description: 'Render a message to HTML.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        rendered: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The rendered HTML.\n' }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'rendered',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          { msg: '', rendered: '<p><strong>foo</strong></p>', result: 'success' },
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
          content: RequiredContentSchema,
          populate_url_embed_data: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                "Whether the server should populate\n[URL embed data](/help/image-video-and-website-previews)\nfor the links in `content`: data the server already has is\nincluded in `rendered`, and the rest is fetched\nasynchronously. If that changes the rendered content, it is\ndelivered to the requesting user via a\n[`url_embed_data` event](/api/get-events#url_embed_data), so\nthat a client displaying the rendered content can live-update\nit. See the event's documentation for when it is not sent.\n\nOnly links that would get URL embeds if `content` were sent\nas a message are populated. For example, links to websites\nare not populated for bots, or if the organization has\ndisabled website previews.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
              jsonSchemaExamples: [true],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/reactions',
    describeRoute({
      operationId: 'add-reaction',
      summary: 'Add an emoji reaction',
      tags: ['messages'],
      description: 'Add an [emoji reaction](/help/emoji-reactions) to a message.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the emoji code is invalid:\n',
                        jsonSchemaExamples: [
                          { result: 'error', msg: 'Invalid emoji code', code: 'BAD_REQUEST' },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the reaction already exists.\n\n**Changes**: New in Zulip 8.0 (feature level 193). Previously, this\nerror returned the `"BAD_REQUEST"` code.\n',
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: 'Reaction already exists.',
                            code: 'REACTION_ALREADY_EXISTS',
                          },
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
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emoji_name: Schema.String.annotate({
            description:
              "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
            jsonSchemaExamples: ['octopus'],
          }),
          emoji_code: Schema.optionalKey(EmojiCodeSchema),
          reaction_type: Schema.optionalKey(ReactionTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:message_id/reactions',
    describeRoute({
      operationId: 'remove-reaction',
      summary: 'Remove an emoji reaction',
      tags: ['messages'],
      description: 'Remove an [emoji reaction](/help/emoji-reactions) from a message.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the emoji code is invalid:\n',
                        jsonSchemaExamples: [
                          { result: 'error', msg: 'Invalid emoji code', code: 'BAD_REQUEST' },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the reaction does not exist.\n\n**Changes**: New in Zulip 8.0 (feature level 193). Previously, this\nerror returned the `"BAD_REQUEST"` code.\n',
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: "Reaction doesn't exist.",
                            code: 'REACTION_DOES_NOT_EXIST',
                          },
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
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emoji_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
              jsonSchemaExamples: ['octopus'],
            }),
          ),
          emoji_code: Schema.optionalKey(EmojiCodeSchema),
          reaction_type: Schema.optionalKey(ReactionTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:message_id/read_receipts',
    describeRoute({
      operationId: 'get-read-receipts',
      summary: "Get a message's read receipts",
      tags: ['messages'],
      description:
        "Returns a list containing the IDs for all users who have\nmarked the message as read (and whose privacy settings allow\nsharing that information).\n\nThe list of users IDs will include any bots who have marked\nthe message as read via the API (providing a way for bots to\nindicate whether they have processed a message successfully in\na way that can be easily inspected in a Zulip client). Bots\nfor which this behavior is not desired may disable the\n`send_read_receipts` setting via the API.\n\nIt will never contain the message's sender.\n\n**Changes**: New in Zulip 6.0 (feature level 137).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        user_ids: Schema.optionalKey(
                          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                            description:
                              'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'user_ids',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [{ msg: '', result: 'success', user_ids: [3, 7, 9] }],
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
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = InvalidMessageErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'A typical JSON response when attempting to access read receipts for\na message ID that either does not exist or is not accessible to the\ncurrent user:\n',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/matches_narrow',
    describeRoute({
      operationId: 'check-messages-match-narrow',
      summary: 'Check if messages match a narrow',
      tags: ['messages'],
      description:
        'Check whether a set of messages match a [narrow](/api/construct-narrow).\n\nFor many common narrows (e.g. a topic), clients can write an efficient\nclient-side check to determine whether a newly arrived message belongs\nin the view.\n\nThis endpoint is designed to allow clients to handle more complex narrows\nfor which the client does not (or in the case of full-text search, cannot)\nimplement this check.\n\nThe format of the `match_subject` and `match_content` objects is designed\nto match those returned by the [`GET /messages`](/api/get-messages#response)\nendpoint, so that a client can splice these fields into a `message` object\nreceived from [`GET /events`](/api/get-events#message) and end up with an\nextended message object identical to how a [`GET /messages`](/api/get-messages)\nrequest for the current narrow would have returned the message.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        messages: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.StructWithRest(
                              Schema.Struct({
                                match_content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
                                  }),
                                ),
                                match_subject: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['match_content', 'match_subject'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({
                                description:
                                  '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
                              }),
                          ).annotate({
                            description:
                              'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'messages',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            result: 'success',
                            msg: '',
                            messages: {
                              '31': {
                                match_content:
                                  '<p><a href="http://foo.com" target="_blank" title="http://foo.com">http://foo.com</a></p>',
                                match_subject: 'test_topic',
                              },
                            },
                          },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:message_id',
    describeRoute({
      operationId: 'get-message',
      summary: 'Fetch a single message',
      tags: ['messages'],
      description:
        "Given a message ID, return the message object.\n\nAdditionally, a `raw_content` field is included. This field is\nuseful for clients that primarily work with HTML-rendered\nmessages but might need to occasionally fetch the message's\nraw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) (e.g. for [view\nsource](/help/view-the-markdown-source-of-a-message) or\nprefilling a message edit textarea).\n\n**Changes**: Before Zulip 5.0 (feature level 120), this\nendpoint only returned the `raw_content` field.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        raw_content: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        message: Schema.optionalKey(
                          (() => {
                            const M0 = MessagesBaseSchema
                            const M1 = Schema.StructWithRest(
                              Schema.Struct({
                                avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                                client: Schema.optionalKey(Schema.Unknown),
                                content: Schema.optionalKey(Schema.Unknown),
                                content_type: Schema.optionalKey(Schema.Unknown),
                                display_recipient: Schema.optionalKey(Schema.Unknown),
                                edit_history: Schema.optionalKey(Schema.Unknown),
                                id: Schema.optionalKey(Schema.Unknown),
                                is_me_message: Schema.optionalKey(Schema.Unknown),
                                last_edit_timestamp: Schema.optionalKey(Schema.Unknown),
                                last_moved_timestamp: Schema.optionalKey(Schema.Unknown),
                                reactions: Schema.optionalKey(Schema.Unknown),
                                recipient_id: Schema.optionalKey(Schema.Unknown),
                                sender_email: Schema.optionalKey(Schema.Unknown),
                                sender_full_name: Schema.optionalKey(Schema.Unknown),
                                sender_id: Schema.optionalKey(Schema.Unknown),
                                sender_realm_str: Schema.optionalKey(Schema.Unknown),
                                stream_id: Schema.optionalKey(Schema.Unknown),
                                subject: Schema.optionalKey(Schema.Unknown),
                                submessages: Schema.optionalKey(Schema.Unknown),
                                timestamp: Schema.optionalKey(Schema.Unknown),
                                topic_links: Schema.optionalKey(Schema.Unknown),
                                type: Schema.optionalKey(Schema.Unknown),
                                flags: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'avatar_url',
                                    'client',
                                    'content',
                                    'content_type',
                                    'display_recipient',
                                    'edit_history',
                                    'id',
                                    'is_me_message',
                                    'last_edit_timestamp',
                                    'last_moved_timestamp',
                                    'reactions',
                                    'recipient_id',
                                    'sender_email',
                                    'sender_full_name',
                                    'sender_id',
                                    'sender_realm_str',
                                    'stream_id',
                                    'subject',
                                    'submessages',
                                    'timestamp',
                                    'topic_links',
                                    'type',
                                    'flags',
                                  ].includes(key),
                                ),
                              ),
                            )
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })().annotate({
                            description:
                              'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'raw_content',
                              'message',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            raw_content: "**Don't** forget your towel!",
                            result: 'success',
                            msg: '',
                            message: {
                              subject: '',
                              sender_realm_str: 'zulip',
                              type: 'private',
                              content:
                                '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
                              flags: ['read'],
                              id: 16,
                              display_recipient: [
                                {
                                  id: 4,
                                  is_mirror_dummy: false,
                                  email: 'hamlet@zulip.com',
                                  full_name: 'King Hamlet',
                                },
                                {
                                  id: 5,
                                  is_mirror_dummy: false,
                                  email: 'iago@zulip.com',
                                  full_name: 'Iago',
                                },
                                {
                                  id: 8,
                                  is_mirror_dummy: false,
                                  email: 'prospero@zulip.com',
                                  full_name: 'Prospero from The Tempest',
                                },
                              ],
                              content_type: 'text/html',
                              is_me_message: false,
                              timestamp: 1527921326,
                              sender_id: 4,
                              sender_full_name: 'King Hamlet',
                              recipient_id: 27,
                              topic_links: [],
                              client: 'ZulipDataImport',
                              avatar_url:
                                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
                              submessages: [],
                              sender_email: 'hamlet@zulip.com',
                              reactions: [],
                            },
                          },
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
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = InvalidMessageErrorSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'An example JSON response for when the specified message does not exist or it\nis not visible to the user making the query (e.g. it was a direct message\nbetween two other users):\n',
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apply_markdown: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          allow_empty_topic_name: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:message_id',
    describeRoute({
      operationId: 'delete-message',
      summary: 'Delete a message',
      tags: ['messages'],
      description:
        'Permanently delete a message.\n\nThis API corresponds to the [delete a message completely][delete-completely]\nfeature documented in the Zulip help center.\n\nA user must be able to access the content of a message in order to delete it.\nSee [channel permissions](/help/channel-permissions) for more information\nabout content access for channel messages. For direct messages, the user\nmust have received or sent the direct message to have content access.\n\nSee [restricting message deletion](/help/restrict-message-editing-and-deletion)\nfor documentation on when users are allowed to delete messages.\n\nThe relevant realm settings in the API that are related to the above linked\ndocumentation on when users are allowed to delete messages are:\n\n- `realm_can_delete_any_message_group`\n- `realm_can_delete_own_message_group`\n- `realm_can_set_delete_message_policy_group`\n- `realm_message_content_delete_limit_seconds`\n\nThe relevant per-channel permission settings in the API that are related to the\nabove linked documentation on when users are allowed to delete messages in a\nspecific channel are:\n\n- `can_delete_any_message_group`\n- `can_delete_own_message_group`\n\nMore details about these realm and channel settings can be found in the\n[`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 10.0 (feature level 281), only organization\nadministrators had permission to permanently delete a message.\n\n[delete-completely]: /help/delete-a-message#delete-a-message-completely\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = InvalidMessageErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON response for when the specified message does not exist:\n',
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON response for when the user making the query does not\nhave permission to delete the message:\n',
                        jsonSchemaExamples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: "You don't have permission to delete this message",
                            result: 'error',
                          },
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
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messages/:message_id',
    describeRoute({
      operationId: 'update-message',
      summary: 'Edit a message',
      tags: ['messages'],
      description:
        'Update the content, topic, or channel of the message with the specified\nID.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`.\n\nSee [configuring message editing][config-message-editing] for detailed\ndocumentation on when users are allowed to edit message content, and\n[restricting moving messages][restrict-move-messages] for detailed\ndocumentation on when users are allowed to change a message\'s topic\nand/or channel.\n\nThe relevant realm settings in the API that are related to the above\nlinked documentation on when users are allowed to update messages are:\n\n- `allow_message_editing`\n- `can_resolve_topics_group`\n- `can_move_messages_between_channels_group`\n- `can_move_messages_between_topics_group`\n- `message_content_edit_limit_seconds`\n- `move_messages_within_stream_limit_seconds`\n- `move_messages_between_streams_limit_seconds`\n\nMore details about these realm settings can be found in the\n[`POST /register`](/api/register-queue) response or in the documentation\nof the [`realm op: update_dict`](/api/get-events#realm-update_dict)\nevent in [`GET /events`](/api/get-events).\n\n**Changes**: Prior to Zulip 10.0 (feature level 367), the permission for\nresolving a topic was managed by `can_move_messages_between_topics_group`.\nAs of this feature level, users belonging to the `can_resolve_topics_group`\nwill have the permission to [resolve topics](/help/resolve-a-topic) in the organization.\n\nIn Zulip 10.0 (feature level 316), `edit_topic_policy`\nwas removed and replaced by `can_move_messages_between_topics_group`\nrealm setting.\n\n**Changes**: In Zulip 10.0 (feature level 310), `move_messages_between_streams_policy`\nwas removed and replaced by `can_move_messages_between_channels_group`\nrealm setting.\n\nPrior to Zulip 7.0 (feature level 172), anyone could add a\ntopic to channel messages without a topic, regardless of the organization\'s\n[topic editing permissions](/help/restrict-moving-messages). As of this\nfeature level, messages without topics have the same restrictions for\ntopic edits as messages with topics.\n\nBefore Zulip 7.0 (feature level 172), by using the `change_all` value for\nthe `propagate_mode` parameter, users could move messages after the\norganization\'s configured time limits for changing a message\'s topic or\nchannel had passed. As of this feature level, the server will [return an\nerror](/api/update-message#response) with `"code":\n"MOVE_MESSAGES_TIME_LIMIT_EXCEEDED"` if users, other than organization\nadministrators or moderators, try to move messages after these time\nlimits have passed.\n\nBefore Zulip 7.0 (feature level 162), users who were not administrators or\nmoderators could only edit topics if the target message was sent within the\nlast 3 days. As of this feature level, that time limit is now controlled by\nthe realm setting `move_messages_within_stream_limit_seconds`. Also at this\nfeature level, a similar time limit for moving messages between channels was\nadded, controlled by the realm setting\n`move_messages_between_streams_limit_seconds`. Previously, all users who\nhad permission to move messages between channels did not have any time limit\nrestrictions when doing so.\n\nBefore Zulip 7.0 (feature level 159), editing channels and topics of messages\nwas forbidden if the realm setting for `allow_message_editing` was `false`,\nregardless of an organization\'s configuration for the realm settings\n`edit_topic_policy` or `move_messages_between_streams_policy`.\n\nBefore Zulip 7.0 (feature level 159), message senders were allowed to edit\nthe topic of their messages indefinitely.\n\nIn Zulip 5.0 (feature level 75), the `edit_topic_policy` realm setting\nwas added, replacing the `allow_community_topic_editing` boolean.\n\nIn Zulip 4.0 (feature level 56), the `move_messages_between_streams_policy`\nrealm setting was added.\n\n[config-message-editing]: /help/restrict-message-editing-and-deletion\n[restrict-move-messages]: /help/restrict-moving-messages\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        detached_uploads: Schema.optionalKey(
                          Schema.Array(AttachmentSchema).annotate({
                            description:
                              'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'detached_uploads',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            result: 'success',
                            msg: '',
                            detached_uploads: [
                              {
                                id: 3,
                                name: '1253601-1.jpg',
                                path_id: '2/5d/BD5NRptFxPDKY3RUKwhhup8r/1253601-1.jpg',
                                size: 1339060,
                                create_time: 1687984706,
                                message_ids: [],
                              },
                            ],
                          },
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
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Struct({
                        msg: Schema.optionalKey(
                          Schema.Literals([
                            'Your organization has turned off message editing',
                            "You don't have permission to edit this message",
                            'The time limit for editing this message has past',
                            'Nothing to change',
                            "Topic can't be empty",
                          ]),
                        ),
                      }).annotate({
                        description:
                          "A typical JSON response for when one doesn't have the permission to\nedit a particular message:\n",
                        jsonSchemaExamples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: "You don't have permission to edit this message",
                            result: 'error',
                          },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'A special failed JSON response (`"code": "MOVE_MESSAGES_TIME_LIMIT_EXCEEDED"`)\nfor when the user asked to move all messages in a topic\n(`"propagate_mode": "change_all"`) and the user can move at least one message\nbut does not have permission to move the entire topic.\n\nThis happens when the topic contains some messages that are older than an\napplicable time limit for the requested topic move (see\n`move_messages_within_stream_limit_seconds` and/or\n`move_messages_between_streams_limit_seconds` in the\n[`POST /register`](/api/register-queue) response).\n\nThe error response contains data on which portion of this topic the user has\npermission to move. `first_message_id_allowed_to_move` is the oldest message\nID in this topic that the user has permission to move.\nThere are `total_messages_in_topic` in the topic, but the user only has\npermission to move the (most recent) `total_messages_allowed_to_move`\nmessages.\n\nClients should support this error code with\n`"first_message_id_allowed_to_move": null` for forward compatibility\nwith future server versions that may use this error code with other\npropagation modes where the user does not have permission to move any\nmessages, or where the server did not calculate the total message counts\nnoted above.\n\nClients can either only present the error to the user or, if\n`first_message_id_allowed_to_move` is not `null`, prompt the user to adjust\ntheir query with the above information.\n\nIf clients choose to present a prompt for this error code, they should\nrecommend the option of cancelling and (manually) asking a moderator to\nmove the entire topic, since that\'s often a better experience than\npartially moving a topic. This API supports a client that wishes to allow\nthe user to repeat the request with a `change_later` propagation mode and\na target message ID of `first_message_id_allowed_to_move`, if the user\ndesires to move only the portion of the topic that they can.\n\nNote that in a [private channel with protected history][private-channels],\nthe Zulip security model requires that the above calculations only include\nmessages the acting user has access to. So in the rare case of a user\nattempting to move a topic that started before the user joined a private\nchannel with protected history, this API endpoint might move only the portion\nof a topic that they have access to, without this error or any confirmation\ndialog.\n\n**Changes**: Before Zulip 13.0 (feature level 505), this error\nresponse was only returned when the request\'s target message was\nitself within the time limit. As of this feature level, it is also\nreturned when the target message is past the limit but at least one\nmessage in the topic is within it.\n\nNew in Zulip 7.0 (feature level 172).\n\n[private-channels]: /help/channel-permissions#private-channels\n',
                        jsonSchemaExamples: [
                          {
                            code: 'MOVE_MESSAGES_TIME_LIMIT_EXCEEDED',
                            first_message_id_allowed_to_move: 123,
                            msg: 'You only have permission to move the 2/5 most recent messages in this topic.',
                            result: 'error',
                            total_messages_allowed_to_move: 2,
                            total_messages_in_topic: 5,
                          },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'An example JSON error response for when the message was rejected because\nthe message contains a stream wildcard mention, but the user doesn\'t have\npermission to use such a mention in this channel as the user is not present\nin `can_mention_many_users_group` and the channel contains a large number\nof subscribers.\n\n**Changes**: New in Zulip 8.0 (feature level 229). Previously, this\nerror returned the `"BAD_REQUEST"` code.\n',
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: 'You do not have permission to use channel wildcard mentions in this channel.',
                            code: 'STREAM_WILDCARD_MENTION_NOT_ALLOWED',
                          },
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
                    (() => {
                      const M0 = CodedErrorSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          "An example JSON error response for when the message was rejected because\nthe message contains a topic wildcard mention, but the user doesn't have\npermission to use such a mention in this topic as the user is not present\nin `can_mention_many_users_group` and the topic contains a large number\nof participants.\n\n**Changes**: New in Zulip 8.0 (feature level 229). Previously,\n`wildcard_mention_policy` was not enforced for topic mentions.\n",
                        jsonSchemaExamples: [
                          {
                            result: 'error',
                            msg: 'You do not have permission to use topic wildcard mentions in this topic.',
                            code: 'TOPIC_WILDCARD_MENTION_NOT_ALLOWED',
                          },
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
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The topic to move the message(s) to, to request changing the topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length\n\nShould only be sent when changing the topic, and will throw an error\nif the target message is not a channel message.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`. The empty string topic cannot be marked as resolved.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded this as `subject`,\nwhich is currently a deprecated alias.\n',
              jsonSchemaExamples: ['Castle'],
            }),
          ),
          propagate_mode: Schema.Literals(['change_one', 'change_later', 'change_all'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('change_one')))
            .annotate({
              description:
                'Which message(s) should be edited:\n\n- `"change_later"`: The target message and all following messages.\n- `"change_one"`: Only the target message.\n- `"change_all"`: All messages in this topic.\n\nOnly the default value of `"change_one"` is valid when editing\nonly the content of a message.\n\nThis parameter determines both which messages get moved and also whether\nclients that are currently narrowed to the topic containing the message\nshould navigate or adjust their compose box recipient to point to the\npost-edit channel/topic.\n',
              jsonSchemaExamples: ['change_all'],
            }),
          send_notification_to_old_thread: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Whether to send an automated message to the old topic to\nnotify users where the messages were moved to.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nhad a default of `true` and was ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
              jsonSchemaExamples: [true],
            }),
          send_notification_to_new_thread: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                'Whether to send an automated message to the new topic to\nnotify users where the messages came from.\n\nIf the move is just [resolving/unresolving a topic](/help/resolve-a-topic),\nthis parameter will not trigger an additional notification.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nwas ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
              jsonSchemaExamples: [true],
            }),
          content: Schema.optionalKey(OptionalContentSchema),
          prev_content_sha256: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An optional SHA-256 hash of the previous raw content of the message\nthat the client has at the time of the request.\n\nIf provided, the server will return an error if it does not match the\nSHA-256 hash of the message's content stored in the database.\n\nClients can use this feature to prevent races where multiple clients\nsave conflicting edits to a message.\n\n**Changes**: New in Zulip 11.0 (feature level 379).\n",
              jsonSchemaExamples: [
                '6ae8a75555209fd6c44157c0aed8016e763ff435a19cf186f76863140143ff72',
              ],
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
                  "The channel ID to move the message(s) to, to request moving\nmessages to another channel.\n\nShould only be sent when changing the channel. Will throw an error\nif the target message is not a channel message.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n\n**Changes**: Prior to Zulip 13.0 (feature level 509), passing the channel\nID that the target message is currently in was processed as a successful\nchannel move, even if the target message was not moved (i.e., neither its\nchannel nor topic were changed).\n\nNew in Zulip 3.0 (feature level 1).\n",
                jsonSchemaExamples: [43],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/report',
    describeRoute({
      operationId: 'report-message',
      summary: 'Report a message',
      tags: ['messages'],
      description:
        'Sends a notification to the organization\'s [moderation request\nchannel](/help/enable-moderation-requests), if it is configured, that\nreports the targeted message for [review and moderation](/help/report-a-message).\n\nClients should check the `moderation_request_channel` realm setting to\ndecide whether to show the option to report messages in the UI.\n\nIf the `report_type` parameter value is `"other"`, the `description`\nparameter is required. Clients should also enforce and communicate this\nbehavior in the UI.\n\n**Changes**: Before Zulip 13.0 (feature level 511), this endpoint\ndid not return an error if the message report failed to be sent to the\nmoderation request channel.\n\nNew in Zulip 11.0 (feature level 382). This API builds on the\n`moderation_request_channel` realm setting, which was added in\nfeature level 331.\n',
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
                        "An example JSON error response for when the organization's moderation\nrequest channel is not configured:\n",
                      jsonSchemaExamples: [
                        {
                          result: 'error',
                          msg: 'Moderation request channel must be specified to enable message reporting.',
                          code: 'BAD_REQUEST',
                        },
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.String.annotate({
            description:
              'The reason that best describes why the current user is reporting the\ntarget message for moderation.\n\nMust be one of the `key` values in the `server_report_message_types`\nfield in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 12.0 (feature level 435), the allowed\nvalues for this parameter were limited to: `"harassment"`,\n`"inappropriate"`, `"norms"`, `"other"`, `"spam"`.\n',
            jsonSchemaExamples: ['harassment'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short description with additional context about why the current user\nis reporting the target message for moderation.\n\nClients should limit this string to 1000 Unicode code points.\n\nIf the `report_type` parameter is `"other"`, this parameter is required,\nand its value cannot be an empty string.\n',
              jsonSchemaExamples: [
                'This message insults and mocks Frodo, which is against the code of conduct.',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/typing',
    describeRoute({
      operationId: 'set-typing-status-for-message-edit',
      summary: 'Set "typing" status for message editing',
      tags: ['users'],
      description:
        'Notify other users whether the current user is editing a message.\n\nTyping notifications for editing messages follow the same protocol as\n[set-typing-status](/api/set-typing-status), see that endpoint for\ndetails.\n\n**Changes**: Before Zulip 10.0 (feature level 361), the endpoint was\nnamed `/message_edit_typing` with `message_id` a required parameter in\nthe request body. Clients are recommended to start using sending these\ntyping notifications starting from this feature level.\n\nNew in Zulip 10.0 (feature level 351). Previously, typing notifications were\nnot available when editing messages.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          op: Schema.Literals(['start', 'stop']).annotate({
            description:
              'Whether the user has started (`"start"`) or stopped (`"stop"`) editing.\n',
            jsonSchemaExamples: ['start'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
