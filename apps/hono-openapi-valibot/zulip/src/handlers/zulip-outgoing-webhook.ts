import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.partial(
                  v.strictObject({
                    bot_email: v.pipe(v.string(), v.description('Email of the bot user.\n')),
                    bot_full_name: v.pipe(
                      v.string(),
                      v.description('The full name of the bot user.\n'),
                    ),
                    data: v.pipe(
                      v.string(),
                      v.description(
                        'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
                      ),
                    ),
                    trigger: v.pipe(
                      v.string(),
                      v.description(
                        'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
                      ),
                    ),
                    token: v.pipe(
                      v.string(),
                      v.description(
                        'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
                      ),
                    ),
                    message: v.pipe(
                      v.intersect([
                        MessagesBaseSchema,
                        v.partial(
                          v.strictObject({
                            avatar_url: v.nullable(v.any()),
                            client: v.any(),
                            content: v.any(),
                            content_type: v.any(),
                            display_recipient: v.any(),
                            edit_history: v.any(),
                            id: v.any(),
                            is_me_message: v.any(),
                            last_edit_timestamp: v.any(),
                            last_moved_timestamp: v.any(),
                            reactions: v.any(),
                            recipient_id: v.any(),
                            sender_email: v.any(),
                            sender_full_name: v.any(),
                            sender_id: v.any(),
                            sender_realm_str: v.any(),
                            stream_id: v.any(),
                            subject: v.any(),
                            submessages: v.any(),
                            timestamp: v.any(),
                            topic_links: v.any(),
                            type: v.any(),
                            rendered_content: v.pipe(
                              v.string(),
                              v.description(
                                "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description(
                        'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
                ),
                v.metadata({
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
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
