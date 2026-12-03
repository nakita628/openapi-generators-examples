import { t, type UnwrapSchema } from 'elysia'

export const ImModel = {
  sendchatbotBody: t.Object({
    account_id: t.String({ description: 'Account ID of the authorized account.' }),
    content: t.Object(
      {},
      {
        description:
          'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
      },
    ),
    is_markdown_support: t.Optional(
      t.Boolean({
        description:
          '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
      }),
    ),
    robot_jid: t.String({
      description: 'Robot JID created when enabling chatbot features on your marketplace app.',
    }),
    to_jid: t.String({ description: 'Unique JID of reciever. Can be a group or user.' }),
    user_jid: t.Optional(
      t.String({
        description:
          '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      }),
    ),
    visible_to_user: t.Optional(
      t.String({
        description:
          "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
      }),
    ),
  }),
  editChatbotMessageParams: t.Object({ message_id: t.String() }),
  editChatbotMessageBody: t.Object({
    account_id: t.String({
      description:
        'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
    }),
    content: t.Object(
      {},
      {
        description:
          'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
      },
    ),
    is_markdown_support: t.Optional(
      t.Boolean({
        description:
          '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
      }),
    ),
    robot_jid: t.String({
      description: 'Robot JID created when enabling chatbot features on your marketplace app.',
    }),
    user_jid: t.Optional(
      t.String({
        description:
          '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      }),
    ),
  }),
  editChatbotMessageResponse200: t.Object({
    message_id: t.Optional(t.String({ description: 'Unique Identifier of the updated message,' })),
    robot_jid: t.Optional(
      t.String({
        description:
          'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
      }),
    ),
    sent_time: t.Optional(
      t.Date({ description: 'The date and time at which the message was sent.' }),
    ),
    to_jid: t.Optional(
      t.String({ description: 'The JID of the Channel or User to whom the message was sent.' }),
    ),
    user_jid: t.Optional(
      t.String({
        description:
          'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      }),
    ),
  }),
  deleteAChatbotMessageParams: t.Object({ message_id: t.String() }),
  deleteAChatbotMessageBody: t.Object({
    account_id: t.String({
      description:
        'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
    }),
    robot_jid: t.String({
      description:
        'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
    }),
    user_jid: t.Optional(
      t.String({
        description:
          'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      }),
    ),
  }),
  deleteAChatbotMessageResponse200: t.Object({
    message_id: t.Optional(
      t.String({ description: 'Unique identifier of the message that was deleted.' }),
    ),
    robot_jid: t.Optional(
      t.String({
        description:
          'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
      }),
    ),
    sent_time: t.Optional(
      t.String({ description: 'The date and time at which the message was deleted.' }),
    ),
    to_jid: t.Optional(
      t.String({ description: 'The JID of the Channel or User to whom the message was sent.' }),
    ),
    user_jid: t.Optional(
      t.String({
        description:
          ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
      }),
    ),
  }),
  imChatSessionsQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  imChatSessionsResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date.' })),
      to: t.Optional(t.Date({ description: 'End date.' })),
    }),
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The amount of records returns within a single API call. ',
            default: 30,
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      sessions: t.Optional(
        t.Array(
          t.Object({
            last_message_sent_time: t.Optional(t.Date({ description: 'Last message sent time.' })),
            name: t.Optional(t.String({ description: 'Meeting topic.' })),
            session_id: t.Optional(t.String({ description: 'IM chat session ID.' })),
            type: t.Optional(
              t.UnionEnum(['Group', '1:1'], {
                description: 'IM chat session type.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of session objects.' },
        ),
      ),
    }),
  ]),
  imChatMessagesParams: t.Object({ sessionId: t.String() }),
  imChatMessagesQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  imChatMessagesResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date.' })),
      session_id: t.Optional(t.String({ description: 'IM chat session ID.' })),
      to: t.Optional(t.Date({ description: 'End date.' })),
    }),
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The amount of records returns within a single API call. ',
            default: 30,
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      messages: t.Optional(
        t.Array(
          t.Object({
            action: t.Optional(t.String({ description: 'IM chat message action.' })),
            action_time: t.Optional(t.Date({ description: 'Action time.' })),
            date_time: t.Optional(t.Date({ description: 'IM chat message sent time.' })),
            message: t.Optional(t.String({ description: 'IM chat message content.' })),
            sender: t.Optional(t.String({ description: 'IM chat message sender.' })),
          }),
          { description: 'Array of session objects.' },
        ),
      ),
    }),
  ]),
  imGroupsResponse200: t.Intersect(
    [
      t.Object({
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Total number of records returned.',
          }),
        ),
      }),
      t.Object({
        groups: t.Optional(
          t.Array(
            t.Intersect([
              t.Object({ id: t.Optional(t.String({ description: 'IM group ID.' })) }),
              t.Intersect(
                [
                  t.Object(
                    {
                      name: t.Optional(t.String({ description: 'Group name.' })),
                      total_members: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Total number of members in this group.',
                        }),
                      ),
                    },
                    { description: 'Group object.' },
                  ),
                  t.Object({
                    search_by_account: t.Optional(
                      t.Boolean({
                        description: 'Members can search for others under same account.',
                      }),
                    ),
                    search_by_domain: t.Optional(
                      t.Boolean({
                        description: 'Members can search for others in the same email domain.',
                      }),
                    ),
                    search_by_ma_account: t.Optional(
                      t.Boolean({
                        description:
                          'Members can search for others under same master account - including all sub accounts.',
                      }),
                    ),
                    type: t.Optional(
                      t.UnionEnum(['normal', 'shared', 'restricted'], {
                        description:
                          'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                        default: 'normal',
                      }),
                    ),
                  }),
                ],
                { description: 'IM group object.' },
              ),
            ]),
            { description: 'List of group objects.' },
          ),
        ),
      }),
    ],
    { title: 'IM Group List', description: 'List of IM Groups.' },
  ),
  imGroupCreateBody: t.Object({
    name: t.Optional(
      t.String({ maxLength: 128, description: 'Group name: must be unique to one account.' }),
    ),
    search_by_account: t.Optional(
      t.Boolean({ description: 'Members can search for others under same account.' }),
    ),
    search_by_domain: t.Optional(
      t.Boolean({ description: 'Members can search for others in the same email domain.' }),
    ),
    search_by_ma_account: t.Optional(
      t.Boolean({
        description:
          'Members can search for others under same master account, including all sub accounts.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['normal', 'shared', 'restricted'], {
        description:
          'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
        default: 'normal',
      }),
    ),
  }),
  imGroupCreateResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Group ID.' })),
    name: t.Optional(t.String({ description: 'Group name.' })),
    search_by_account: t.Optional(
      t.Boolean({ description: 'Members can search for others under same account.' }),
    ),
    search_by_domain: t.Optional(
      t.Boolean({ description: 'Members can search for others in the same email domain.' }),
    ),
    search_by_ma_account: t.Optional(
      t.Boolean({
        description:
          'Members can search for others under same master account, including all sub accounts.',
      }),
    ),
    total_members: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Group member count.' }),
    ),
  }),
  imGroupParams: t.Object({ groupId: t.String() }),
  imGroupResponse200: t.Intersect([
    t.Object({ id: t.Optional(t.String({ description: 'Group ID.' })) }),
    t.Intersect(
      [
        t.Object(
          {
            name: t.Optional(t.String({ description: 'Group name.' })),
            total_members: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of members in this group.',
              }),
            ),
          },
          { description: 'Group object.' },
        ),
        t.Object({
          search_by_account: t.Optional(
            t.Boolean({ description: 'Members can search for others under same account.' }),
          ),
          search_by_domain: t.Optional(
            t.Boolean({ description: 'Members can search for others in the same email domain.' }),
          ),
          search_by_ma_account: t.Optional(
            t.Boolean({
              description:
                'Members can search for others under same master account - including all sub accounts.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['normal', 'shared', 'restricted'], {
              description:
                'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
              default: 'normal',
            }),
          ),
        }),
      ],
      { description: 'IM group object.' },
    ),
  ]),
  imGroupDeleteParams: t.Object({ groupId: t.String() }),
  imGroupUpdateParams: t.Object({ groupId: t.String() }),
  imGroupUpdateBody: t.Object({
    name: t.Optional(
      t.String({ maxLength: 128, description: 'Group name: must be unique to one account.' }),
    ),
    search_by_account: t.Optional(
      t.Boolean({ description: 'Members can search for others under same account.' }),
    ),
    search_by_domain: t.Optional(
      t.Boolean({ description: 'Members can search for others in the same email domain.' }),
    ),
    search_by_ma_account: t.Optional(
      t.Boolean({
        description:
          'Members can search for others under same master account, including all sub accounts.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['normal', 'shared', 'restricted'], {
        description:
          'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
        default: undefined,
      }),
    ),
  }),
  imGroupMembersParams: t.Object({ groupId: t.String() }),
  imGroupMembersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  imGroupMembersResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        members: t.Optional(
          t.Array(
            t.Object(
              {
                email: t.Optional(t.String({ description: 'User email.' })),
                first_name: t.Optional(t.String({ description: 'User first name.' })),
                id: t.Optional(t.String({ description: 'User ID.' })),
                last_name: t.Optional(t.String({ description: 'User last name.' })),
                type: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                  }),
                ),
              },
              { description: 'Group member object.' },
            ),
            { description: 'List of Group member objects.' },
          ),
        ),
      }),
    ],
    { title: 'Group Member List', description: 'List of Group Members.' },
  ),
  imGroupMembersCreateParams: t.Object({ groupId: t.String() }),
  imGroupMembersCreateBody: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              description: 'User email. If the user ID is given then ignore the user email. ',
            }),
          ),
          id: t.Optional(t.String({ description: 'User ID.' })),
        }),
        { description: 'List of IM group members.' },
      ),
    ),
  }),
  imGroupMembersCreateResponse201: t.Object({
    added_at: t.Optional(t.Date()),
    ids: t.Optional(t.String()),
  }),
  imGroupMembersDeleteParams: t.Object({ groupId: t.String(), memberId: t.String() }),
  sendimmessagesQuery: t.Object({ chat_user: t.Optional(t.String()) }),
  sendimmessagesBody: t.Object({
    message: t.Optional(t.String({ description: 'IM message content.' })),
  }),
  sendimmessagesResponse201: t.Object({
    id: t.Optional(t.String({ format: 'uuid', description: 'IM message UUID.' })),
  }),
  listimmessagesParams: t.Object({ userId: t.String() }),
  listimmessagesQuery: t.Object({
    chat_user: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    date: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listimmessagesResponse200: t.Object({
    date: t.Optional(t.Date({ description: 'Query date time, format as yyyy-mm-dd.' })),
    messages: t.Optional(
      t.Array(
        t.Object({
          date_time: t.Optional(t.Date({ description: 'IM message send time.' })),
          id: t.Optional(t.String({ format: 'uuid', description: 'IM message UUID.' })),
          message: t.Optional(t.String({ description: 'IM message content.' })),
          sender: t.Optional(t.String({ description: 'IM message sender.' })),
          timstamp: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'IM message send timestamp.' }),
          ),
        }),
        { description: 'Array of im messages.' },
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
  }),
} as const

export type ImModel = { [k in keyof typeof ImModel]: UnwrapSchema<(typeof ImModel)[k]> }
