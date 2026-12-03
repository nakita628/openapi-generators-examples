import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    sValidator('param', z.object({ channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId',
    sValidator('param', z.object({ channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    sValidator('param', z.object({ channelId: z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    sValidator(
      'form',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    sValidator('param', z.object({ channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    sValidator('param', z.object({ channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    sValidator('param', z.object({ channelId: z.string(), memberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    sValidator(
      'query',
      z.object({
        type: z.string().default('company').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    sValidator('param', z.object({ contactId: z.string() })),
    sValidator('query', z.object({ query_presence_status: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .array(z.object({ email: z.email().meta({ description: "Member's email address." }) }))
          .meta({
            description:
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          })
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
              z.object({ email: z.email().meta({ description: "Member's email address." }) }),
            ),
          )
          .meta({
            description:
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          })
          .exactOptional(),
        name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({
            description:
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', z.object({ userId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', z.object({ userId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', z.object({ userId: z.string(), channelId: z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    sValidator(
      'form',
      z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', z.object({ userId: z.string(), channelId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', z.object({ userId: z.string(), channelId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .array(
            z.object({ email: z.email().meta({ description: 'Email adress of the member.' }) }),
          )
          .meta({
            description:
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          })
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
              z.object({ email: z.email().meta({ description: 'Email adress of the member.' }) }),
            ),
          )
          .meta({
            description:
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    sValidator(
      'param',
      z.object({ userId: z.string(), channelId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        to_contact: z.string().exactOptional(),
        to_channel: z.string().exactOptional(),
        date: z.iso.date().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(10)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_deleted_and_edited_message: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        at_items: z
          .array(
            z.object({
              at_contact: z
                .string()
                .meta({
                  description:
                    'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                })
                .exactOptional(),
              at_type: z
                .union([z.literal(1), z.literal(2)])
                .meta({
                  description:
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                })
                .exactOptional(),
              end_position: z
                .int()
                .meta({
                  description:
                    'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                })
                .exactOptional(),
              start_position: z
                .int()
                .meta({
                  description:
                    'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          })
          .exactOptional(),
        message: z.string().max(1024).meta({ description: 'The message to be sent.' }),
        to_channel: z
          .string()
          .meta({
            description: 'The Channel Id of the channel where you would like to send a message.',
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom you would like to send the message.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        at_items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                at_contact: z
                  .string()
                  .meta({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  })
                  .exactOptional(),
                at_type: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.union([z.literal(1), z.literal(2)]),
                  )
                  .meta({
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  })
                  .exactOptional(),
                end_position: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  })
                  .exactOptional(),
                start_position: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
          })
          .exactOptional(),
        message: z.string().max(1024).meta({ description: 'The message to be sent.' }),
        to_channel: z
          .string()
          .meta({
            description: 'The Channel Id of the channel where you would like to send a message.',
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom you would like to send the message.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', z.object({ userId: z.string(), messageId: z.string() })),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The edited message.' }).exactOptional(),
        to_channel: z
          .string()
          .meta({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        message: z.string().meta({ description: 'The edited message.' }).exactOptional(),
        to_channel: z
          .string()
          .meta({
            description:
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
          })
          .exactOptional(),
        to_contact: z
          .string()
          .meta({
            description:
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', z.object({ userId: z.string(), messageId: z.string() })),
    sValidator(
      'query',
      z.object({ to_contact: z.string().exactOptional(), to_channel: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
