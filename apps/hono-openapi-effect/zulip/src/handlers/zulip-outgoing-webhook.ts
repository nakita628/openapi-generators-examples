import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { MessagesBaseSchema } from '../components'

export const zulipOutgoingWebhookHandler = new Hono().post(
  '/zulip-outgoing-webhook',
  describeRoute({
    operationId: 'zulip-outgoing-webhooks',
    summary: 'Outgoing webhooks',
    tags: ['webhooks'],
    description:
      'Outgoing webhooks allow you to build or set up Zulip integrations which are\nnotified when certain types of messages are sent in Zulip.\n',
    responses: {
      '200': {
        description: 'Success\n',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    bot_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email of the bot user.\n' }),
                    ),
                    bot_full_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The full name of the bot user.\n' }),
                    ),
                    data: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
                      }),
                    ),
                    trigger: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
                      }),
                    ),
                    token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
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
                            rendered_content: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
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
                                'rendered_content',
                              ].includes(key),
                            ),
                          ),
                        )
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
                      })().annotate({
                        description:
                          'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'bot_email',
                          'bot_full_name',
                          'data',
                          'trigger',
                          'token',
                          'message',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
                    jsonSchemaExamples: [
                      {
                        data: '@**Outgoing webhook test** Zulip is the world’s most productive group chat!',
                        trigger: 'mention',
                        token: 'xvOzfurIutdRRVLzpXrIIHXJvNfaJLJ0',
                        message: {
                          subject: 'Verona2',
                          sender_email: 'iago@zulip.com',
                          timestamp: 1527876931,
                          client: 'website',
                          submessages: [],
                          recipient_id: 20,
                          topic_links: [],
                          sender_full_name: 'Iago',
                          avatar_url:
                            'https://secure.gravatar.com/avatar/1f4f1575bf002ae562fea8fc4b861b09?d=identicon&version=1',
                          rendered_content:
                            '<p><span class="user-mention" data-user-id="25">@Outgoing webhook test</span> Zulip is the world’s most productive group chat!</p>',
                          sender_id: 5,
                          stream_id: 5,
                          content:
                            '@**Outgoing webhook test** Zulip is the world’s most productive group chat!',
                          display_recipient: 'Verona',
                          type: 'stream',
                          id: 112,
                          is_me_message: false,
                          reactions: [],
                          sender_realm_str: 'zulip',
                        },
                        bot_email: 'outgoing-bot@localhost',
                        bot_full_name: 'Outgoing webhook test',
                      },
                    ],
                  }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
