import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ message_id: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator(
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
  .get('/im/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/im/groups',
    sValidator(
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
    sValidator(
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
  .get('/im/groups/:groupId', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/im/groups/:groupId', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/im/groups/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/users/me/chat/messages',
    sValidator('query', v.partial(v.object({ chat_user: v.string() }))),
    sValidator(
      'json',
      v.partial(v.object({ message: v.pipe(v.string(), v.description('IM message content.')) })),
    ),
    sValidator(
      'form',
      v.partial(v.object({ message: v.pipe(v.string(), v.description('IM message content.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/users/:userId/chat/messages',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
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
