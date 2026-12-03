import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({ description: 'Account ID of the authorized account.' }),
        content: Type.Object(
          {},
          {
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          },
        ),
        is_markdown_support: Type.Optional(
          Type.Boolean({
            description:
              '**Optional**<br>\nApplies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          }),
        ),
        robot_jid: Type.String({
          description: 'Robot JID created when enabling chatbot features on your marketplace app.',
        }),
        to_jid: Type.String({ description: 'Unique JID of reciever. Can be a group or user.' }),
        user_jid: Type.Optional(
          Type.String({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
        visible_to_user: Type.Optional(
          Type.String({
            description:
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        account_id: Type.String({ description: 'Account ID of the authorized account.' }),
        content: Type.Object(
          {},
          {
            description:
              'JSON template describing how the message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          },
        ),
        is_markdown_support: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        robot_jid: Type.String({
          description: 'Robot JID created when enabling chatbot features on your marketplace app.',
        }),
        to_jid: Type.String({ description: 'Unique JID of reciever. Can be a group or user.' }),
        user_jid: Type.Optional(
          Type.String({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
        visible_to_user: Type.Optional(
          Type.String({
            description:
              "**Optional**<br>Allow a Chatbot to send a message to a group channel, but have only one designated person in that group channel see the message by providing the person's UserID in this field.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/im/chat/messages/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({
          description:
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        }),
        content: Type.Object(
          {},
          {
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          },
        ),
        is_markdown_support: Type.Optional(
          Type.Boolean({
            description:
              '**Optional**<br>\nEnable or disable markdown parser to your chatbot message. Applies the markdown parser to your chatbot message if the value of this field is set to `true`.<br> To learn more, refer to the Chatbot message [markdown reference](https://marketplace.zoom.us/docs/guides/chatbots/customizing-messages/message-with-markdown).',
          }),
        ),
        robot_jid: Type.String({
          description: 'Robot JID created when enabling chatbot features on your marketplace app.',
        }),
        user_jid: Type.Optional(
          Type.String({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        account_id: Type.String({
          description:
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        }),
        content: Type.Object(
          {},
          {
            description:
              'JSON template describing how the edited message should be displayed for the user. For more information please see our ["Send Message" templates](https://marketplace.zoom.us/docs/guides/chatbots/sending-messages#example-request).',
          },
        ),
        is_markdown_support: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        robot_jid: Type.String({
          description: 'Robot JID created when enabling chatbot features on your marketplace app.',
        }),
        user_jid: Type.Optional(
          Type.String({
            description:
              '**Optional**<br>\nThe UserJID of the user on whose behalf the message is being sent. Use this field to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/chat/messages/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({
          description:
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        }),
        robot_jid: Type.String({
          description:
            'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
        }),
        user_jid: Type.Optional(
          Type.String({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        account_id: Type.String({
          description:
            'The AccountID of the Zoom account to which the message was sent. Retrieve this from the Chatbot request sent to your server as shown in the example [here]( https://marketplace.zoom.us/docs/guides/chatbots/sending-messages).',
        }),
        robot_jid: Type.String({
          description:
            'The BotJID found in the Chat Subscription Section on the Features page of your App Dashboard.',
        }),
        user_jid: Type.Optional(
          Type.String({
            description:
              'The UserJID of the user on whose behalf the message is being sent. Used to prevent members of a channel from getting notifications that were set up by a user who has left the channel.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions',
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ format: 'date' }),
        to: Type.String({ format: 'date' }),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/chat/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ format: 'date' }),
        to: Type.String({ format: 'date' }),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/im/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/im/groups',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Group name: must be unique to one account.',
          }),
        ),
        search_by_account: Type.Optional(
          Type.Boolean({ description: 'Members can search for others under same account.' }),
        ),
        search_by_domain: Type.Optional(
          Type.Boolean({ description: 'Members can search for others in the same email domain.' }),
        ),
        search_by_ma_account: Type.Optional(
          Type.Boolean({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')], {
            description:
              'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
            default: 'normal',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Group name: must be unique to one account.',
          }),
        ),
        search_by_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by_domain: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by_ma_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')], {
            description:
              'IM Group types:<br>`normal` - Only members can see automatically see the other members of this group. Other people can search for members within this group. <br>`shared` - Everyone under an account can see the group members automatically.<br>`restricted` - Nobody can see the group or search for members except the members in the group.',
            default: 'normal',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/im/groups/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Group name: must be unique to one account.',
          }),
        ),
        search_by_account: Type.Optional(
          Type.Boolean({ description: 'Members can search for others under same account.' }),
        ),
        search_by_domain: Type.Optional(
          Type.Boolean({ description: 'Members can search for others in the same email domain.' }),
        ),
        search_by_ma_account: Type.Optional(
          Type.Boolean({
            description:
              'Members can search for others under same master account, including all sub accounts.',
          }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')], {
            description:
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Group name: must be unique to one account.',
          }),
        ),
        search_by_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by_domain: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by_ma_account: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')], {
            description:
              'IM Group types:<br>`normal` - Only group members can automatically see others in their group. Other people can search for members in the group.<br>`shared` - Everyone under the account can see the group and members automatically.<br>`restricted` - Nobody can see the group or search for members except for the members in the group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/groups/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/groups/:groupId/members',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  description: 'User email. If the user ID is given then ignore the user email. ',
                }),
              ),
              id: Type.Optional(Type.String({ description: 'User ID.' })),
            }),
            { description: 'List of IM group members.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({
                  description: 'User email. If the user ID is given then ignore the user email. ',
                }),
              ),
              id: Type.Optional(Type.String({ description: 'User ID.' })),
            }),
            { description: 'List of IM group members.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/im/groups/:groupId/members/:memberId',
    tbValidator('param', Type.Object({ groupId: Type.String(), memberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/im/users/me/chat/messages',
    tbValidator('query', Type.Object({ chat_user: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ message: Type.Optional(Type.String({ description: 'IM message content.' })) }),
    ),
    tbValidator(
      'form',
      Type.Object({ message: Type.Optional(Type.String({ description: 'IM message content.' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/im/users/:userId/chat/messages',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        chat_user: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        date: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
