import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const imRouter = t.router({
  postImChatMessages: t.procedure
    .input(
      type({
        account_id: type('string').describe('Account ID of the authorized account.'),
        content: type({}).describe(
          'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
        ),
        'is_markdown_support?': type('boolean').describe(
          '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
        ),
        robot_jid: type('string').describe(
          'Robot JID created when enabling chatbot features on your marketplace app.',
        ),
        to_jid: type('string').describe('Unique JID of reciever. Can be a group or user.'),
        'user_jid?': type('string').describe(
          '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
        'visible_to_user?': type('string').describe(
          "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImChatMessagesMessageId: t.procedure
    .input(
      type({
        message_id: 'string',
        account_id: type('string').describe(
          'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        ),
        content: type({}).describe(
          'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
        ),
        'is_markdown_support?': type('boolean').describe(
          '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
        ),
        robot_jid: type('string').describe(
          'Robot JID created when enabling chatbot features on your marketplace app.',
        ),
        'user_jid?': type('string').describe(
          '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
      }),
    )
    .output(
      type({
        'message_id?': type('string').describe('Unique Identifier of the updated message,'),
        'robot_jid?': type('string').describe(
          'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
        ),
        'sent_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time at which the message was sent.'),
        'to_jid?': type('string').describe(
          'The JID of the Channel or User to whom the message was sent.',
        ),
        'user_jid?': type('string').describe(
          'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImChatMessagesMessageId: t.procedure
    .input(
      type({
        message_id: 'string',
        account_id: type('string').describe(
          'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        ),
        robot_jid: type('string').describe(
          'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
        ),
        'user_jid?': type('string').describe(
          'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
      }),
    )
    .output(
      type({
        'message_id?': type('string').describe(
          'Unique identifier of the message that was deleted.',
        ),
        'robot_jid?': type('string').describe(
          'The BotJID of the Chatbot app. It can be found in the Chat Subscription Section on the Features page of your App Dashboard',
        ),
        'sent_time?': type('string').describe(
          'The date and time at which the message was deleted.',
        ),
        'to_jid?': type('string').describe(
          'The JID of the Channel or User to whom the message was sent.',
        ),
        'user_jid?': type('string').describe(
          ' The UserJID of the user on whose behalf the message was sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessions: t.procedure
    .input(
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type(
          type({
            'from?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Start date.'),
            'to?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('End date.'),
          }),
        ).and(
          type({
            'next_page_token?': type('string').describe(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
            ),
            'page_size?': type('number.integer <= 300').describe(
              'The amount of records returns within a single API call. ',
            ),
          }).describe('Pagination object.'),
        ),
      ).and(
        type({
          'sessions?': type(
            type({
              'last_message_sent_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Last message sent time.'),
              'name?': type('string').describe('Meeting topic.'),
              'session_id?': type('string').describe('IM chat session ID.'),
              'type?': type("'Group' | '1:1'").describe('IM chat session type.'),
            }),
          )
            .array()
            .describe('Array of session objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImChatSessionsSessionId: t.procedure
    .input(
      type({
        sessionId: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type(
          type({
            'from?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Start date.'),
            'session_id?': type('string').describe('IM chat session ID.'),
            'to?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('End date.'),
          }),
        ).and(
          type({
            'next_page_token?': type('string').describe(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
            ),
            'page_size?': type('number.integer <= 300').describe(
              'The amount of records returns within a single API call. ',
            ),
          }).describe('Pagination object.'),
        ),
      ).and(
        type({
          'messages?': type(
            type({
              'action?': type('string').describe('IM chat message action.'),
              'action_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Action time.'),
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('IM chat message sent time.'),
              'message?': type('string').describe('IM chat message content.'),
              'sender?': type('string').describe('IM chat message sender.'),
            }),
          )
            .array()
            .describe('Array of session objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroups: t.procedure
    .output(
      type(
        type({
          'total_records?': type('number.integer').describe('Total number of records returned.'),
        }),
      )
        .and(
          type({
            'groups?': type(
              type(type({ 'id?': type('string').describe('IM group ID.') })).and(
                type(
                  type({
                    'name?': type('string').describe('Group name.'),
                    'total_members?': type('number.integer').describe(
                      'Total number of members in this group.',
                    ),
                  }).describe('Group object.'),
                )
                  .and(
                    type({
                      'search_by_account?': type('boolean').describe(
                        'Members can search for others under same account.',
                      ),
                      'search_by_domain?': type('boolean').describe(
                        'Members can search for others in the same email domain.',
                      ),
                      'search_by_ma_account?': type('boolean').describe(
                        'Members can search for others under same master account - including all sub accounts.',
                      ),
                      'type?': type("'normal' | 'shared' | 'restricted'").describe(
                        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                      ),
                    }),
                  )
                  .describe('IM group object.'),
              ),
            )
              .array()
              .describe('List of group objects.'),
          }),
        )
        .describe('List of IM Groups.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroups: t.procedure
    .input(
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Group name: must be unique to one account.'),
        'search_by_account?': type('boolean').describe(
          'Members can search for others under same account.',
        ),
        'search_by_domain?': type('boolean').describe(
          'Members can search for others in the same email domain.',
        ),
        'search_by_ma_account?': type('boolean').describe(
          'Members can search for others under same master account, including all sub accounts.',
        ),
        'type?': type("'normal' | 'shared' | 'restricted'").describe(
          'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
        ),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('Group ID.'),
        'name?': type('string').describe('Group name.'),
        'search_by_account?': type('boolean').describe(
          'Members can search for others under same account.',
        ),
        'search_by_domain?': type('boolean').describe(
          'Members can search for others in the same email domain.',
        ),
        'search_by_ma_account?': type('boolean').describe(
          'Members can search for others under same master account, including all sub accounts.',
        ),
        'total_members?': type('number.integer').describe('Group member count.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupId: t.procedure
    .input(type({ groupId: 'string' }))
    .output(
      type(type({ 'id?': type('string').describe('Group ID.') })).and(
        type(
          type({
            'name?': type('string').describe('Group name.'),
            'total_members?': type('number.integer').describe(
              'Total number of members in this group.',
            ),
          }).describe('Group object.'),
        )
          .and(
            type({
              'search_by_account?': type('boolean').describe(
                'Members can search for others under same account.',
              ),
              'search_by_domain?': type('boolean').describe(
                'Members can search for others in the same email domain.',
              ),
              'search_by_ma_account?': type('boolean').describe(
                'Members can search for others under same master account - including all sub accounts.',
              ),
              'type?': type("'normal' | 'shared' | 'restricted'").describe(
                'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
              ),
            }),
          )
          .describe('IM group object.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupId: t.procedure.input(type({ groupId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchImGroupsGroupId: t.procedure
    .input(
      type({
        groupId: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Group name: must be unique to one account.'),
        'search_by_account?': type('boolean').describe(
          'Members can search for others under same account.',
        ),
        'search_by_domain?': type('boolean').describe(
          'Members can search for others in the same email domain.',
        ),
        'search_by_ma_account?': type('boolean').describe(
          'Members can search for others under same master account, including all sub accounts.',
        ),
        'type?': type("'normal' | 'shared' | 'restricted'").describe(
          'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImGroupsGroupIdMembers: t.procedure
    .input(
      type({
        groupId: 'string',
        'page_size?': 'number.integer <= 300',
        'page_number?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_number?': type('number.integer').describe(
            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned with a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The total number of all the records available across pages.',
          ),
        }).describe('Pagination Object.'),
      )
        .and(
          type({
            'members?': type(
              type({
                'email?': type('string').describe('User email.'),
                'first_name?': type('string').describe('User first name.'),
                'id?': type('string').describe('User ID.'),
                'last_name?': type('string').describe('User last name.'),
                'type?': type('number.integer').describe(
                  'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                ),
              }).describe('Group member object.'),
            )
              .array()
              .describe('List of Group member objects.'),
          }),
        )
        .describe('List of Group Members.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImGroupsGroupIdMembers: t.procedure
    .input(
      type({
        groupId: 'string',
        'members?': type(
          type({
            'email?': type('string').describe(
              'User email. If the user ID is given then ignore the user email. ',
            ),
            'id?': type('string').describe('User ID.'),
          }),
        )
          .array()
          .describe('List of IM group members.'),
      }),
    )
    .output(
      type({
        'added_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ids?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImGroupsGroupIdMembersMemberId: t.procedure
    .input(type({ groupId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImUsersMeChatMessages: t.procedure
    .input(
      type({ 'chat_user?': 'string', 'message?': type('string').describe('IM message content.') }),
    )
    .output(type({ 'id?': type('string.uuid').describe('IM message UUID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImUsersUserIdChatMessages: t.procedure
    .input(
      type({
        userId: 'string',
        'chat_user?': 'string',
        'channel?': 'string',
        'date?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Query date time, format as yyyy-mm-dd.'),
        'messages?': type(
          type({
            'date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('IM message send time.'),
            'id?': type('string.uuid').describe('IM message UUID.'),
            'message?': type('string').describe('IM message content.'),
            'sender?': type('string').describe('IM message sender.'),
            'timstamp?': type('number.integer').describe('IM message send timestamp.'),
          }),
        )
          .array()
          .describe('Array of im messages.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
