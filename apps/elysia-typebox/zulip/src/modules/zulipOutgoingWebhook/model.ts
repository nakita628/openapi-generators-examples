import { t, type UnwrapSchema } from 'elysia'
import { MessagesBaseSchema } from '../../components/schemas'

export const ZulipOutgoingWebhookModel = {
  zulipOutgoingWebhooksResponse200: t.Object(
    {
      bot_email: t.Optional(t.String({ description: 'Email of the bot user.\n' })),
      bot_full_name: t.Optional(t.String({ description: 'The full name of the bot user.\n' })),
      data: t.Optional(
        t.String({
          description:
            'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
        }),
      ),
      trigger: t.Optional(
        t.String({
          description:
            'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
        }),
      ),
      token: t.Optional(
        t.String({
          description:
            'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
        }),
      ),
      message: t.Optional(
        t.Intersect(
          [
            MessagesBaseSchema,
            t.Object(
              {
                avatar_url: t.Optional(t.Unknown()),
                client: t.Optional(t.Unknown()),
                content: t.Optional(t.Unknown()),
                content_type: t.Optional(t.Unknown()),
                display_recipient: t.Optional(t.Unknown()),
                edit_history: t.Optional(t.Unknown()),
                id: t.Optional(t.Unknown()),
                is_me_message: t.Optional(t.Unknown()),
                last_edit_timestamp: t.Optional(t.Unknown()),
                last_moved_timestamp: t.Optional(t.Unknown()),
                reactions: t.Optional(t.Unknown()),
                recipient_id: t.Optional(t.Unknown()),
                sender_email: t.Optional(t.Unknown()),
                sender_full_name: t.Optional(t.Unknown()),
                sender_id: t.Optional(t.Unknown()),
                sender_realm_str: t.Optional(t.Unknown()),
                stream_id: t.Optional(t.Unknown()),
                subject: t.Optional(t.Unknown()),
                submessages: t.Optional(t.Unknown()),
                timestamp: t.Optional(t.Unknown()),
                topic_links: t.Optional(t.Unknown()),
                type: t.Optional(t.Unknown()),
                rendered_content: t.Optional(
                  t.String({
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
      example: {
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
          content: '@**Outgoing webhook test** Zulip is the world’s most productive group chat!',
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
      description:
        'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
    },
  ),
} as const

export type ZulipOutgoingWebhookModel = {
  [k in keyof typeof ZulipOutgoingWebhookModel]: UnwrapSchema<(typeof ZulipOutgoingWebhookModel)[k]>
}
