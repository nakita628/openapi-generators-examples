import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    sValidator(
      'json',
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
    ),
    sValidator(
      'form',
      type({
        account_id: type('string').describe('Account ID of the authorized account.'),
        content: type({}).describe(
          'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
        ),
        'is_markdown_support?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/im/chat/messages/:message_id',
    sValidator('param', type({ message_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
        account_id: type('string').describe(
          'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        ),
        content: type({}).describe(
          'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
        ),
        'is_markdown_support?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          ),
        robot_jid: type('string').describe(
          'Robot JID created when enabling chatbot features on your marketplace app.',
        ),
        'user_jid?': type('string').describe(
          '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/chat/messages/:message_id',
    sValidator('param', type({ message_id: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions',
    sValidator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator(
      'query',
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/im/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/im/groups',
    sValidator(
      'json',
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
    ),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Group name: must be unique to one account.'),
        'search_by_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Members can search for others under same account.'),
        'search_by_domain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Members can search for others in the same email domain.'),
        'search_by_ma_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Members can search for others under same master account, including all sub accounts.',
          ),
        'type?': type("'normal' | 'shared' | 'restricted'").describe(
          'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/im/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/im/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/im/groups/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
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
          'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Group name: must be unique to one account.'),
        'search_by_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Members can search for others under same account.'),
        'search_by_domain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Members can search for others in the same email domain.'),
        'search_by_ma_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Members can search for others under same master account, including all sub accounts.',
          ),
        'type?': type("'normal' | 'shared' | 'restricted'").describe(
          'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
        'members?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'email?': type('string').describe(
                  'User email. If the user ID is given then ignore the user email. ',
                ),
                'id?': type('string').describe('User ID.'),
              }),
            ).array(),
          )
          .describe('List of IM group members.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId/members/:memberId',
    sValidator('param', type({ groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/users/me/chat/messages',
    sValidator('query', type({ 'chat_user?': 'string' })),
    sValidator('json', type({ 'message?': type('string').describe('IM message content.') })),
    sValidator('form', type({ 'message?': type('string').describe('IM message content.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/users/:userId/chat/messages',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'chat_user?': 'string',
        'channel?': 'string',
        'date?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
