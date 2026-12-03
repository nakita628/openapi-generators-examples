import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    sValidator(
      'json',
      type({
        name: type('string').describe('Provide a name to help identify the auto receptionist.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        name: type('string').describe('Provide a name to help identify the auto receptionist.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    sValidator('param', type({ autoReceptionistId: 'string' })),
    sValidator(
      'json',
      type({
        'extension_number?': type('number.integer').describe(
          'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Display name of the auto receptionist.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Display name of the auto receptionist.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', type({ autoReceptionistId: 'string' })),
    sValidator(
      'json',
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique Identifier of the Phone number.'),
            'number?': type('string').describe('Phone number in e164 format.'),
          }),
        )
          .array()
          .describe(
            'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_numbers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string').describe('Unique Identifier of the Phone number.'),
                'number?': type('string').describe('Phone number in e164 format.'),
              }),
            ).array(),
          )
          .describe(
            'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', type({ autoReceptionistId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    sValidator('param', type({ autoReceptionistId: 'string', phoneNumberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    sValidator(
      'query',
      type({
        'next_page_token?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    sValidator(
      'json',
      type({
        'block_type?': type("'inbound' | 'outbound'").describe(
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a comment to help you identify the blocked number or prefix.'),
        'match_type?': type("'phoneNumber' | 'prefix'").describe(
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        ),
        'phone_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'block_type?': type("'inbound' | 'outbound'").describe(
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a comment to help you identify the blocked number or prefix.'),
        'match_type?': type("'phoneNumber' | 'prefix'").describe(
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        ),
        'phone_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', type({ blockedListId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', type({ blockedListId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', type({ blockedListId: 'string' })),
    sValidator(
      'json',
      type({
        'block_type?': type("'inbound' | 'outbound'").describe(
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a comment to help you identify the blocked number or prefix.'),
        'match_type?': type("'phoneNumber' | 'prefix'").describe(
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        ),
        'phone_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'block_type?': type("'inbound' | 'outbound'").describe(
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a comment to help you identify the blocked number or prefix.'),
        'match_type?': type("'phoneNumber' | 'prefix'").describe(
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        ),
        'phone_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/byoc_numbers',
    sValidator(
      'json',
      type({
        carrier: type('string').describe('Name of the carrier.'),
        phone_numbers: type('string[]').describe(
          'Phone number(s) to be added to Zoom. The value should be in e164 format.',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        carrier: type('string').describe('Name of the carrier.'),
        phone_numbers: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Phone number(s) to be added to Zoom. The value should be in e164 format.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_logs',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'from?': 'string',
        'to?': 'string',
        'type?': 'string',
        'next_page_token?': 'string',
        'path?': 'string',
        'time_type?': "'startTime' | 'endTime'",
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    sValidator(
      'query',
      type({
        'next_page_token?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Description for the Call Queue.'),
        'extension_number?': type('number.integer').describe(
          'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
        ),
        'members?': type({
          'common_area_phone_ids?': type('string[]').describe(
            '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
          ),
          'users?': type(
            type({
              'email?': type('string.email').describe(
                'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
              ),
              'id?': type('string').describe(
                'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
              ),
            }),
          )
            .array()
            .describe(
              'Users object. Provide either the id (userId) field or the email address of the user.',
            ),
        }).describe(
          'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Name of the Call Queue.'),
        site_id: type('string').describe(
          'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Description for the Call Queue.'),
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
          ),
        'members?': type({
          'common_area_phone_ids?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe(
              '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
            ),
          'users?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'email?': type('string.email').describe(
                    'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                  ),
                  'id?': type('string').describe(
                    'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                  ),
                }),
              ).array(),
            )
            .describe(
              'Users object. Provide either the id (userId) field or the email address of the user.',
            ),
        }).describe(
          'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Name of the Call Queue.'),
        site_id: type('string').describe(
          'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId',
    sValidator('param', type({ callQueueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    sValidator('param', type({ callQueueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    sValidator('param', type({ callQueueId: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Description for the Call Queue.'),
        'extension_number?': type('number.integer').describe(
          'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Name of the Call Queue.'),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
        ),
        'status?': type("'active' | 'inactive'").describe(
          'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
        ),
        'timezone?': type('string').describe(
          '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Description for the Call Queue.'),
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Name of the Call Queue.'),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
        ),
        'status?': type("'active' | 'inactive'").describe(
          'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
        ),
        'timezone?': type('string').describe(
          '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    sValidator('param', type({ callQueueId: 'string' })),
    sValidator(
      'json',
      type({
        'member_id?': type('string').describe(
          'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'member_id?': type('string').describe(
          'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', type({ callQueueId: 'string' })),
    sValidator(
      'json',
      type({
        'members?': type({
          'common_area_phone_ids?': type('string[]').describe(
            'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
          ),
          'users?': type(
            type({
              'email?': type('string.email').describe('Email address of the user.'),
              'id?': type('string').describe('User ID: Unique Identifier of the user.'),
            }),
          ).array(),
        }).describe('A maximum of 10 members can be added at a time.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'members?': type({
          'common_area_phone_ids?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe(
              'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
            ),
          'users?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'email?': type('string.email').describe('Email address of the user.'),
                'id?': type('string').describe('User ID: Unique Identifier of the user.'),
              }),
            ).array(),
          ),
        }).describe('A maximum of 10 members can be added at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', type({ callQueueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    sValidator('param', type({ callQueueId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', type({ callQueueId: 'string' })),
    sValidator(
      'json',
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique Identifier of the phone number.'),
            'number?': type('string').describe('Phone number.'),
          }),
        )
          .array()
          .describe(
            'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_numbers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string').describe('Unique Identifier of the phone number.'),
                'number?': type('string').describe('Phone number.'),
              }),
            ).array(),
          )
          .describe(
            'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', type({ callQueueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    sValidator('param', type({ callQueueId: 'string', phoneNumberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    sValidator('param', type({ callQueueId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/calling_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone/common_area_phones',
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
    '/phone/common_area_phones',
    sValidator(
      'json',
      type({
        'description?': type('string').describe('Description for the common area phone.'),
        display_name: type('string').describe('Display name of the Common area phone.'),
        extension_number: type('number.integer').describe(
          'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
        ),
        mac_address: type('string').describe(
          'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
        ),
        'model?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        ),
        'time_zone?': type('string').describe(
          '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
        ),
        type: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', type({ commonAreaPhoneId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', type({ commonAreaPhoneId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', type({ commonAreaPhoneId: 'string' })),
    sValidator(
      'json',
      type({
        'display_name?': type('string').describe('Display name of the common area phone.'),
        'extension_number?': type('number.integer').describe(
          'Extension number of the phone. If site code is enabled, provide short extension number instead.',
        ),
        'mac_address?': type('string').describe(
          ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'display_name?': type('string').describe('Display name of the common area phone.'),
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Extension number of the phone. If site code is enabled, provide short extension number instead.',
          ),
        'mac_address?': type('string').describe(
          ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/company_number',
    sValidator(
      'json',
      type({
        'phone_number?': type('string').describe(
          'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_number?': type('string').describe(
          'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices',
    sValidator(
      'query',
      type({
        type: "'assigned' | 'unassigned'",
        'next_page_token?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    sValidator(
      'json',
      type({
        'assigned_to?': type('string').describe(
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        ),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name of the desk phone.'),
        mac_address: type('string')
          .and(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .describe(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
        'model?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Model name of the device.'),
        'type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer (brand) name of the device.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'assigned_to?': type('string').describe(
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        ),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name of the desk phone.'),
        mac_address: type('string')
          .and(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .describe(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
        'model?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Model name of the device.'),
        'type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer (brand) name of the device.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/devices/:deviceId', sValidator('param', type({ deviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/phone/devices/:deviceId', sValidator('param', type({ deviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone/devices/:deviceId',
    sValidator('param', type({ deviceId: 'string' })),
    sValidator(
      'json',
      type({
        'assigned_to?': type('string').describe(
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        ),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name of the desk phone.'),
        'mac_address?': type('string')
          .and(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .describe(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        'assigned_to?': type('string').describe(
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
        ),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name of the desk phone.'),
        'mac_address?': type('string')
          .and(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .describe(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs',
    sValidator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'site_id?': 'string',
        'quality_type?': 'string',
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
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    sValidator('param', type({ callId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    sValidator('param', type({ call_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    sValidator(
      'query',
      type({
        'next_page_token?': 'string',
        'type?': "'assigned' | 'unassigned' | 'all'",
        'extension_type?': "'user' | 'callQueue' | 'autoReceptionist' | 'commonAreaPhone'",
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'number_type?': "'toll' | 'tollfree'",
        'pending_numbers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/numbers/:numberId', sValidator('param', type({ numberId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone/numbers/:numberId',
    sValidator('param', type({ numberId: 'string' })),
    sValidator(
      'json',
      type({
        'capability?': type('string[]').describe(
          'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
        ),
        'display_name?': type('string').describe('Phone number display name.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'capability?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Phone number capability. Values: `outgoing` or `incoming`. Add one or both.'),
        'display_name?': type('string').describe('Phone number display name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
        'from?': 'string',
        'to?': 'string',
        'owner_type?': 'string',
        'recording_type?': 'string',
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    sValidator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'category_type?': 'string',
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
    '/phone/setting_templates',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    sValidator(
      'json',
      type({
        'description?': type('string').describe('A description of the template.'),
        name: type('string').describe('The name of the template.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
        ),
        type: type("'user' | 'group' | 'autoReceptionist' | 'commonarea' | 'interop'").describe(
          'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('A description of the template.'),
        name: type('string').describe('The name of the template.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
        ),
        type: type("'user' | 'group' | 'autoReceptionist' | 'commonarea' | 'interop'").describe(
          'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    sValidator('param', type({ templateId: 'string' })),
    sValidator('query', type({ 'custom_query_fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    sValidator('param', type({ templateId: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('The description of the template.'),
        'name?': type('string').describe('Specify the name of the template.'),
        'policy?': type({
          'ad_hoc_call_recording?': type({
            'enable?': type('boolean').describe(
              'Allow current extension to record and save calls in the cloud.',
            ),
            'recording_start_prompt?': type('boolean').describe(
              'Play a prompt to call participants when the recording has started.',
            ),
            'recording_transcription?': type('boolean').describe(
              'Allow call recording transcription.',
            ),
          }),
          'auto_call_recording?': type({
            'enable?': type('boolean').describe('Automatic call recording.'),
            'recording_calls?': type("'inbound' | 'outbound' | 'both'").describe(
              'Values: inbound, outbound, both.',
            ),
            'recording_start_prompt?': type('boolean').describe(
              'Play a prompt to call participants when the recording has started.',
            ),
            'recording_transcription?': type('boolean').describe(
              'Allow call recording transcription.',
            ),
          }),
          'sms?': type({
            'enable?': type('boolean').describe('Allow user to send and receive messages.'),
            'international_sms?': type('boolean').describe('Whether or not SMS is international.'),
          }),
          'voicemail?': type({
            'allow_transcription?': type('boolean').describe('Allow voicemail transcription.'),
            'enable?': type('boolean').describe(
              'Allow current extension to access, receive, or share voicemail.',
            ),
          }),
        }),
        'profile?': type({
          'area_code?': type('string').describe(
            'The area code from which the phone account was created.',
          ),
          'country?': type('string').describe(
            'Name of the country where the template was created.',
          ),
        }),
        'user_settings?': type({
          'audio_prompt_language?': type('string').describe(
            'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
          ),
          'block_calls_without_caller_id?': type('boolean').describe(
            'Block Calls without Caller ID.',
          ),
          'call_handling?': type({
            'business_hours?': type({
              'business_hour_action?': type('0 | 1 | 9 | 26 | 50').describe(
                'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
              ),
              'connect_to_operator?': type({
                'enable?': type('boolean').describe('Enable connect to operator.'),
                'id?': type('string').describe(
                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                ),
                'type?': type(
                  "'user' | 'zoomRoom' | 'commonAreaPhone' | 'autoReceptionist' | 'callQueue' | 'sharedLineGroup'",
                ).describe(
                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                ),
              }).describe(
                'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
              ),
              'custom_hours?': type(
                type({
                  'from?': type(
                    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                  ).describe('Values:<br> \nhh:mm'),
                  'to?': type(
                    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                  ).describe('Values:<br> \nhh:mm'),
                  'type?': type('1 | 2').describe(
                    'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                  ),
                  'weekday?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe('Values: 1-7 sun-sat'),
                }),
              ).array(),
              'ring_type?': type('0 | 1').describe(
                'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
              ),
              'ringing_duration?': type('15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60').describe(
                'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
              ),
              'type?': type('1 | 2').describe(
                'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
              ),
            }),
            'close_hours?': type({
              'close_hour_action?': type('0 | 1 | 9 | 26 | 50').describe(
                'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
              ),
              'connect_to_operator?': type({
                'enable?': type('boolean').describe('Enable connect to operator.'),
                'id?': type('string').describe(
                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                ),
                'type?': type(
                  "'user' | 'zoomRoom' | 'commonAreaPhone' | 'autoReceptionist' | 'callQueue' | 'sharedLineGroup'",
                ).describe(
                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                ),
              }).describe(
                'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
              ),
              'max_wait_time?': type('15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60').describe(
                'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
              ),
            }),
          }),
          'desk_phone?': type({ 'pin_code?': type('string').describe('Pin code.') }),
          'hold_music?': type("'default' | 'disable'").describe(
            'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('The description of the template.'),
        'name?': type('string').describe('Specify the name of the template.'),
        'policy?': type({
          'ad_hoc_call_recording?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow current extension to record and save calls in the cloud.'),
            'recording_start_prompt?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Play a prompt to call participants when the recording has started.'),
            'recording_transcription?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow call recording transcription.'),
          }),
          'auto_call_recording?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Automatic call recording.'),
            'recording_calls?': type("'inbound' | 'outbound' | 'both'").describe(
              'Values: inbound, outbound, both.',
            ),
            'recording_start_prompt?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Play a prompt to call participants when the recording has started.'),
            'recording_transcription?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow call recording transcription.'),
          }),
          'sms?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow user to send and receive messages.'),
            'international_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Whether or not SMS is international.'),
          }),
          'voicemail?': type({
            'allow_transcription?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow voicemail transcription.'),
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Allow current extension to access, receive, or share voicemail.'),
          }),
        }),
        'profile?': type({
          'area_code?': type('string').describe(
            'The area code from which the phone account was created.',
          ),
          'country?': type('string').describe(
            'Name of the country where the template was created.',
          ),
        }),
        'user_settings?': type({
          'audio_prompt_language?': type('string').describe(
            'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
          ),
          'block_calls_without_caller_id?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Block Calls without Caller ID.'),
          'call_handling?': type({
            'business_hours?': type({
              'business_hour_action?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1 | 9 | 26 | 50')
                .describe(
                  'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                ),
              'connect_to_operator?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Enable connect to operator.'),
                'id?': type('string').describe(
                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                ),
                'type?': type(
                  "'user' | 'zoomRoom' | 'commonAreaPhone' | 'autoReceptionist' | 'callQueue' | 'sharedLineGroup'",
                ).describe(
                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                ),
              }).describe(
                'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
              ),
              'custom_hours?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'from?': type(
                      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                    ).describe('Values:<br> \nhh:mm'),
                    'to?': type(
                      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                    ).describe('Values:<br> \nhh:mm'),
                    'type?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('1 | 2')
                      .describe('Values:<br>\n1-24 Hours,<br>\n2-customized hours'),
                    'weekday?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('1 | 2 | 3 | 4 | 5 | 6 | 7')
                      .describe('Values: 1-7 sun-sat'),
                  }),
                ).array(),
              ),
              'ring_type?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1')
                .describe('Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential'),
              'ringing_duration?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60')
                .describe(
                  'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                ),
              'type?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('1 | 2')
                .describe('Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours'),
            }),
            'close_hours?': type({
              'close_hour_action?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('0 | 1 | 9 | 26 | 50')
                .describe(
                  'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                ),
              'connect_to_operator?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Enable connect to operator.'),
                'id?': type('string').describe(
                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                ),
                'type?': type(
                  "'user' | 'zoomRoom' | 'commonAreaPhone' | 'autoReceptionist' | 'callQueue' | 'sharedLineGroup'",
                ).describe(
                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                ),
              }).describe(
                'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
              ),
              'max_wait_time?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60')
                .describe(
                  'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                ),
            }),
          }),
          'desk_phone?': type({ 'pin_code?': type('string').describe('Pin code.') }),
          'hold_music?': type("'default' | 'disable'").describe(
            'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups',
    sValidator(
      'query',
      type({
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
  .post(
    '/phone/shared_line_groups',
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a description for the shared line group.'),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Provide a name to help identify the shared line group.'),
        'extension_number?': type('number.integer').describe(
          'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a description for the shared line group.'),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Provide a name to help identify the shared line group.'),
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
          ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'display_name?': type('string').describe('Display Name of the Shared Line Group.'),
        'extension_number?': type('number.integer').describe(
          'Extension number assigned to the Shared Line Group.',
        ),
        'primary_number?': type({
          'id?': type('string').describe('Phone Number ID. Unique Identifier of the Phone Number.'),
          'number?': type('string').describe(
            'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
          ),
        }).describe(
          'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
        ),
        'status?': type("'active' | 'inactive'").describe('Status of the Shared Line Group.'),
        'timezone?': type('string').describe(
          'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'display_name?': type('string').describe('Display Name of the Shared Line Group.'),
        'extension_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Extension number assigned to the Shared Line Group.'),
        'primary_number?': type({
          'id?': type('string').describe('Phone Number ID. Unique Identifier of the Phone Number.'),
          'number?': type('string').describe(
            'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
          ),
        }).describe(
          'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
        ),
        'status?': type("'active' | 'inactive'").describe('Status of the Shared Line Group.'),
        'timezone?': type('string').describe(
          'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'members?': type({
          'common_area_phone_ids?': type('string[]').describe(
            'Unique identifier(s) of the Common Area Phone. ',
          ),
          'users?': type(
            type({
              'email?': type('string').describe('Email address of the user.'),
              'id?': type('string').describe('Unique identifier of the user.'),
            }),
          )
            .array()
            .describe('Zoom Phone users on the account.'),
        }).describe(
          'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'members?': type({
          'common_area_phone_ids?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Unique identifier(s) of the Common Area Phone. '),
          'users?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'email?': type('string').describe('Email address of the user.'),
                  'id?': type('string').describe('Unique identifier of the user.'),
                }),
              ).array(),
            )
            .describe('Zoom Phone users on the account.'),
        }).describe(
          'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    sValidator('param', type({ sharedLineGroupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    sValidator('param', type({ sharedLineGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique Identifier of the phone number.'),
            'number?': type('string').describe('Phone number.'),
          }),
        )
          .array()
          .describe('Phone number(s) to be assigned to the Shared Line Group.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_numbers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string').describe('Unique Identifier of the phone number.'),
                'number?': type('string').describe('Phone number.'),
              }),
            ).array(),
          )
          .describe('Phone number(s) to be assigned to the Shared Line Group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    sValidator('param', type({ sharedLineGroupId: 'string', phoneNumberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    sValidator(
      'query',
      type({
        'next_page_token?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
    sValidator(
      'query',
      type({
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
  .post(
    '/phone/sites',
    sValidator(
      'json',
      type({
        auto_receptionist_name: type('string').describe(
          'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        ),
        'default_emergency_address?': type({
          address_line1: type('string').describe(
            'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
          ),
          'address_line2?': type('string').describe(
            'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
          ),
          city: type('string').describe(
            'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
          country: type('string')
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
            .describe(
              "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            ),
          state_code: type('string').describe(
            'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
          zip: type('string').describe(
            'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the Site.'),
        'short_extension?': type({
          'length?': type('number.integer').describe(
            'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
          ),
        }).describe('Short extension of the phone site.'),
        'site_code?': type('number.integer').describe(
          'Identifier for a site. If site code is enabled, this field is required.\n\n',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        auto_receptionist_name: type('string').describe(
          'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        ),
        'default_emergency_address?': type({
          address_line1: type('string').describe(
            'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
          ),
          'address_line2?': type('string').describe(
            'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
          ),
          city: type('string').describe(
            'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
          country: type('string')
            .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
            .describe(
              "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            ),
          state_code: type('string').describe(
            'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
          zip: type('string').describe(
            'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
          ),
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the Site.'),
        'short_extension?': type({
          'length?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
            ),
        }).describe('Short extension of the phone site.'),
        'site_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Identifier for a site. If site code is enabled, this field is required.\n\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/sites/:siteId', sValidator('param', type({ siteId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/phone/sites/:siteId',
    sValidator('param', type({ siteId: 'string' })),
    sValidator('query', type({ transfer_site_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the site.'),
        'site_code?': type('number.integer').describe(
          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'name?': type('string').describe('Name of the site.'),
        'site_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users',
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
        'site_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'extension_number?': type('string').describe(
          'The extension number of the user. The number must be complete (i.e. site number + short extension).',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'extension_number?': type('string').describe(
          'The extension number of the user. The number must be complete (i.e. site number + short extension).',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/call_logs',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'all' | 'missed'",
        'next_page_token?': 'string',
        'phone_number?': 'string',
        'time_type?': "'startTime' | 'endTime'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    sValidator('param', type({ userId: 'string', callLogId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'calling_plans?': type(
          type({
            'type?': type('string').describe(
              '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
            ),
          }),
        ).array(),
      }),
    ),
    sValidator(
      'form',
      type({
        'calling_plans?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'type?': type('string').describe(
                '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
              ),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    sValidator('param', type({ userId: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('ID for phone number'),
            'number?': type('string').describe('Phone number in E164 format.'),
          }),
        ).array(),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_numbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string').describe('ID for phone number'),
              'number?': type('string').describe('Phone number in E164 format.'),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    sValidator('param', type({ userId: 'string', phoneNumberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/users/:userId/settings', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', type({ userId: 'string', settingType: 'string' })),
    sValidator(
      'json',
      type({
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'Specify the user ID of a user with whom to share voicemail access permissions. ',
          ),
          'delete?': type('boolean').describe(
            'Specifies whether the user has delete permissions. The default is **false**.',
          ),
          'download?': type('boolean').describe(
            'Specifies whether the user has download permissions. The default is **false**.',
          ),
        }).describe('Update the voicemail setting.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'Specify the user ID of a user with whom to share voicemail access permissions. ',
          ),
          'delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Specifies whether the user has delete permissions. The default is **false**.',
            ),
          'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Specifies whether the user has download permissions. The default is **false**.',
            ),
        }).describe('Update the voicemail setting.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', type({ userId: 'string', settingType: 'string' })),
    sValidator('query', type({ shared_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', type({ settingType: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'Specify the user ID of the user whose voicemail permissions need to be updated.',
          ),
          'delete?': type('boolean').describe(
            'Specify whether the user has delete permissions. The default is **false**.',
          ),
          'download?': type('boolean').describe(
            'Specify whether the user has download permissions. The default is **false**.',
          ),
          'shared_id?': type('string').describe('\nSpecify the ID of the voicemail.'),
        }).describe('Update the voicemail setting.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'Specify the user ID of the user whose voicemail permissions need to be updated.',
          ),
          'delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Specify whether the user has delete permissions. The default is **false**.'),
          'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Specify whether the user has download permissions. The default is **false**.',
            ),
          'shared_id?': type('string').describe('\nSpecify the ID of the voicemail.'),
        }).describe('Update the voicemail setting.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'status?': "'all' | 'read' | 'unread'",
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    sValidator('param', type({ voicemailId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
