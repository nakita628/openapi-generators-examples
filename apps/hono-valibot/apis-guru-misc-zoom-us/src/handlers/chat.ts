import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    sValidator('param', v.object({ channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId',
    sValidator('param', v.object({ channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    sValidator('param', v.object({ channelId: v.string() })),
    sValidator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
    ),
    sValidator(
      'form',
      v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    sValidator('param', v.object({ channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    sValidator('param', v.object({ channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    sValidator('param', v.object({ channelId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.string(), 'company'),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    sValidator('param', v.object({ contactId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query_presence_status: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description("Member's email address."),
                ),
              }),
            ),
            v.description(
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Name of the channel.'),
          ),
          type: v.pipe(
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
            v.description(
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            ),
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
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description("Member's email address."),
                  ),
                }),
              ),
            ),
            v.description(
              'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Name of the channel.'),
          ),
          type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', v.object({ userId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', v.object({ userId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', v.object({ userId: v.string(), channelId: v.string() })),
    sValidator(
      'json',
      v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
    ),
    sValidator(
      'form',
      v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', v.object({ userId: v.string(), channelId: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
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
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', v.object({ userId: v.string(), channelId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.array(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email adress of the member.'),
                ),
              }),
            ),
            v.description(
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            ),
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
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email adress of the member.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    sValidator(
      'param',
      v.object({ userId: v.string(), channelId: v.string(), memberId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        to_contact: v.optional(v.string()),
        to_channel: v.optional(v.string()),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        next_page_token: v.optional(v.string()),
        include_deleted_and_edited_message: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        at_items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  at_contact: v.pipe(
                    v.string(),
                    v.description(
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                    ),
                  ),
                  at_type: v.pipe(
                    v.union([v.literal(1), v.literal(2)]),
                    v.description(
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                    ),
                  ),
                  end_position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                    ),
                  ),
                  start_position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            ),
          ),
        ),
        message: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The message to be sent.'),
        ),
        to_channel: v.optional(
          v.pipe(
            v.string(),
            v.description('The Channel Id of the channel where you would like to send a message.'),
          ),
        ),
        to_contact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom you would like to send the message.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        at_items: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    at_contact: v.pipe(
                      v.string(),
                      v.description(
                        'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                      ),
                    ),
                    at_type: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [1, 2] }),
                        v.transform((input) => Number(input)),
                        v.union([v.literal(1), v.literal(2)]),
                      ),
                      v.description(
                        'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                      ),
                    ),
                    end_position: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                      ),
                    ),
                    start_position: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description(
                        'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                      ),
                    ),
                  }),
                ),
              ),
            ),
            v.description(
              '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            ),
          ),
        ),
        message: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The message to be sent.'),
        ),
        to_channel: v.optional(
          v.pipe(
            v.string(),
            v.description('The Channel Id of the channel where you would like to send a message.'),
          ),
        ),
        to_contact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom you would like to send the message.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', v.object({ userId: v.string(), messageId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.description('The edited message.')),
          to_channel: v.pipe(
            v.string(),
            v.description(
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            ),
          ),
          to_contact: v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.description('The edited message.')),
          to_channel: v.pipe(
            v.string(),
            v.description(
              "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            ),
          ),
          to_contact: v.pipe(
            v.string(),
            v.description(
              'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', v.object({ userId: v.string(), messageId: v.string() })),
    sValidator('query', v.partial(v.object({ to_contact: v.string(), to_channel: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
