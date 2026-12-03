import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatHandler = new Hono()
  .get('/chat/channels/:channelId', sValidator('param', type({ channelId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/chat/channels/:channelId',
    sValidator('param', type({ channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    sValidator('param', type({ channelId: 'string' })),
    sValidator('json', type({ name: type('string').describe('A new name for the channel.') })),
    sValidator('form', type({ name: type('string').describe('A new name for the channel.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    sValidator('param', type({ channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    sValidator('param', type({ channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    sValidator('param', type({ channelId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    sValidator(
      'query',
      type({
        'type?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    sValidator('param', type({ contactId: 'string' })),
    sValidator(
      'query',
      type({
        'query_presence_status?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
        'members?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({ email: type('string.email').describe("Member's email address.") })).array(),
          )
          .describe(
            'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the channel.'),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3')
          .describe(
            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', type({ userId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', type({ userId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    sValidator('param', type({ userId: 'string', channelId: 'string' })),
    sValidator('json', type({ name: type('string').describe('A new name for the channel.') })),
    sValidator('form', type({ name: type('string').describe('A new name for the channel.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', type({ userId: 'string', channelId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator('param', type({ userId: 'string', channelId: 'string' })),
    sValidator(
      'json',
      type({
        'members?': type(
          type({ email: type('string.email').describe('Email adress of the member.') }),
        )
          .array()
          .describe(
            'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        'members?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({ email: type('string.email').describe('Email adress of the member.') }),
            ).array(),
          )
          .describe(
            'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    sValidator('param', type({ userId: 'string', channelId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'to_contact?': 'string',
        'to_channel?': 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'next_page_token?': 'string',
        'include_deleted_and_edited_message?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    sValidator(
      'form',
      type({
        'at_items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'at_contact?': type('string').describe(
                  'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                ),
                'at_type?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2')
                  .describe(
                    'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  ),
                'end_position?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  ),
                'start_position?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  ),
              }),
            ).array(),
          )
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', type({ userId: 'string', messageId: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').describe('The edited message.'),
        'to_channel?': type('string').describe(
          "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
        ),
        'to_contact?': type('string').describe(
          'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'message?': type('string').describe('The edited message.'),
        'to_channel?': type('string').describe(
          "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
        ),
        'to_contact?': type('string').describe(
          'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    sValidator('param', type({ userId: 'string', messageId: 'string' })),
    sValidator('query', type({ 'to_contact?': 'string', 'to_channel?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
