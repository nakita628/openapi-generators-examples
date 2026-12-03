import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
    ),
    tbValidator(
      'form',
      Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    tbValidator('param', Type.Object({ channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    tbValidator('param', Type.Object({ channelId: Type.String(), memberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String({ default: 'company' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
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
    '/chat/users/me/contacts/:contactId',
    tbValidator('param', Type.Object({ contactId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query_presence_status: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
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
    '/chat/users/:userId/channels',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.String({ format: 'email', description: "Member's email address." }),
            }),
            {
              description:
                'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            },
          ),
        ),
        name: Type.Optional(Type.String({ maxLength: 128, description: 'Name of the channel.' })),
        type: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.String({ format: 'email', description: "Member's email address." }),
            }),
            {
              description:
                'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            },
          ),
        ),
        name: Type.Optional(Type.String({ maxLength: 128, description: 'Name of the channel.' })),
        type: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    tbValidator('param', Type.Object({ userId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    tbValidator('param', Type.Object({ userId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    tbValidator('param', Type.Object({ userId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
    ),
    tbValidator(
      'form',
      Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    tbValidator('param', Type.Object({ userId: Type.String(), channelId: Type.String() })),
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
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    tbValidator('param', Type.Object({ userId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.String({ format: 'email', description: 'Email adress of the member.' }),
            }),
            {
              description:
                'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            },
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
              email: Type.String({ format: 'email', description: 'Email adress of the member.' }),
            }),
            {
              description:
                'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({ userId: Type.String(), channelId: Type.String(), memberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        to_contact: Type.Optional(Type.String()),
        to_channel: Type.Optional(Type.String()),
        date: Type.Optional(Type.String({ format: 'date' })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
        include_deleted_and_edited_message: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        at_items: Type.Optional(
          Type.Array(
            Type.Object({
              at_contact: Type.Optional(
                Type.String({
                  description:
                    'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                }),
              ),
              at_type: Type.Optional(
                Type.Union([Type.Literal(1), Type.Literal(2)], {
                  description:
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                }),
              ),
              end_position: Type.Optional(
                Type.Integer({
                  description:
                    'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                }),
              ),
              start_position: Type.Optional(
                Type.Integer({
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
        message: Type.String({ maxLength: 1024, description: 'The message to be sent.' }),
        to_channel: Type.Optional(
          Type.String({
            description: 'The Channel Id of the channel where you would like to send a message.',
          }),
        ),
        to_contact: Type.Optional(
          Type.String({
            description:
              'The email address of the contact to whom you would like to send the message.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        at_items: Type.Optional(
          Type.Array(
            Type.Object({
              at_contact: Type.Optional(
                Type.String({
                  description:
                    'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                }),
              ),
              at_type: Type.Optional(
                Type.Union([Type.Literal(1), Type.Literal(2)], {
                  description:
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                }),
              ),
              end_position: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              start_position: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            }),
            {
              description:
                '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            },
          ),
        ),
        message: Type.String({ maxLength: 1024, description: 'The message to be sent.' }),
        to_channel: Type.Optional(
          Type.String({
            description: 'The Channel Id of the channel where you would like to send a message.',
          }),
        ),
        to_contact: Type.Optional(
          Type.String({
            description:
              'The email address of the contact to whom you would like to send the message.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    tbValidator('param', Type.Object({ userId: Type.String(), messageId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(Type.String({ description: 'The edited message.' })),
        to_channel: Type.Optional(
          Type.String({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          }),
        ),
        to_contact: Type.Optional(
          Type.String({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        message: Type.Optional(Type.String({ description: 'The edited message.' })),
        to_channel: Type.Optional(
          Type.String({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          }),
        ),
        to_contact: Type.Optional(
          Type.String({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    tbValidator('param', Type.Object({ userId: Type.String(), messageId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        to_contact: Type.Optional(Type.String()),
        to_channel: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
