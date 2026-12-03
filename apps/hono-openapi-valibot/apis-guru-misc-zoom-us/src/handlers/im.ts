import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    describeRoute({
      description:
        'Send chatbot messages from your marketplace chatbot app.<br><br>\n**Scopes:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token recieved (access_token) as a bearer token while making the POST /im/chat/messages request to send chatbot messages.<br><br>\nLearn more about how to authorize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'sendchatbot',
      responses: {
        '200': { description: '**HTTP Status Code:** `200` **OK**<br>\nMessage Sent.' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `7001`<br>\nLink does not support markdown format.<br>\nEdit message does not support markdown format.',
        },
      },
      security: [{ Client_Credentials: [] }],
      summary: 'Send chatbot messages',
      tags: ['Chatbot Messages'],
    }),
    validator(
      'json',
      v.object({
        account_id: v.pipe(v.string(), v.description('Account ID of the authorized account.')),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        to_jid: v.pipe(
          v.string(),
          v.description('Unique JID of reciever. Can be a group or user.'),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
        visible_to_user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
            ),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        account_id: v.pipe(v.string(), v.description('Account ID of the authorized account.')),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        to_jid: v.pipe(
          v.string(),
          v.description('Unique JID of reciever. Can be a group or user.'),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
        visible_to_user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/im/chat/messages/:message_id',
    describeRoute({
      description:
        'Edit a message that was [sent](https://marketplace.zoom.us/docs/api-reference/zoom-api/im-chat/sendchatbot) by your Chatbot app.<br> After sending a message using the Send Chatbot Message API, you must store the messageId returned in the response so that you can make edits to the associated message using this API.\n\n**Scope:** `imchat:bot`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Authorization Flow**: Client Credentials Flow<br><br>\nTo get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the PUT /im/chat/messages/{message_id} request to edit a chatbot message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'editChatbotMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    message_id: '201910tryyRFjM_main',
                    robot_jid: 'v1pky3tyBBB5pl8q@xmpp.zoom.us',
                    sent_time: '2019-10-17 01:40:24',
                    to_jid: 'xghfd@shj.zoom.us',
                    user_jid: 'jnrgfjp6w@xmpp.zoom.us',
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    message_id: v.pipe(
                      v.string(),
                      v.description('Unique Identifier of the updated message,'),
                    ),
                    robot_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
                      ),
                    ),
                    sent_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time at which the message was sent.'),
                    ),
                    to_jid: v.pipe(
                      v.string(),
                      v.description('The JID of the Channel or User to whom the message was sent.'),
                    ),
                    user_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    message_id: v.pipe(
                      v.string(),
                      v.description('Unique Identifier of the updated message,'),
                    ),
                    robot_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
                      ),
                    ),
                    sent_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time at which the message was sent.'),
                    ),
                    to_jid: v.pipe(
                      v.string(),
                      v.description('The JID of the Channel or User to whom the message was sent.'),
                    ),
                    user_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nMessage updated.',
        },
      },
      security: [{ Client_Credentials: [] }],
      summary: 'Edit a chatbot message',
      tags: ['Chatbot Messages'],
    }),
    validator('param', v.object({ message_id: v.string() })),
    validator(
      'json',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        content: v.pipe(
          v.object({}),
          v.description(
            'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          ),
        ),
        is_markdown_support: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
            ),
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'Robot JID created when enabling chatbot features on your marketplace app.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/chat/messages/:message_id',
    describeRoute({
      description:
        'Delete a message that was sent by your chatbot app.<br><br> **Scopes:** `imchat:bot`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Authorization Flow**: Client Credentials Flow<br><br>To get authorized, make a POST request to `/oauth/token` endpoint with grant type as `client_credentials`. <br>Use `https://api.zoom.us/oauth/token?grant_type=client_credentials` as the endpoint for the request. \nYou will need to send your ClientID and Secret as a Basic base64 encoded AUthorization header. Ex. `Basic base64Encode({client_id}:{client_sceret})`<br><br> Next, use the token received (access_token) as a bearer token while making the DELETE /im/chat/messages/{message_id} request to delete a message.<br><br>\nLearn more about how to authotize chatbots in the [Chatbot Authorization](https://marketplace.zoom.us/docs/guides/chatbots/authorization) guide.',
      operationId: 'deleteAChatbotMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    message_id: '20191017014024747_XYYRFjM_main',
                    robot_jid: 'v1pky3qsaoqqwdfdsaf5pl8q@xmppdev.zoom.us',
                    sent_time: '2019-10-17 01:40:24',
                    to_jid: 'xxx@conference.xmppdev.zoom.us',
                    user_jid: 'jnr_3e_eq4cveeafp3qp6w@xmppdev.zoom.us',
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    message_id: v.pipe(
                      v.string(),
                      v.description('Unique identifier of the message that was deleted.'),
                    ),
                    robot_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
                      ),
                    ),
                    sent_time: v.pipe(
                      v.string(),
                      v.description('The date and time at which the message was deleted.'),
                    ),
                    to_jid: v.pipe(
                      v.string(),
                      v.description('The JID of the Channel or User to whom the message was sent.'),
                    ),
                    user_jid: v.pipe(
                      v.string(),
                      v.description(
                        ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    message_id: v.pipe(
                      v.string(),
                      v.description('Unique identifier of the message that was deleted.'),
                    ),
                    robot_jid: v.pipe(
                      v.string(),
                      v.description(
                        'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
                      ),
                    ),
                    sent_time: v.pipe(
                      v.string(),
                      v.description('The date and time at which the message was deleted.'),
                    ),
                    to_jid: v.pipe(
                      v.string(),
                      v.description('The JID of the Channel or User to whom the message was sent.'),
                    ),
                    user_jid: v.pipe(
                      v.string(),
                      v.description(
                        ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nMessage deleted.',
        },
      },
      security: [{ Client_Credentials: [] }],
      summary: 'Delete a chatbot message',
      tags: ['Chatbot Messages'],
    }),
    validator('param', v.object({ message_id: v.string() })),
    validator(
      'json',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.description(
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          ),
        ),
        robot_jid: v.pipe(
          v.string(),
          v.description(
            'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          ),
        ),
        user_jid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions',
    describeRoute({
      deprecated: true,
      description:
        'Retrieve IM Chat sessions for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br>\n \n**Scopes:** `imchat:read, imchat:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n \n Please see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).',
      operationId: 'imChatSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-31',
                    next_page_token: 'vsdfjesfdhs',
                    page_size: 30,
                    sessions: [
                      {
                        last_message_sent_time: '2016-12-16T05:04:08.470Z',
                        name: 'API overview meeting',
                        session_id: 'dkhfgjd',
                        type: 'Group',
                      },
                    ],
                    to: '2019-09-12',
                  },
                },
              },
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      from: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('Start date.'),
                      ),
                      to: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('End date.'),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.object({
                      next_page_token: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          ),
                        ),
                      ),
                      page_size: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                        v.description('The amount of records returns within a single API call. '),
                      ),
                    }),
                    v.description('Pagination object.'),
                  ),
                  v.partial(
                    v.object({
                      sessions: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              last_message_sent_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Last message sent time.'),
                              ),
                              name: v.pipe(v.string(), v.description('Meeting topic.')),
                              session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
                              type: v.pipe(
                                v.picklist(['Group', '1:1']),
                                v.description('IM chat session type.'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of session objects.'),
                      ),
                    }),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      from: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('Start date.'),
                      ),
                      to: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('End date.'),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.object({
                      next_page_token: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          ),
                        ),
                      ),
                      page_size: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                        v.description('The amount of records returns within a single API call. '),
                      ),
                    }),
                    v.description('Pagination object.'),
                  ),
                  v.partial(
                    v.object({
                      sessions: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              last_message_sent_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Last message sent time.'),
                              ),
                              name: v.pipe(v.string(), v.description('Meeting topic.')),
                              session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
                              type: v.pipe(
                                v.picklist(['Group', '1:1']),
                                v.description('IM chat session type.'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of session objects.'),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nArchived IM chat sessions returned.',
        },
        '300': {
          description:
            '**Error Code:** `300` <br>\nThe next page token is invalid or expired. <br>\nReport requested exceeds 6 month limit.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get IM chat sessions',
      tags: ['IM Chat'],
    }),
    validator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions/:sessionId',
    describeRoute({
      deprecated: true,
      description:
        'Retrieve IM chat messages for a specified period of time. <aside>Note: This API only supports oauth2.</aside><br><br>\n\n**Scopes:** `imchat:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n \nPlease see our [announcements page related to this deprecation](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice).\n \n\n',
      operationId: 'imChatMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: 'string [date]',
                    messages: [
                      {
                        action: 'string',
                        action_time: 'string [date-time]',
                        date_time: 'string [date-time]',
                        message: 'string',
                        sender: 'string',
                      },
                    ],
                    next_page_token: 'string',
                    page_size: 'integer',
                    session_id: 'string',
                    to: 'string [date]',
                  },
                },
              },
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      from: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('Start date.'),
                      ),
                      session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
                      to: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('End date.'),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.object({
                      next_page_token: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          ),
                        ),
                      ),
                      page_size: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                        v.description('The amount of records returns within a single API call. '),
                      ),
                    }),
                    v.description('Pagination object.'),
                  ),
                  v.partial(
                    v.object({
                      messages: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              action: v.pipe(v.string(), v.description('IM chat message action.')),
                              action_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Action time.'),
                              ),
                              date_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('IM chat message sent time.'),
                              ),
                              message: v.pipe(
                                v.string(),
                                v.description('IM chat message content.'),
                              ),
                              sender: v.pipe(v.string(), v.description('IM chat message sender.')),
                            }),
                          ),
                        ),
                        v.description('Array of session objects.'),
                      ),
                    }),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      from: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('Start date.'),
                      ),
                      session_id: v.pipe(v.string(), v.description('IM chat session ID.')),
                      to: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('End date.'),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.object({
                      next_page_token: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          ),
                        ),
                      ),
                      page_size: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                        v.description('The amount of records returns within a single API call. '),
                      ),
                    }),
                    v.description('Pagination object.'),
                  ),
                  v.partial(
                    v.object({
                      messages: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              action: v.pipe(v.string(), v.description('IM chat message action.')),
                              action_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Action time.'),
                              ),
                              date_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('IM chat message sent time.'),
                              ),
                              message: v.pipe(
                                v.string(),
                                v.description('IM chat message content.'),
                              ),
                              sender: v.pipe(v.string(), v.description('IM chat message sender.')),
                            }),
                          ),
                        ),
                        v.description('Array of session objects.'),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nArchived IM chat messages returned.',
        },
        '300': {
          description:
            '**Error Code:**`300` <br>\nThe next page token is either invalid or has expired.<br>\nReport requested exceeds 6 month limit.',
        },
      },
      summary: 'Get IM chat messages',
      tags: ['IM Chat'],
    }),
    validator('param', v.object({ sessionId: v.string() })),
    validator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups',
    describeRoute({
      description:
        'List [IM directory groups](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scopes**: `imgroup:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    groups: [
                      {
                        id: 'sjvfkjfew34535',
                        name: 'MyAdminDirectoryGroup',
                        search_by_account: 'false',
                        search_by_domain: 'true',
                        search_by_ma_account: 'false',
                        total_members: '10',
                        type: 'shared',
                      },
                    ],
                    page_count: '1',
                    page_number: '1',
                    page_size: '1',
                    total_records: '1',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.partial(
                      v.object({
                        total_records: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total number of records returned.'),
                        ),
                      }),
                    ),
                    v.partial(
                      v.object({
                        groups: v.pipe(
                          v.array(
                            v.intersect([
                              v.partial(
                                v.object({ id: v.pipe(v.string(), v.description('IM group ID.')) }),
                              ),
                              v.pipe(
                                v.intersect([
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        name: v.pipe(v.string(), v.description('Group name.')),
                                        total_members: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Total number of members in this group.'),
                                        ),
                                      }),
                                    ),
                                    v.description('Group object.'),
                                  ),
                                  v.object({
                                    search_by_account: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others under same account.',
                                        ),
                                      ),
                                    ),
                                    search_by_domain: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others in the same email domain.',
                                        ),
                                      ),
                                    ),
                                    search_by_ma_account: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others under same master account - including all sub accounts.',
                                        ),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.optional(
                                        v.picklist(['normal', 'shared', 'restricted']),
                                        'normal',
                                      ),
                                      v.description(
                                        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                                      ),
                                    ),
                                  }),
                                ]),
                                v.description('IM group object.'),
                              ),
                            ]),
                          ),
                          v.description('List of group objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of IM Groups.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.partial(
                      v.object({
                        total_records: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total number of records returned.'),
                        ),
                      }),
                    ),
                    v.partial(
                      v.object({
                        groups: v.pipe(
                          v.array(
                            v.intersect([
                              v.partial(
                                v.object({ id: v.pipe(v.string(), v.description('IM group ID.')) }),
                              ),
                              v.pipe(
                                v.intersect([
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        name: v.pipe(v.string(), v.description('Group name.')),
                                        total_members: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Total number of members in this group.'),
                                        ),
                                      }),
                                    ),
                                    v.description('Group object.'),
                                  ),
                                  v.object({
                                    search_by_account: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others under same account.',
                                        ),
                                      ),
                                    ),
                                    search_by_domain: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others in the same email domain.',
                                        ),
                                      ),
                                    ),
                                    search_by_ma_account: v.optional(
                                      v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Members can search for others under same master account - including all sub accounts.',
                                        ),
                                      ),
                                    ),
                                    type: v.pipe(
                                      v.optional(
                                        v.picklist(['normal', 'shared', 'restricted']),
                                        'normal',
                                      ),
                                      v.description(
                                        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                                      ),
                                    ),
                                  }),
                                ]),
                                v.description('IM group object.'),
                              ),
                            ]),
                          ),
                          v.description('List of group objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of IM Groups.'),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` <br>\nList of groups returned.\n**Error Code:** `200` <br>\nList of IM groups returned.<br>\nOnly available for paid account:{accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `4130` <br>\nGroup does not exist:{groupId}.',
        },
      },
      summary: 'List IM directory groups',
      tags: ['IM Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/groups',
    describeRoute({
      description:
        'Create an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupCreate',
      responses: {
        '200': {
          description: '**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
        },
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: {} } },
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    search_by_account: v.pipe(
                      v.boolean(),
                      v.description('Members can search for others under same account.'),
                    ),
                    search_by_domain: v.pipe(
                      v.boolean(),
                      v.description('Members can search for others in the same email domain.'),
                    ),
                    search_by_ma_account: v.pipe(
                      v.boolean(),
                      v.description(
                        'Members can search for others under same master account, including all sub accounts.',
                      ),
                    ),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Group member count.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    search_by_account: v.pipe(
                      v.boolean(),
                      v.description('Members can search for others under same account.'),
                    ),
                    search_by_domain: v.pipe(
                      v.boolean(),
                      v.description('Members can search for others in the same email domain.'),
                    ),
                    search_by_ma_account: v.pipe(
                      v.boolean(),
                      v.description(
                        'Members can search for others under same master account, including all sub accounts.',
                      ),
                    ),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Group member count.'),
                    ),
                  }),
                ),
              ),
            },
            new: {
              examples: {
                response: {
                  value: {
                    id: 'string',
                    name: 'string',
                    search_by_account: 'boolean',
                    search_by_domain: 'boolean',
                    search_by_ma_account: 'boolean',
                    total_members: 'integer',
                  },
                },
              },
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nIM Group created.',
          headers: {
            'Content-Location': {
              description: 'Location of created IM Group',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `4130` <br>\nGroup does not exist:{groupId}.',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409` <br>\n**Error Code:** `4132` <br>\nGroup name {groupName} is already in use.',
        },
      },
      summary: 'Create an IM directory group',
      tags: ['IM Groups'],
    }),
    validator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
        ),
        search_by_account: v.optional(
          v.pipe(v.boolean(), v.description('Members can search for others under same account.')),
        ),
        search_by_domain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
        ),
        search_by_ma_account: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
          v.description(
            'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
        ),
        search_by_account: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Members can search for others under same account.'),
          ),
        ),
        search_by_domain: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Members can search for others in the same email domain.'),
          ),
        ),
        search_by_ma_account: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
          v.description(
            'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId',
    describeRoute({
      description:
        'Retrieve an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'imGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'string',
                    name: 'string',
                    search_by_account: 'boolean',
                    search_by_domain: 'boolean',
                    search_by_ma_account: 'boolean',
                    total_members: 'integer',
                    type: 'string',
                  },
                },
              },
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Group ID.')) })),
                  v.pipe(
                    v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Group name.')),
                            total_members: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Total number of members in this group.'),
                            ),
                          }),
                        ),
                        v.description('Group object.'),
                      ),
                      v.object({
                        search_by_account: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Members can search for others under same account.'),
                          ),
                        ),
                        search_by_domain: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Members can search for others in the same email domain.',
                            ),
                          ),
                        ),
                        search_by_ma_account: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Members can search for others under same master account - including all sub accounts.',
                            ),
                          ),
                        ),
                        type: v.pipe(
                          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
                          v.description(
                            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                          ),
                        ),
                      }),
                    ]),
                    v.description('IM group object.'),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Group ID.')) })),
                  v.pipe(
                    v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Group name.')),
                            total_members: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Total number of members in this group.'),
                            ),
                          }),
                        ),
                        v.description('Group object.'),
                      ),
                      v.object({
                        search_by_account: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Members can search for others under same account.'),
                          ),
                        ),
                        search_by_domain: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Members can search for others in the same email domain.',
                            ),
                          ),
                        ),
                        search_by_ma_account: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Members can search for others under same master account - including all sub accounts.',
                            ),
                          ),
                        ),
                        type: v.pipe(
                          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
                          v.description(
                            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                          ),
                        ),
                      }),
                    ]),
                    v.description('IM group object.'),
                  ),
                ]),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` <br>\nIM group object returned.<br>\n**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
        },
        '300': { description: '**Error Code:** `300` <br>\nMissing field: name.' },
        '404': {
          description:
            '**HTTP Status Code:** <br>\nIM Group not found.<br>\n**Error Code:** `4130` <br>\nGroup does not exist:{groupId}.',
        },
      },
      summary: 'Retrieve an IM directory group',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId',
    describeRoute({
      description:
        'Delete an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br>\nIM group deleted.\n\n' },
        '300': { description: '**Error Code:** `300` <br>\nMissing field: name.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nIM Group not found.\n**Error Code:** `4130` <br>\nGroup does not exist:{groupId}.',
        },
      },
      summary: 'Delete an IM directory group',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/im/groups/:groupId',
    describeRoute({
      description:
        'Update an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under your account.<br><br>\n**Scopes**: `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br>\nIM group updated.' },
        '300': { description: '**Error Code:** `300` <br>\nMissing field: name' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nIM Group not found.\n**Error Code:** `4130`<br>\nGroup does not exist:{groupId}.',
        },
      },
      summary: 'Update an IM directory group',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
          search_by_account: v.pipe(
            v.boolean(),
            v.description('Members can search for others under same account.'),
          ),
          search_by_domain: v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
          search_by_ma_account: v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
          type: v.pipe(
            v.picklist(['normal', 'shared', 'restricted']),
            v.description(
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Group name: must be unique to one account.'),
          ),
          search_by_account: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Members can search for others under same account.'),
          ),
          search_by_domain: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Members can search for others in the same email domain.'),
          ),
          search_by_ma_account: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Members can search for others under same master account, including all sub accounts.',
            ),
          ),
          type: v.pipe(
            v.picklist(['normal', 'shared', 'restricted']),
            v.description(
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId/members',
    describeRoute({
      description:
        'List the members of an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management).<br><br>\n**Scope:** `imgroup:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    members: [
                      {
                        email: 'fidsgkrdjksagf@someemail.dsfjksdh',
                        first_name: 'Rahul',
                        id: 'dlfjdhq3430394',
                        last_name: 'Ghimire',
                        type: '2',
                      },
                    ],
                    page_count: '1',
                    page_number: '1',
                    page_size: '1',
                    total_records: '1',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.pipe(
                      v.object({
                        next_page_token: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            ),
                          ),
                        ),
                        page_count: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of pages returned for the request made.'),
                          ),
                        ),
                        page_number: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 1),
                          v.description(
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          ),
                        ),
                        page_size: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                          v.description('The number of records returned with a single API call.'),
                        ),
                        total_records: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total number of all the records available across pages.',
                            ),
                          ),
                        ),
                      }),
                      v.description('Pagination Object.'),
                    ),
                    v.partial(
                      v.object({
                        members: v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  email: v.pipe(v.string(), v.description('User email.')),
                                  first_name: v.pipe(v.string(), v.description('User first name.')),
                                  id: v.pipe(v.string(), v.description('User ID.')),
                                  last_name: v.pipe(v.string(), v.description('User last name.')),
                                  type: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Group member object.'),
                            ),
                          ),
                          v.description('List of Group member objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of Group Members.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.pipe(
                      v.object({
                        next_page_token: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            ),
                          ),
                        ),
                        page_count: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of pages returned for the request made.'),
                          ),
                        ),
                        page_number: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 1),
                          v.description(
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          ),
                        ),
                        page_size: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                          v.description('The number of records returned with a single API call.'),
                        ),
                        total_records: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total number of all the records available across pages.',
                            ),
                          ),
                        ),
                      }),
                      v.description('Pagination Object.'),
                    ),
                    v.partial(
                      v.object({
                        members: v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  email: v.pipe(v.string(), v.description('User email.')),
                                  first_name: v.pipe(v.string(), v.description('User first name.')),
                                  id: v.pipe(v.string(), v.description('User ID.')),
                                  last_name: v.pipe(v.string(), v.description('User last name.')),
                                  type: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Group member object.'),
                            ),
                          ),
                          v.description('List of Group member objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of Group Members.'),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` <br>\nIM group member list returned.<br>\n**Error Code:** `200` <br> \nOnly available for paid account:{accountId}.',
        },
        '300': { description: '**Error Code:** `300` <br>\nMissing field: name.' },
        '404': { description: '**HTTP Status Code:** `404` <br>\nIM Group not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'List IM directory group members',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/groups/:groupId/members',
    describeRoute({
      description:
        'Add members to an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\n**Scope:** `imgroup:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'imGroupMembersCreate',
      responses: {
        '200': {
          description: '**Error Code:** `200` <br>\nOnly available for paid account:{accountId}.',
        },
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { added_at: 'string [date-time]', ids: 'string' } } },
              schema: resolver(
                v.partial(
                  v.object({
                    added_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    ids: v.string(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    added_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    ids: v.string(),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` <br>\nMember added.',
        },
        '300': { description: '**Error Code:** `300` <br>\nMissing field: name.' },
        '404': { description: '**HTTP Status Code:** `404` <br>\nIM Group not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Add IM directory group members',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description(
                      'User email. If the user ID is given then ignore the user email. ',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('User ID.')),
                }),
              ),
            ),
            v.description('List of IM group members.'),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          members: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description(
                        'User email. If the user ID is given then ignore the user email. ',
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('User ID.')),
                  }),
                ),
              ),
            ),
            v.description('List of IM group members.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId/members/:memberId',
    describeRoute({
      description:
        'Delete a member from an [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) under an account.<br><br>\nScopes: `imgroup:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'imGroupMembersDelete',
      responses: {
        '200': {
          description: '**Error Code:** `200` <br>\nOnly available for paid account, {accountId}.',
        },
        '204': { description: '**HTTP Status Code:** `204` <br>\nIM group member deleted.' },
        '300': {
          description:
            '**Error Code:** `300` <br>\nMissing field: name.<br>\nCan not delete account from default group:{groupId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nIM Group or IM Group member not found.<br>\n**Error Code:** `4130` <br>\nGroup does not exist:{groupId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete an IM directory group member',
      tags: ['IM Groups'],
    }),
    validator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/users/me/chat/messages',
    describeRoute({
      deprecated: true,
      description:
        'Send chat message to a user. <aside>Note: This API only supports OAuth 2.0.</aside><br><br>**Scope:** `imchat:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'sendimmessages',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'string' } } },
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('IM message UUID.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('IM message UUID.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nMessage Sent.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Send IM messages',
      tags: ['IM Chat'],
    }),
    validator('query', v.partial(v.object({ chat_user: v.string() }))),
    validator(
      'json',
      v.partial(v.object({ message: v.pipe(v.string(), v.description('IM message content.')) })),
    ),
    validator(
      'form',
      v.partial(v.object({ message: v.pipe(v.string(), v.description('IM message content.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/users/:userId/chat/messages',
    describeRoute({
      deprecated: true,
      description:
        'Get IM Chat messages for a specified period of time. <aside>Note: This API only supports Oauth2.</aside><br><br>\n**Scopes:** `imchat:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\nPlease see the [announcements page related to this deprecation.](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#im-api-notice)',
      operationId: 'listimmessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: 'string [date]',
                    messages: [
                      {
                        date_time: 'string [date-time]',
                        id: 'string',
                        message: 'string',
                        sender: 'string',
                        timstamp: 'Long',
                      },
                    ],
                    next_page_token: 'string',
                    page_size: 'integer',
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Query date time, format as yyyy-mm-dd.'),
                    ),
                    messages: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            date_time: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('IM message send time.'),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('IM message UUID.'),
                            ),
                            message: v.pipe(v.string(), v.description('IM message content.')),
                            sender: v.pipe(v.string(), v.description('IM message sender.')),
                            timstamp: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('IM message send timestamp.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Array of im messages.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned within a single API call.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Query date time, format as yyyy-mm-dd.'),
                    ),
                    messages: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            date_time: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('IM message send time.'),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('IM message UUID.'),
                            ),
                            message: v.pipe(v.string(), v.description('IM message content.')),
                            sender: v.pipe(v.string(), v.description('IM message sender.')),
                            timstamp: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('IM message send timestamp.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Array of im messages.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned within a single API call.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "**HTTP Status Code:** `200`<br>\nUser's IM messages returned.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get user’s IM messages',
      tags: ['IM Chat'],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.object({
        chat_user: v.optional(v.string()),
        channel: v.optional(v.string()),
        date: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
