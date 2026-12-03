import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MessagesBaseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    bot_email: Type.Optional(
                      Type.String({ description: 'Email of the bot user.\n' }),
                    ),
                    bot_full_name: Type.Optional(
                      Type.String({ description: 'The full name of the bot user.\n' }),
                    ),
                    data: Type.Optional(
                      Type.String({
                        description:
                          'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
                      }),
                    ),
                    trigger: Type.Optional(
                      Type.String({
                        description:
                          'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
                      }),
                    ),
                    token: Type.Optional(
                      Type.String({
                        description:
                          'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
                      }),
                    ),
                    message: Type.Optional(
                      Type.Intersect(
                        [
                          MessagesBaseSchema,
                          Type.Object(
                            {
                              avatar_url: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                              client: Type.Optional(Type.Any()),
                              content: Type.Optional(Type.Any()),
                              content_type: Type.Optional(Type.Any()),
                              display_recipient: Type.Optional(Type.Any()),
                              edit_history: Type.Optional(Type.Any()),
                              id: Type.Optional(Type.Any()),
                              is_me_message: Type.Optional(Type.Any()),
                              last_edit_timestamp: Type.Optional(Type.Any()),
                              last_moved_timestamp: Type.Optional(Type.Any()),
                              reactions: Type.Optional(Type.Any()),
                              recipient_id: Type.Optional(Type.Any()),
                              sender_email: Type.Optional(Type.Any()),
                              sender_full_name: Type.Optional(Type.Any()),
                              sender_id: Type.Optional(Type.Any()),
                              sender_realm_str: Type.Optional(Type.Any()),
                              stream_id: Type.Optional(Type.Any()),
                              subject: Type.Optional(Type.Any()),
                              submessages: Type.Optional(Type.Any()),
                              timestamp: Type.Optional(Type.Any()),
                              topic_links: Type.Optional(Type.Any()),
                              type: Type.Optional(Type.Any()),
                              rendered_content: Type.Optional(
                                Type.String({
                                  description:
                                    "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ],
                        {
                          description:
                            'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
                    examples: [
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
                  },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
