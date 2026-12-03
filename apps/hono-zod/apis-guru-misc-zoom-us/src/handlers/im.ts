import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    sValidator(
      'json',
      z.object({
        account_id: z.string().meta({ description: 'Account ID of the authorized account.' }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .boolean()
          .meta({
            description:
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        to_jid: z.string().meta({ description: 'Unique JID of reciever. Can be a group or user.' }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
        visible_to_user: z
          .string()
          .meta({
            description:
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        account_id: z.string().meta({ description: 'Account ID of the authorized account.' }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .stringbool()
          .meta({
            description:
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        to_jid: z.string().meta({ description: 'Unique JID of reciever. Can be a group or user.' }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
        visible_to_user: z
          .string()
          .meta({
            description:
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/im/chat/messages/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator(
      'json',
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .boolean()
          .meta({
            description:
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        content: z
          .object({})
          .meta({
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          }),
        is_markdown_support: z
          .stringbool()
          .meta({
            description:
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          })
          .exactOptional(),
        robot_jid: z
          .string()
          .meta({
            description:
              'Robot JID created when enabling chatbot features on your marketplace app.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/chat/messages/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    sValidator(
      'json',
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        robot_jid: z
          .string()
          .meta({
            description:
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        account_id: z
          .string()
          .meta({
            description:
              'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
          }),
        robot_jid: z
          .string()
          .meta({
            description:
              'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
          }),
        user_jid: z
          .string()
          .meta({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions',
    sValidator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/im/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/im/groups',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .boolean()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .boolean()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .boolean()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .default('normal')
          .meta({
            description:
              'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .stringbool()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .stringbool()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .stringbool()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .default('normal')
          .meta({
            description:
              'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/im/groups/:groupId', sValidator('param', z.object({ groupId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/im/groups/:groupId', sValidator('param', z.object({ groupId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/im/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .boolean()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .boolean()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .boolean()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .meta({
            description:
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .max(128)
          .meta({ description: 'Group name: must be unique to one account.' })
          .exactOptional(),
        search_by_account: z
          .stringbool()
          .meta({ description: 'Members can search for others under same account.' })
          .exactOptional(),
        search_by_domain: z
          .stringbool()
          .meta({ description: 'Members can search for others in the same email domain.' })
          .exactOptional(),
        search_by_ma_account: z
          .stringbool()
          .meta({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          })
          .exactOptional(),
        type: z
          .enum(['normal', 'shared', 'restricted'])
          .meta({
            description:
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId/members',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/groups/:groupId/members',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description: 'User email. If the user ID is given then ignore the user email. ',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of IM group members.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                email: z
                  .string()
                  .meta({
                    description: 'User email. If the user ID is given then ignore the user email. ',
                  })
                  .exactOptional(),
                id: z.string().meta({ description: 'User ID.' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of IM group members.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId/members/:memberId',
    sValidator('param', z.object({ groupId: z.string(), memberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/users/me/chat/messages',
    sValidator('query', z.object({ chat_user: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'IM message content.' }).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        message: z.string().meta({ description: 'IM message content.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/users/:userId/chat/messages',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        chat_user: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        date: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
