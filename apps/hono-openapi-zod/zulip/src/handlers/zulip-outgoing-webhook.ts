import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  bot_email: z
                    .string()
                    .meta({ description: 'Email of the bot user.\n' })
                    .exactOptional(),
                  bot_full_name: z
                    .string()
                    .meta({ description: 'The full name of the bot user.\n' })
                    .exactOptional(),
                  data: z
                    .string()
                    .meta({
                      description:
                        'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
                    })
                    .exactOptional(),
                  trigger: z
                    .string()
                    .meta({
                      description:
                        'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
                    })
                    .exactOptional(),
                  token: z
                    .string()
                    .meta({
                      description:
                        'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
                    })
                    .exactOptional(),
                  message: z
                    .intersection(
                      MessagesBaseSchema,
                      z.strictObject({
                        avatar_url: z.any().nullable().exactOptional(),
                        client: z.any().exactOptional(),
                        content: z.any().exactOptional(),
                        content_type: z.any().exactOptional(),
                        display_recipient: z.any().exactOptional(),
                        edit_history: z.any().exactOptional(),
                        id: z.any().exactOptional(),
                        is_me_message: z.any().exactOptional(),
                        last_edit_timestamp: z.any().exactOptional(),
                        last_moved_timestamp: z.any().exactOptional(),
                        reactions: z.any().exactOptional(),
                        recipient_id: z.any().exactOptional(),
                        sender_email: z.any().exactOptional(),
                        sender_full_name: z.any().exactOptional(),
                        sender_id: z.any().exactOptional(),
                        sender_realm_str: z.any().exactOptional(),
                        stream_id: z.any().exactOptional(),
                        subject: z.any().exactOptional(),
                        submessages: z.any().exactOptional(),
                        timestamp: z.any().exactOptional(),
                        topic_links: z.any().exactOptional(),
                        type: z.any().exactOptional(),
                        rendered_content: z
                          .string()
                          .meta({
                            description:
                              "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
                    })
                    .exactOptional(),
                })
                .meta({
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
                }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
