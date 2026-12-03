import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Provide a name to help identify the auto receptionist.',
        }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.String({
          description: 'Provide a name to help identify the auto receptionist.',
        }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    tbValidator('param', Type.Object({ autoReceptionistId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        extension_number: Type.Optional(
          Type.Integer({
            description:
              'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
          }),
        ),
        name: Type.Optional(
          Type.String({ maxLength: 32, description: 'Display name of the auto receptionist.' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        extension_number: Type.Optional(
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
        name: Type.Optional(
          Type.String({ maxLength: 32, description: 'Display name of the auto receptionist.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    tbValidator('param', Type.Object({ autoReceptionistId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the Phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number in e164 format.' })),
            }),
            {
              description:
                'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the Phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number in e164 format.' })),
            }),
            {
              description:
                'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    tbValidator('param', Type.Object({ autoReceptionistId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    tbValidator(
      'param',
      Type.Object({ autoReceptionistId: Type.String(), phoneNumberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    tbValidator(
      'query',
      Type.Object({
        next_page_token: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    tbValidator(
      'json',
      Type.Object({
        block_type: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          }),
        ),
        comment: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          }),
        ),
        match_type: Type.Optional(
          Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          }),
        ),
        phone_number: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        block_type: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          }),
        ),
        comment: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          }),
        ),
        match_type: Type.Optional(
          Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          }),
        ),
        phone_number: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    tbValidator('param', Type.Object({ blockedListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    tbValidator('param', Type.Object({ blockedListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    tbValidator('param', Type.Object({ blockedListId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        block_type: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          }),
        ),
        comment: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          }),
        ),
        match_type: Type.Optional(
          Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          }),
        ),
        phone_number: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        block_type: Type.Optional(
          Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          }),
        ),
        comment: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          }),
        ),
        match_type: Type.Optional(
          Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          }),
        ),
        phone_number: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/byoc_numbers',
    tbValidator(
      'json',
      Type.Object({
        carrier: Type.String({ description: 'Name of the carrier.' }),
        phone_numbers: Type.Array(Type.String(), {
          description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
        }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        carrier: Type.String({ description: 'Name of the carrier.' }),
        phone_numbers: Type.Array(Type.String(), {
          description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
        }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_logs',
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
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        next_page_token: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        time_type: Type.Optional(
          Type.Union([Type.Literal('startTime'), Type.Literal('endTime')], {
            default: 'startTime',
          }),
        ),
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    tbValidator(
      'query',
      Type.Object({
        next_page_token: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
        ),
        extension_number: Type.Optional(
          Type.Integer({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
          }),
        ),
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description:
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description:
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Users object. Provide either the id (userId) field or the email address of the user.',
                  },
                ),
              ),
            },
            {
              description:
                'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            },
          ),
        ),
        name: Type.String({ minLength: 1, maxLength: 32, description: 'Name of the Call Queue.' }),
        site_id: Type.String({
          description:
            'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
        ),
        extension_number: Type.Optional(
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
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description:
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description:
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                  }),
                  {
                    description:
                      'Users object. Provide either the id (userId) field or the email address of the user.',
                  },
                ),
              ),
            },
            {
              description:
                'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            },
          ),
        ),
        name: Type.String({ minLength: 1, maxLength: 32, description: 'Name of the Call Queue.' }),
        site_id: Type.String({
          description:
            'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
        ),
        extension_number: Type.Optional(
          Type.Integer({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
          }),
        ),
        name: Type.Optional(Type.String({ maxLength: 32, description: 'Name of the Call Queue.' })),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
          }),
        ),
        timezone: Type.Optional(
          Type.String({
            description:
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
        ),
        extension_number: Type.Optional(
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
        name: Type.Optional(Type.String({ maxLength: 32, description: 'Name of the Call Queue.' })),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
          }),
        ),
        timezone: Type.Optional(
          Type.String({
            description:
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        member_id: Type.Optional(
          Type.String({
            description:
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        member_id: Type.Optional(
          Type.String({
            description:
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({ format: 'email', description: 'Email address of the user.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'User ID: Unique Identifier of the user.' }),
                    ),
                  }),
                ),
              ),
            },
            { description: 'A maximum of 10 members can be added at a time.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({ format: 'email', description: 'Email address of the user.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'User ID: Unique Identifier of the user.' }),
                    ),
                  }),
                ),
              ),
            },
            { description: 'A maximum of 10 members can be added at a time.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    tbValidator('param', Type.Object({ callQueueId: Type.String(), memberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number.' })),
            }),
            {
              description:
                'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number.' })),
            }),
            {
              description:
                'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    tbValidator('param', Type.Object({ callQueueId: Type.String(), phoneNumberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    tbValidator('param', Type.Object({ callQueueId: Type.String() })),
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
        next_page_token: Type.Optional(Type.String()),
        from: Type.Optional(Type.String({ format: 'date' })),
        to: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/calling_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone/common_area_phones',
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
    '/phone/common_area_phones',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'Description for the common area phone.' }),
        ),
        display_name: Type.String({ description: 'Display name of the Common area phone.' }),
        extension_number: Type.Integer({
          description:
            'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
        }),
        mac_address: Type.String({
          description:
            'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
        }),
        model: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
        ),
        time_zone: Type.Optional(
          Type.String({
            description:
              '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
          }),
        ),
        type: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    tbValidator('param', Type.Object({ commonAreaPhoneId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    tbValidator('param', Type.Object({ commonAreaPhoneId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    tbValidator('param', Type.Object({ commonAreaPhoneId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        display_name: Type.Optional(
          Type.String({ description: 'Display name of the common area phone.' }),
        ),
        extension_number: Type.Optional(
          Type.Integer({
            description:
              'Extension number of the phone. If site code is enabled, provide short extension number instead.',
          }),
        ),
        mac_address: Type.Optional(
          Type.String({
            description:
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        display_name: Type.Optional(
          Type.String({ description: 'Display name of the common area phone.' }),
        ),
        extension_number: Type.Optional(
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
        mac_address: Type.Optional(
          Type.String({
            description:
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/company_number',
    tbValidator(
      'json',
      Type.Object({
        phone_number: Type.Optional(
          Type.String({
            description:
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        phone_number: Type.Optional(
          Type.String({
            description:
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([Type.Literal('assigned'), Type.Literal('unassigned')]),
        next_page_token: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    tbValidator(
      'json',
      Type.Object({
        assigned_to: Type.Optional(
          Type.String({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          }),
        ),
        display_name: Type.String({
          maxLength: 255,
          description: 'Display name of the desk phone.',
        }),
        mac_address: Type.String({
          pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
          description:
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
        }),
        model: Type.Optional(
          Type.String({ maxLength: 50, description: 'Model name of the device.' }),
        ),
        type: Type.Optional(
          Type.String({ maxLength: 50, description: 'Manufacturer (brand) name of the device.' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        assigned_to: Type.Optional(
          Type.String({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          }),
        ),
        display_name: Type.String({
          maxLength: 255,
          description: 'Display name of the desk phone.',
        }),
        mac_address: Type.String({
          pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
          description:
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
        }),
        model: Type.Optional(
          Type.String({ maxLength: 50, description: 'Model name of the device.' }),
        ),
        type: Type.Optional(
          Type.String({ maxLength: 50, description: 'Manufacturer (brand) name of the device.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/devices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/devices/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        assigned_to: Type.Optional(
          Type.String({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          }),
        ),
        display_name: Type.Optional(
          Type.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
        ),
        mac_address: Type.Optional(
          Type.String({
            pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        assigned_to: Type.Optional(
          Type.String({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          }),
        ),
        display_name: Type.Optional(
          Type.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
        ),
        mac_address: Type.Optional(
          Type.String({
            pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        quality_type: Type.Optional(Type.String()),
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
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    tbValidator('param', Type.Object({ callId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    tbValidator('param', Type.Object({ call_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    tbValidator(
      'query',
      Type.Object({
        next_page_token: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([Type.Literal('assigned'), Type.Literal('unassigned'), Type.Literal('all')]),
        ),
        extension_type: Type.Optional(
          Type.Union([
            Type.Literal('user'),
            Type.Literal('callQueue'),
            Type.Literal('autoReceptionist'),
            Type.Literal('commonAreaPhone'),
          ]),
        ),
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
        number_type: Type.Optional(Type.Union([Type.Literal('toll'), Type.Literal('tollfree')])),
        pending_numbers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers/:numberId',
    tbValidator('param', Type.Object({ numberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/numbers/:numberId',
    tbValidator('param', Type.Object({ numberId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        capability: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
          }),
        ),
        display_name: Type.Optional(Type.String({ description: 'Phone number display name.' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        capability: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
          }),
        ),
        display_name: Type.Optional(Type.String({ description: 'Phone number display name.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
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
        next_page_token: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        owner_type: Type.Optional(Type.String({ default: 'all' })),
        recording_type: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String({ default: 'All sites' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        category_type: Type.Optional(Type.String({ default: 'all' })),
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
    '/phone/setting_templates',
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
        next_page_token: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'A description of the template.' })),
        name: Type.String({ description: 'The name of the template.' }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('user'),
            Type.Literal('group'),
            Type.Literal('autoReceptionist'),
            Type.Literal('commonarea'),
            Type.Literal('interop'),
          ],
          {
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          },
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'A description of the template.' })),
        name: Type.String({ description: 'The name of the template.' }),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('user'),
            Type.Literal('group'),
            Type.Literal('autoReceptionist'),
            Type.Literal('commonarea'),
            Type.Literal('interop'),
          ],
          {
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    tbValidator('param', Type.Object({ templateId: Type.String() })),
    tbValidator('query', Type.Object({ custom_query_fields: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    tbValidator('param', Type.Object({ templateId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'The description of the template.' }),
        ),
        name: Type.Optional(Type.String({ description: 'Specify the name of the template.' })),
        policy: Type.Optional(
          Type.Object({
            ad_hoc_call_recording: Type.Optional(
              Type.Object({
                enable: Type.Optional(
                  Type.Boolean({
                    description: 'Allow current extension to record and save calls in the cloud.',
                  }),
                ),
                recording_start_prompt: Type.Optional(
                  Type.Boolean({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  }),
                ),
                recording_transcription: Type.Optional(
                  Type.Boolean({ description: 'Allow call recording transcription.' }),
                ),
              }),
            ),
            auto_call_recording: Type.Optional(
              Type.Object({
                enable: Type.Optional(Type.Boolean({ description: 'Automatic call recording.' })),
                recording_calls: Type.Optional(
                  Type.Union(
                    [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
                    { description: 'Values: inbound, outbound, both.' },
                  ),
                ),
                recording_start_prompt: Type.Optional(
                  Type.Boolean({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  }),
                ),
                recording_transcription: Type.Optional(
                  Type.Boolean({ description: 'Allow call recording transcription.' }),
                ),
              }),
            ),
            sms: Type.Optional(
              Type.Object({
                enable: Type.Optional(
                  Type.Boolean({ description: 'Allow user to send and receive messages.' }),
                ),
                international_sms: Type.Optional(
                  Type.Boolean({ description: 'Whether or not SMS is international.' }),
                ),
              }),
            ),
            voicemail: Type.Optional(
              Type.Object({
                allow_transcription: Type.Optional(
                  Type.Boolean({ description: 'Allow voicemail transcription.' }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description: 'Allow current extension to access, receive, or share voicemail.',
                  }),
                ),
              }),
            ),
          }),
        ),
        profile: Type.Optional(
          Type.Object({
            area_code: Type.Optional(
              Type.String({
                description: 'The area code from which the phone account was created.',
              }),
            ),
            country: Type.Optional(
              Type.String({ description: 'Name of the country where the template was created.' }),
            ),
          }),
        ),
        user_settings: Type.Optional(
          Type.Object({
            audio_prompt_language: Type.Optional(
              Type.String({
                description:
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              }),
            ),
            block_calls_without_caller_id: Type.Optional(
              Type.Boolean({ description: 'Block Calls without Caller ID.' }),
            ),
            call_handling: Type.Optional(
              Type.Object({
                business_hours: Type.Optional(
                  Type.Object({
                    business_hour_action: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(0),
                          Type.Literal(1),
                          Type.Literal(9),
                          Type.Literal(26),
                          Type.Literal(50),
                        ],
                        {
                          description:
                            'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        },
                      ),
                    ),
                    connect_to_operator: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({ description: 'Enable connect to operator.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('zoomRoom'),
                                Type.Literal('commonAreaPhone'),
                                Type.Literal('autoReceptionist'),
                                Type.Literal('callQueue'),
                                Type.Literal('sharedLineGroup'),
                              ],
                              {
                                description:
                                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        },
                      ),
                    ),
                    custom_hours: Type.Optional(
                      Type.Array(
                        Type.Object({
                          from: Type.Optional(
                            Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                          ),
                          to: Type.Optional(
                            Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                            }),
                          ),
                          weekday: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(1),
                                Type.Literal(2),
                                Type.Literal(3),
                                Type.Literal(4),
                                Type.Literal(5),
                                Type.Literal(6),
                                Type.Literal(7),
                              ],
                              { description: 'Values: 1-7 sun-sat' },
                            ),
                          ),
                        }),
                      ),
                    ),
                    ring_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1)], {
                        description:
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      }),
                    ),
                    ringing_duration: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(15),
                          Type.Literal(20),
                          Type.Literal(25),
                          Type.Literal(30),
                          Type.Literal(35),
                          Type.Literal(40),
                          Type.Literal(45),
                          Type.Literal(50),
                          Type.Literal(55),
                          Type.Literal(60),
                        ],
                        {
                          description:
                            'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2)], {
                        description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                      }),
                    ),
                  }),
                ),
                close_hours: Type.Optional(
                  Type.Object({
                    close_hour_action: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(0),
                          Type.Literal(1),
                          Type.Literal(9),
                          Type.Literal(26),
                          Type.Literal(50),
                        ],
                        {
                          description:
                            'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        },
                      ),
                    ),
                    connect_to_operator: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Type.Boolean({ description: 'Enable connect to operator.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('zoomRoom'),
                                Type.Literal('commonAreaPhone'),
                                Type.Literal('autoReceptionist'),
                                Type.Literal('callQueue'),
                                Type.Literal('sharedLineGroup'),
                              ],
                              {
                                description:
                                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        },
                      ),
                    ),
                    max_wait_time: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(15),
                          Type.Literal(20),
                          Type.Literal(25),
                          Type.Literal(30),
                          Type.Literal(35),
                          Type.Literal(40),
                          Type.Literal(45),
                          Type.Literal(50),
                          Type.Literal(55),
                          Type.Literal(60),
                        ],
                        {
                          description:
                            'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        },
                      ),
                    ),
                  }),
                ),
              }),
            ),
            desk_phone: Type.Optional(
              Type.Object({ pin_code: Type.Optional(Type.String({ description: 'Pin code.' })) }),
            ),
            hold_music: Type.Optional(
              Type.Union([Type.Literal('default'), Type.Literal('disable')], {
                description:
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              }),
            ),
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'The description of the template.' }),
        ),
        name: Type.Optional(Type.String({ description: 'Specify the name of the template.' })),
        policy: Type.Optional(
          Type.Object({
            ad_hoc_call_recording: Type.Optional(
              Type.Object({
                enable: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                recording_start_prompt: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                recording_transcription: Type.Optional(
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
            auto_call_recording: Type.Optional(
              Type.Object({
                enable: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                recording_calls: Type.Optional(
                  Type.Union(
                    [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
                    { description: 'Values: inbound, outbound, both.' },
                  ),
                ),
                recording_start_prompt: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                recording_transcription: Type.Optional(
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
            sms: Type.Optional(
              Type.Object({
                enable: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                international_sms: Type.Optional(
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
            voicemail: Type.Optional(
              Type.Object({
                allow_transcription: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                enable: Type.Optional(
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
          }),
        ),
        profile: Type.Optional(
          Type.Object({
            area_code: Type.Optional(
              Type.String({
                description: 'The area code from which the phone account was created.',
              }),
            ),
            country: Type.Optional(
              Type.String({ description: 'Name of the country where the template was created.' }),
            ),
          }),
        ),
        user_settings: Type.Optional(
          Type.Object({
            audio_prompt_language: Type.Optional(
              Type.String({
                description:
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              }),
            ),
            block_calls_without_caller_id: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            call_handling: Type.Optional(
              Type.Object({
                business_hours: Type.Optional(
                  Type.Object({
                    business_hour_action: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(0),
                          Type.Literal(1),
                          Type.Literal(9),
                          Type.Literal(26),
                          Type.Literal(50),
                        ],
                        {
                          description:
                            'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        },
                      ),
                    ),
                    connect_to_operator: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('zoomRoom'),
                                Type.Literal('commonAreaPhone'),
                                Type.Literal('autoReceptionist'),
                                Type.Literal('callQueue'),
                                Type.Literal('sharedLineGroup'),
                              ],
                              {
                                description:
                                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        },
                      ),
                    ),
                    custom_hours: Type.Optional(
                      Type.Array(
                        Type.Object({
                          from: Type.Optional(
                            Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                          ),
                          to: Type.Optional(
                            Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                            }),
                          ),
                          weekday: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal(1),
                                Type.Literal(2),
                                Type.Literal(3),
                                Type.Literal(4),
                                Type.Literal(5),
                                Type.Literal(6),
                                Type.Literal(7),
                              ],
                              { description: 'Values: 1-7 sun-sat' },
                            ),
                          ),
                        }),
                      ),
                    ),
                    ring_type: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1)], {
                        description:
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      }),
                    ),
                    ringing_duration: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(15),
                          Type.Literal(20),
                          Type.Literal(25),
                          Type.Literal(30),
                          Type.Literal(35),
                          Type.Literal(40),
                          Type.Literal(45),
                          Type.Literal(50),
                          Type.Literal(55),
                          Type.Literal(60),
                        ],
                        {
                          description:
                            'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.Union([Type.Literal(1), Type.Literal(2)], {
                        description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                      }),
                    ),
                  }),
                ),
                close_hours: Type.Optional(
                  Type.Object({
                    close_hour_action: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(0),
                          Type.Literal(1),
                          Type.Literal(9),
                          Type.Literal(26),
                          Type.Literal(50),
                        ],
                        {
                          description:
                            'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        },
                      ),
                    ),
                    connect_to_operator: Type.Optional(
                      Type.Object(
                        {
                          enable: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('zoomRoom'),
                                Type.Literal('commonAreaPhone'),
                                Type.Literal('autoReceptionist'),
                                Type.Literal('callQueue'),
                                Type.Literal('sharedLineGroup'),
                              ],
                              {
                                description:
                                  'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        },
                      ),
                    ),
                    max_wait_time: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(15),
                          Type.Literal(20),
                          Type.Literal(25),
                          Type.Literal(30),
                          Type.Literal(35),
                          Type.Literal(40),
                          Type.Literal(45),
                          Type.Literal(50),
                          Type.Literal(55),
                          Type.Literal(60),
                        ],
                        {
                          description:
                            'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        },
                      ),
                    ),
                  }),
                ),
              }),
            ),
            desk_phone: Type.Optional(
              Type.Object({ pin_code: Type.Optional(Type.String({ description: 'Pin code.' })) }),
            ),
            hold_music: Type.Optional(
              Type.Union([Type.Literal('default'), Type.Literal('disable')], {
                description:
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups',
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
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a description for the shared line group.',
          }),
        ),
        display_name: Type.String({
          maxLength: 200,
          description: 'Provide a name to help identify the shared line group.',
        }),
        extension_number: Type.Optional(
          Type.Integer({
            description:
              'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Provide a description for the shared line group.',
          }),
        ),
        display_name: Type.String({
          maxLength: 200,
          description: 'Provide a name to help identify the shared line group.',
        }),
        extension_number: Type.Optional(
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
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        display_name: Type.Optional(
          Type.String({ description: 'Display Name of the Shared Line Group.' }),
        ),
        extension_number: Type.Optional(
          Type.Integer({ description: 'Extension number assigned to the Shared Line Group.' }),
        ),
        primary_number: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                }),
              ),
              number: Type.Optional(
                Type.String({
                  description:
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                }),
              ),
            },
            {
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            },
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'Status of the Shared Line Group.',
          }),
        ),
        timezone: Type.Optional(
          Type.String({
            description:
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        display_name: Type.Optional(
          Type.String({ description: 'Display Name of the Shared Line Group.' }),
        ),
        extension_number: Type.Optional(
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
        primary_number: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                }),
              ),
              number: Type.Optional(
                Type.String({
                  description:
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                }),
              ),
            },
            {
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            },
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
            description: 'Status of the Shared Line Group.',
          }),
        ),
        timezone: Type.Optional(
          Type.String({
            description:
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Unique identifier(s) of the Common Area Phone. ',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({ description: 'Email address of the user.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the user.' }),
                    ),
                  }),
                  { description: 'Zoom Phone users on the account.' },
                ),
              ),
            },
            {
              description:
                'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        members: Type.Optional(
          Type.Object(
            {
              common_area_phone_ids: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Unique identifier(s) of the Common Area Phone. ',
                }),
              ),
              users: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({ description: 'Email address of the user.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the user.' }),
                    ),
                  }),
                  { description: 'Zoom Phone users on the account.' },
                ),
              ),
            },
            {
              description:
                'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({ sharedLineGroupId: Type.String(), memberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    tbValidator('param', Type.Object({ sharedLineGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number.' })),
            }),
            { description: 'Phone number(s) to be assigned to the Shared Line Group.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({ description: 'Unique Identifier of the phone number.' }),
              ),
              number: Type.Optional(Type.String({ description: 'Phone number.' })),
            }),
            { description: 'Phone number(s) to be assigned to the Shared Line Group.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    tbValidator(
      'param',
      Type.Object({ sharedLineGroupId: Type.String(), phoneNumberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    tbValidator(
      'query',
      Type.Object({
        next_page_token: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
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
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/sites',
    tbValidator(
      'json',
      Type.Object({
        auto_receptionist_name: Type.String({
          description:
            'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        }),
        default_emergency_address: Type.Optional(
          Type.Object({
            address_line1: Type.String({
              description:
                'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
            }),
            address_line2: Type.Optional(
              Type.String({
                description:
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
              }),
            ),
            city: Type.String({
              description:
                'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
            country: Type.String({
              minLength: 2,
              maxLength: 2,
              description:
                "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            }),
            state_code: Type.String({
              description:
                'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
            zip: Type.String({
              description:
                'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
          }),
        ),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Name of the Site.' }),
        short_extension: Type.Optional(
          Type.Object(
            {
              length: Type.Optional(
                Type.Integer({
                  description:
                    'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
                  default: 3,
                }),
              ),
            },
            { description: 'Short extension of the phone site.' },
          ),
        ),
        site_code: Type.Optional(
          Type.Integer({
            description:
              'Identifier for a site. If site code is enabled, this field is required.\n\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        auto_receptionist_name: Type.String({
          description:
            'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
        }),
        default_emergency_address: Type.Optional(
          Type.Object({
            address_line1: Type.String({
              description:
                'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
            }),
            address_line2: Type.Optional(
              Type.String({
                description:
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
              }),
            ),
            city: Type.String({
              description:
                'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
            country: Type.String({
              minLength: 2,
              maxLength: 2,
              description:
                "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
            }),
            state_code: Type.String({
              description:
                'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
            zip: Type.String({
              description:
                'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
            }),
          }),
        ),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Name of the Site.' }),
        short_extension: Type.Optional(
          Type.Object(
            {
              length: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            { description: 'Short extension of the phone site.' },
          ),
        ),
        site_code: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites/:siteId',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/sites/:siteId',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator('query', Type.Object({ transfer_site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Name of the site.' })),
        site_code: Type.Optional(
          Type.Integer({
            description:
              '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Name of the site.' })),
        site_code: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users',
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
        site_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        extension_number: Type.Optional(
          Type.String({
            description:
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        extension_number: Type.Optional(
          Type.String({
            description:
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
          }),
        ),
        site_id: Type.Optional(
          Type.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/call_logs',
    tbValidator('param', Type.Object({ userId: Type.String() })),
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
        from: Type.String({ format: 'date' }),
        to: Type.String({ format: 'date' }),
        type: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('missed')])),
        next_page_token: Type.Optional(Type.String()),
        phone_number: Type.Optional(Type.String()),
        time_type: Type.Optional(
          Type.Union([Type.Literal('startTime'), Type.Literal('endTime')], {
            default: 'startTime',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    tbValidator('param', Type.Object({ userId: Type.String(), callLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        calling_plans: Type.Optional(
          Type.Array(
            Type.Object({
              type: Type.Optional(
                Type.String({
                  description:
                    '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        calling_plans: Type.Optional(
          Type.Array(
            Type.Object({
              type: Type.Optional(
                Type.String({
                  description:
                    '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    tbValidator('param', Type.Object({ userId: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String({ description: 'ID for phone number' })),
              number: Type.Optional(Type.String({ description: 'Phone number in E164 format.' })),
            }),
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String({ description: 'ID for phone number' })),
              number: Type.Optional(Type.String({ description: 'Phone number in E164 format.' })),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    tbValidator('param', Type.Object({ userId: Type.String(), phoneNumberId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    tbValidator('param', Type.Object({ userId: Type.String() })),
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
        next_page_token: Type.Optional(Type.String()),
        from: Type.Optional(Type.String({ format: 'date' })),
        to: Type.String({ format: 'date' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/settings',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    tbValidator('param', Type.Object({ userId: Type.String(), settingType: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        voice_mail: Type.Optional(
          Type.Object(
            {
              access_user_id: Type.Optional(
                Type.String({
                  description:
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                }),
              ),
              delete: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Specifies whether the user has download permissions. The default is **false**.',
                }),
              ),
            },
            { description: 'Update the voicemail setting.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        voice_mail: Type.Optional(
          Type.Object(
            {
              access_user_id: Type.Optional(
                Type.String({
                  description:
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                }),
              ),
              delete: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              download: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
            },
            { description: 'Update the voicemail setting.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    tbValidator('param', Type.Object({ userId: Type.String(), settingType: Type.String() })),
    tbValidator('query', Type.Object({ shared_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    tbValidator('param', Type.Object({ settingType: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        voice_mail: Type.Optional(
          Type.Object(
            {
              access_user_id: Type.Optional(
                Type.String({
                  description:
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                }),
              ),
              delete: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether the user has download permissions. The default is **false**.',
                }),
              ),
              shared_id: Type.Optional(
                Type.String({ description: '\nSpecify the ID of the voicemail.' }),
              ),
            },
            { description: 'Update the voicemail setting.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        voice_mail: Type.Optional(
          Type.Object(
            {
              access_user_id: Type.Optional(
                Type.String({
                  description:
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                }),
              ),
              delete: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              download: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              shared_id: Type.Optional(
                Type.String({ description: '\nSpecify the ID of the voicemail.' }),
              ),
            },
            { description: 'Update the voicemail setting.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    tbValidator('param', Type.Object({ userId: Type.String() })),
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
        status: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('read'), Type.Literal('unread')], {
            default: 'all',
          }),
        ),
        next_page_token: Type.Optional(Type.String()),
        from: Type.Optional(Type.String({ format: 'date' })),
        to: Type.String({ format: 'date' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    tbValidator('param', Type.Object({ voicemailId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
