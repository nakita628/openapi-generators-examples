import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'bot_email?': type('string').describe('Email of the bot user.\n'),
                'bot_full_name?': type('string').describe('The full name of the bot user.\n'),
                'data?': type('string').describe(
                  'The message content, in raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format (not rendered to HTML).\n',
                ),
                'trigger?': type('string').describe(
                  'What aspect of the message triggered the outgoing webhook notification.\nPossible values include `direct_message` and `mention`.\n\n**Changes**: In Zulip 8.0 (feature level 201), renamed the trigger\n`private_message` to `direct_message`.\n',
                ),
                'token?': type('string').describe(
                  'A string of alphanumeric characters that can be used to authenticate the\nwebhook request (each bot user uses a fixed token). You can get the token used by a given outgoing webhook bot\nin the `zuliprc` file downloaded when creating the bot.\n',
                ),
                'message?': type(MessagesBaseSchema)
                  .and(
                    type({
                      'avatar_url?': 'unknown | null',
                      'client?': 'unknown',
                      'content?': 'unknown',
                      'content_type?': 'unknown',
                      'display_recipient?': 'unknown',
                      'edit_history?': 'unknown',
                      'id?': 'unknown',
                      'is_me_message?': 'unknown',
                      'last_edit_timestamp?': 'unknown',
                      'last_moved_timestamp?': 'unknown',
                      'reactions?': 'unknown',
                      'recipient_id?': 'unknown',
                      'sender_email?': 'unknown',
                      'sender_full_name?': 'unknown',
                      'sender_id?': 'unknown',
                      'sender_realm_str?': 'unknown',
                      'stream_id?': 'unknown',
                      'subject?': 'unknown',
                      'submessages?': 'unknown',
                      'timestamp?': 'unknown',
                      'topic_links?': 'unknown',
                      'type?': 'unknown',
                      'rendered_content?': type('string').describe(
                        "The content/body of the message rendered in HTML.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                      ),
                      '+': 'reject',
                    }),
                  )
                  .describe(
                    'A dictionary containing details on the message that triggered the\noutgoing webhook, in the format used by [`GET /messages`](/api/get-messages).\n',
                  ),
                '+': 'reject',
              }).describe(
                'This is an example of the JSON payload that the Zulip server will `POST`\nto your server:\n',
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
