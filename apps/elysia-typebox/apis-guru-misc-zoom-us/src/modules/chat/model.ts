import { t, type UnwrapSchema } from 'elysia'

export const ChatModel = {
  getUserLevelChannelParams: t.Object({ channelId: t.String() }),
  getUserLevelChannelResponse200: t.Object(
    {
      id: t.Optional(t.String({ description: 'Channel Id.' })),
      name: t.Optional(t.String({ maxLength: 128, description: 'Name of the channel.' })),
      type: t.Optional(
        t.UnionEnum([1, 2, 3], {
          description:
            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
          default: undefined,
        }),
      ),
    },
    {
      description:
        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
    },
  ),
  deleteUserLevelChannelParams: t.Object({ channelId: t.String() }),
  deleteUserLevelChannelResponse204: t.Unknown(),
  updateUserLevelChannelParams: t.Object({ channelId: t.String() }),
  updateUserLevelChannelBody: t.Object({
    name: t.String({ description: 'A new name for the channel.' }),
  }),
  updateUserLevelChannelResponse204: t.Unknown(),
  joinChannelParams: t.Object({ channelId: t.String() }),
  joinChannelResponse201: t.Object({
    added_at: t.Optional(
      t.Date({ description: 'The date and time at which a user joined the channel.' }),
    ),
    id: t.Optional(
      t.String({ description: 'Member Id of the user who joined the public channel.' }),
    ),
  }),
  leaveChannelParams: t.Object({ channelId: t.String() }),
  leaveChannelResponse204: t.Unknown(),
  removeAUserLevelChannelMemberParams: t.Object({ channelId: t.String(), memberId: t.String() }),
  removeAUserLevelChannelMemberResponse204: t.Unknown(),
  getUserContactsQuery: t.Object({
    type: t.Optional(t.String({ default: 'company' })),
    page_size: t.Optional(t.Integer({ maximum: 50, default: 10 })),
    next_page_token: t.Optional(t.String()),
  }),
  getUserContactsResponse200: t.Object({
    contacts: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ format: 'email', description: "Contact's email address." })),
          first_name: t.Optional(t.String({ description: "Contact's first name." })),
          id: t.Optional(t.String({ description: 'Contact Id.' })),
          last_name: t.Optional(t.String({ description: "Contact's last name." })),
        }),
        { description: 'The contacts object.' },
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
        maximum: 100,
        description: 'The number of records returned with a single API call.\nDefault value: 30.',
      }),
    ),
  }),
  getUserContactParams: t.Object({ contactId: t.String() }),
  getUserContactQuery: t.Object({ query_presence_status: t.Optional(t.Boolean()) }),
  getUserContactResponse200: t.Object({
    direct_numbers: t.Optional(
      t.Array(t.String(), { description: 'Direct number(s) assigned to the contact.' }),
    ),
    email: t.Optional(t.String({ format: 'email', description: "Contact's email address." })),
    extension_number: t.Optional(t.String({ description: 'Extension number of the contact.' })),
    first_name: t.Optional(t.String({ description: "Contact's first name" })),
    id: t.Optional(t.String({ description: 'User ID of the contact.' })),
    last_name: t.Optional(t.String({ description: "Contact's last name" })),
    phone_number: t.Optional(t.String({ description: 'Phone number of the contact.' })),
    presence_status: t.Optional(
      t.UnionEnum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'], {
        description:
          "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
        default: undefined,
      }),
    ),
  }),
  getChannelsParams: t.Object({ userId: t.String() }),
  getChannelsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 50, default: 10 })),
    next_page_token: t.Optional(t.String()),
  }),
  getChannelsResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          channels_settings: t.Optional(
            t.Object({
              allow_to_add_external_users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              new_members_can_see_previous_messages_files: t.Optional(t.Boolean()),
              posting_permissions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          id: t.Optional(
            t.String({ description: 'Channel ID: Unique identifier of the Channel.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the channel.' })),
          type: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
            }),
          ),
        }),
        { description: 'Chat Channel object(s).' },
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
        maximum: 100,
        description: 'The number of records returned with a single API call.\nDefault value: 30.',
      }),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of records found.' }),
    ),
  }),
  createChannelParams: t.Object({ userId: t.String() }),
  createChannelBody: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({ email: t.String({ format: 'email', description: "Member's email address." }) }),
        {
          description:
            'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
        },
      ),
    ),
    name: t.Optional(t.String({ maxLength: 128, description: 'Name of the channel.' })),
    type: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
        default: undefined,
      }),
    ),
  }),
  createChannelResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Channel ID: Unique Identifier of the Channel.' })),
    jid: t.Optional(t.String({ description: 'Channel JID. ' })),
    name: t.Optional(t.String({ description: 'Channel name.' })),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Channel type.' })),
  }),
  getChannelParams: t.Object({ channelId: t.String(), userId: t.String() }),
  getChannelResponse200: t.Object(
    {
      id: t.Optional(t.String({ description: 'Channel Id.' })),
      name: t.Optional(t.String({ maxLength: 128, description: 'Name of the channel.' })),
      type: t.Optional(
        t.UnionEnum([1, 2, 3], {
          description:
            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
          default: undefined,
        }),
      ),
    },
    {
      description:
        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
    },
  ),
  deleteChannelParams: t.Object({ userId: t.String(), channelId: t.String() }),
  deleteChannelResponse204: t.Unknown(),
  updateChannelParams: t.Object({ channelId: t.String(), userId: t.String() }),
  updateChannelBody: t.Object({ name: t.String({ description: 'A new name for the channel.' }) }),
  updateChannelResponse204: t.Unknown(),
  listChannelMembersParams: t.Object({ channelId: t.String(), userId: t.String() }),
  listChannelMembersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listChannelMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the member.' }),
          ),
          first_name: t.Optional(t.String({ description: "Member's first name." })),
          id: t.Optional(t.String({ description: 'Member ID: Unique Identifier of the member.' })),
          last_name: t.Optional(t.String({ description: "Member's last name." })),
          role: t.Optional(
            t.UnionEnum(['admin', 'owner', 'member'], {
              description:
                'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
              default: undefined,
            }),
          ),
        }),
        { description: 'Members in a channel.' },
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
        maximum: 100,
        description: 'The number of records returned with a single API call. ',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records returned.',
      }),
    ),
  }),
  inviteChannelMembersParams: t.Object({ channelId: t.String(), userId: t.String() }),
  inviteChannelMembersBody: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          email: t.String({ format: 'email', description: 'Email adress of the member.' }),
        }),
        {
          description:
            'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
        },
      ),
    ),
  }),
  inviteChannelMembersResponse201: t.Object({
    added_at: t.Optional(
      t.Date({ description: 'The date and time at which the member(s) are added to the channe.' }),
    ),
    ids: t.Optional(t.Array(t.String(), { description: 'Member Ids of the members.' })),
  }),
  removeAChannelMemberParams: t.Object({
    channelId: t.String(),
    memberId: t.String(),
    userId: t.String(),
  }),
  removeAChannelMemberResponse204: t.Unknown(),
  getChatMessagesParams: t.Object({ userId: t.String() }),
  getChatMessagesQuery: t.Object({
    to_contact: t.Optional(t.String()),
    to_channel: t.Optional(t.String()),
    date: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ maximum: 50, default: 10 })),
    next_page_token: t.Optional(t.String()),
    include_deleted_and_edited_message: t.Optional(t.String()),
  }),
  getChatMessagesResponse200: t.Object(
    {
      date: t.Optional(
        t.Date({
          description:
            'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
        }),
      ),
      messages: t.Optional(
        t.Array(
          t.Object({
            date_time: t.Optional(
              t.String({ description: 'The date-time at which the message was sent.' }),
            ),
            id: t.Optional(
              t.String({ description: 'Message ID: Unique Identifier of the message.' }),
            ),
            message: t.Optional(t.String({ description: 'The message content.' })),
            reply_main_message_id: t.Optional(
              t.String({
                description:
                  'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
              }),
            ),
            reply_main_message_timestamp: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
              }),
            ),
            sender: t.Optional(
              t.String({ description: 'The email address of the sender of the message.' }),
            ),
            status: t.Optional(
              t.UnionEnum(['Deleted', 'Edited', 'Normal'], {
                description:
                  'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
                default: undefined,
              }),
            ),
            timestamp: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The timestamp of the message in microseconds.',
              }),
            ),
          }),
          { description: 'List of message(s).' },
        ),
      ),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
        }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of records returned with a single API call.',
          default: 10,
        }),
      ),
    },
    { description: 'Chat message object.' },
  ),
  sendaChatMessageParams: t.Object({ userId: t.String() }),
  sendaChatMessageBody: t.Object({
    at_items: t.Optional(
      t.Array(
        t.Object({
          at_contact: t.Optional(
            t.String({
              description:
                'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
            }),
          ),
          at_type: t.Optional(
            t.UnionEnum([1, 2], {
              description:
                'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
              default: undefined,
            }),
          ),
          end_position: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
            }),
          ),
          start_position: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
            }),
          ),
        }),
        {
          description:
            '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
        },
      ),
    ),
    message: t.String({ maxLength: 1024, description: 'The message to be sent.' }),
    to_channel: t.Optional(
      t.String({
        description: 'The Channel Id of the channel where you would like to send a message.',
      }),
    ),
    to_contact: t.Optional(
      t.String({
        description: 'The email address of the contact to whom you would like to send the message.',
      }),
    ),
  }),
  sendaChatMessageResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Message ID: Unique Identifier of the message.' })),
  }),
  editMessageParams: t.Object({ userId: t.String(), messageId: t.String() }),
  editMessageBody: t.Object({
    message: t.Optional(t.String({ description: 'The edited message.' })),
    to_channel: t.Optional(
      t.String({
        description:
          "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
      }),
    ),
    to_contact: t.Optional(
      t.String({
        description:
          'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
      }),
    ),
  }),
  deleteChatMessageParams: t.Object({ userId: t.String(), messageId: t.String() }),
  deleteChatMessageQuery: t.Object({
    to_contact: t.Optional(t.String()),
    to_channel: t.Optional(t.String()),
  }),
} as const

export type ChatModel = { [k in keyof typeof ChatModel]: UnwrapSchema<(typeof ChatModel)[k]> }
