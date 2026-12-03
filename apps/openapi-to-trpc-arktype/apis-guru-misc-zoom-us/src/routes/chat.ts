import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatChannelsChannelId: t.procedure
    .input(type({ channelId: 'string' }))
    .output(
      type({
        'id?': type('string').describe('Channel Id.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the channel.'),
        'type?': type('1 | 2 | 3').describe(
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
        ),
      }).describe(
        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelId: t.procedure
    .input(type({ channelId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatChannelsChannelId: t.procedure
    .input(
      type({ channelId: 'string', name: type('string').describe('A new name for the channel.') }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatChannelsChannelIdMembersMe: t.procedure
    .input(type({ channelId: 'string' }))
    .output(
      type({
        'added_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which a user joined the channel.'),
        'id?': type('string').describe('Member Id of the user who joined the public channel.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMe: t.procedure
    .input(type({ channelId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatChannelsChannelIdMembersMemberId: t.procedure
    .input(type({ channelId: 'string', memberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContacts: t.procedure
    .input(
      type({
        'type?': 'string',
        'page_size?': 'number.integer <= 50',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'contacts?': type(
          type({
            'email?': type('string.email').describe("Contact's email address."),
            'first_name?': type('string').describe("Contact's first name."),
            'id?': type('string').describe('Contact Id.'),
            'last_name?': type('string').describe("Contact's last name."),
          }),
        )
          .array()
          .describe('The contacts object.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned with a single API call.\nDefault value: 30.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersMeContactsContactId: t.procedure
    .input(type({ contactId: 'string', 'query_presence_status?': 'boolean' }))
    .output(
      type({
        'direct_numbers?': type('string[]').describe('Direct number(s) assigned to the contact.'),
        'email?': type('string.email').describe("Contact's email address."),
        'extension_number?': type('string').describe('Extension number of the contact.'),
        'first_name?': type('string').describe("Contact's first name"),
        'id?': type('string').describe('User ID of the contact.'),
        'last_name?': type('string').describe("Contact's last name"),
        'phone_number?': type('string').describe('Phone number of the contact.'),
        'presence_status?': type("'Do_Not_Disturb' | 'Away' | 'Available' | 'Offline'").describe(
          "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannels: t.procedure
    .input(
      type({
        userId: 'string',
        'page_size?': 'number.integer <= 50',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'channels?': type(
          type({
            'channels_settings?': type({
              'allow_to_add_external_users?': 'number.integer',
              'new_members_can_see_previous_messages_files?': 'boolean',
              'posting_permissions?': 'number.integer',
            }),
            'id?': type('string').describe('Channel ID: Unique identifier of the Channel.'),
            'name?': type('string').describe('Name of the channel.'),
            'type?': type('number.integer').describe(
              'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
            ),
          }),
        )
          .array()
          .describe('Chat Channel object(s).'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned with a single API call.\nDefault value: 30.',
        ),
        'total_records?': type('number.integer').describe('The total number of records found.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannels: t.procedure
    .input(
      type({
        userId: 'string',
        'members?': type(type({ email: type('string.email').describe("Member's email address.") }))
          .array()
          .describe(
            'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the channel.'),
        'type?': type('1 | 2 | 3').describe(
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
        ),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('Channel ID: Unique Identifier of the Channel.'),
        'jid?': type('string').describe('Channel JID. '),
        'name?': type('string').describe('Channel name.'),
        'type?': type('number.integer').describe('Channel type.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelId: t.procedure
    .input(type({ userId: 'string', channelId: 'string' }))
    .output(
      type({
        'id?': type('string').describe('Channel Id.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the channel.'),
        'type?': type('1 | 2 | 3').describe(
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
        ),
      }).describe(
        'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelId: t.procedure
    .input(type({ userId: 'string', channelId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatUsersUserIdChannelsChannelId: t.procedure
    .input(
      type({
        userId: 'string',
        channelId: 'string',
        name: type('string').describe('A new name for the channel.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      type({
        userId: 'string',
        channelId: 'string',
        'page_size?': 'number.integer <= 100',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'members?': type(
          type({
            'email?': type('string.email').describe('Email address of the member.'),
            'first_name?': type('string').describe("Member's first name."),
            'id?': type('string').describe('Member ID: Unique Identifier of the member.'),
            'last_name?': type('string').describe("Member's last name."),
            'role?': type("'admin' | 'owner' | 'member'").describe(
              'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
            ),
          }),
        )
          .array()
          .describe('Members in a channel.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned with a single API call. ',
        ),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdChannelsChannelIdMembers: t.procedure
    .input(
      type({
        userId: 'string',
        channelId: 'string',
        'members?': type(
          type({ email: type('string.email').describe('Email adress of the member.') }),
        )
          .array()
          .describe(
            'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          ),
      }),
    )
    .output(
      type({
        'added_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the member(s) are added to the channe.'),
        'ids?': type('string[]').describe('Member Ids of the members.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdChannelsChannelIdMembersMemberId: t.procedure
    .input(type({ userId: 'string', channelId: 'string', memberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatUsersUserIdMessages: t.procedure
    .input(
      type({
        userId: 'string',
        'to_contact?': 'string',
        'to_channel?': 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 50',
        'next_page_token?': 'string',
        'include_deleted_and_edited_message?': 'string',
      }),
    )
    .output(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
        ),
        'messages?': type(
          type({
            'date_time?': type('string').describe('The date-time at which the message was sent.'),
            'id?': type('string').describe('Message ID: Unique Identifier of the message.'),
            'message?': type('string').describe('The message content.'),
            'reply_main_message_id?': type('string').describe(
              'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
            ),
            'reply_main_message_timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
              ),
            'sender?': type('string').describe('The email address of the sender of the message.'),
            'status?': type("'Deleted' | 'Edited' | 'Normal'").describe(
              'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
            ),
            'timestamp?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The timestamp of the message in microseconds.'),
          }),
        )
          .array()
          .describe('List of message(s).'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned with a single API call.',
        ),
      }).describe('Chat message object.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatUsersUserIdMessages: t.procedure
    .input(
      type({
        userId: 'string',
        'at_items?': type(
          type({
            'at_contact?': type('string').describe(
              'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
            ),
            'at_type?': type('1 | 2').describe(
              'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
            ),
            'end_position?': type('number.integer').describe(
              'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
            ),
            'start_position?': type('number.integer').describe(
              'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
            ),
          }),
        )
          .array()
          .describe(
            '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          ),
        message: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The message to be sent.'),
        'to_channel?': type('string').describe(
          'The Channel Id of the channel where you would like to send a message.',
        ),
        'to_contact?': type('string').describe(
          'The email address of the contact to whom you would like to send the message.',
        ),
      }),
    )
    .output(
      type({ 'id?': type('string').describe('Message ID: Unique Identifier of the message.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      type({
        userId: 'string',
        messageId: 'string',
        'message?': type('string').describe('The edited message.'),
        'to_channel?': type('string').describe(
          "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
        ),
        'to_contact?': type('string').describe(
          'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatUsersUserIdMessagesMessageId: t.procedure
    .input(
      type({
        userId: 'string',
        messageId: 'string',
        'to_contact?': 'string',
        'to_channel?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
