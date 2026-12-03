import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'Provide a name to help identify the auto receptionist.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({ description: 'Provide a name to help identify the auto receptionist.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    sValidator('param', z.object({ autoReceptionistId: z.string() })),
    sValidator(
      'json',
      z.object({
        extension_number: z
          .int()
          .meta({
            description:
              'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(32)
          .meta({ description: 'Display name of the auto receptionist.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(32)
          .meta({ description: 'Display name of the auto receptionist.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', z.object({ autoReceptionistId: z.string() })),
    sValidator(
      'json',
      z.object({
        phone_numbers: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'Unique Identifier of the Phone number.' })
                .exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number in e164 format.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'Unique Identifier of the Phone number.' })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({ description: 'Phone number in e164 format.' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', z.object({ autoReceptionistId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    sValidator('param', z.object({ autoReceptionistId: z.string(), phoneNumberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    sValidator(
      'query',
      z.object({
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    sValidator(
      'json',
      z.object({
        block_type: z
          .enum(['inbound', 'outbound'])
          .meta({
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          })
          .exactOptional(),
        match_type: z
          .enum(['phoneNumber', 'prefix'])
          .meta({
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          })
          .exactOptional(),
        phone_number: z
          .string()
          .max(50)
          .meta({
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        block_type: z
          .enum(['inbound', 'outbound'])
          .meta({
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          })
          .exactOptional(),
        match_type: z
          .enum(['phoneNumber', 'prefix'])
          .meta({
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          })
          .exactOptional(),
        phone_number: z
          .string()
          .max(50)
          .meta({
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', z.object({ blockedListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', z.object({ blockedListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', z.object({ blockedListId: z.string() })),
    sValidator(
      'json',
      z.object({
        block_type: z
          .enum(['inbound', 'outbound'])
          .meta({
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          })
          .exactOptional(),
        match_type: z
          .enum(['phoneNumber', 'prefix'])
          .meta({
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          })
          .exactOptional(),
        phone_number: z
          .string()
          .max(50)
          .meta({
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        block_type: z
          .enum(['inbound', 'outbound'])
          .meta({
            description:
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
          })
          .exactOptional(),
        comment: z
          .string()
          .max(255)
          .meta({
            description: 'Provide a comment to help you identify the blocked number or prefix.',
          })
          .exactOptional(),
        match_type: z
          .enum(['phoneNumber', 'prefix'])
          .meta({
            description:
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
          })
          .exactOptional(),
        phone_number: z
          .string()
          .max(50)
          .meta({
            description:
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description:
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/byoc_numbers',
    sValidator(
      'json',
      z.object({
        carrier: z.string().meta({ description: 'Name of the carrier.' }),
        phone_numbers: z
          .array(z.string())
          .meta({
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        carrier: z.string().meta({ description: 'Name of the carrier.' }),
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_logs',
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
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        type: z.string().exactOptional(),
        next_page_token: z.string().exactOptional(),
        path: z.string().exactOptional(),
        time_type: z.enum(['startTime', 'endTime']).default('startTime').exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    sValidator(
      'query',
      z.object({
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(32)
          .meta({ description: 'Description for the Call Queue.' })
          .exactOptional(),
        extension_number: z
          .int()
          .meta({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
          })
          .exactOptional(),
        members: z
          .object({
            common_area_phone_ids: z
              .array(z.string())
              .meta({
                description:
                  '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
              })
              .exactOptional(),
            users: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({
                      description:
                        'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Users object. Provide either the id (userId) field or the email address of the user.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
          })
          .exactOptional(),
        name: z.string().min(1).max(32).meta({ description: 'Name of the Call Queue.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .max(32)
          .meta({ description: 'Description for the Call Queue.' })
          .exactOptional(),
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
          })
          .exactOptional(),
        members: z
          .object({
            common_area_phone_ids: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description:
                  '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
              })
              .exactOptional(),
            users: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    email: z
                      .email()
                      .meta({
                        description:
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description:
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'Users object. Provide either the id (userId) field or the email address of the user.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
          })
          .exactOptional(),
        name: z.string().min(1).max(32).meta({ description: 'Name of the Call Queue.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId',
    sValidator('param', z.object({ callQueueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    sValidator('param', z.object({ callQueueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    sValidator('param', z.object({ callQueueId: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(32)
          .meta({ description: 'Description for the Call Queue.' })
          .exactOptional(),
        extension_number: z
          .int()
          .meta({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
          })
          .exactOptional(),
        name: z.string().max(32).meta({ description: 'Name of the Call Queue.' }).exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .max(32)
          .meta({ description: 'Description for the Call Queue.' })
          .exactOptional(),
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
          })
          .exactOptional(),
        name: z.string().max(32).meta({ description: 'Name of the Call Queue.' }).exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    sValidator('param', z.object({ callQueueId: z.string() })),
    sValidator(
      'json',
      z.object({
        member_id: z
          .string()
          .meta({
            description:
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        member_id: z
          .string()
          .meta({
            description:
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', z.object({ callQueueId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .object({
            common_area_phone_ids: z
              .array(z.string())
              .meta({
                description:
                  'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
              })
              .exactOptional(),
            users: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'User ID: Unique Identifier of the user.' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A maximum of 10 members can be added at a time.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        members: z
          .object({
            common_area_phone_ids: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description:
                  'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
              })
              .exactOptional(),
            users: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    email: z
                      .email()
                      .meta({ description: 'Email address of the user.' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'User ID: Unique Identifier of the user.' })
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          })
          .meta({ description: 'A maximum of 10 members can be added at a time.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', z.object({ callQueueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    sValidator('param', z.object({ callQueueId: z.string(), memberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', z.object({ callQueueId: z.string() })),
    sValidator(
      'json',
      z.object({
        phone_numbers: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'Unique Identifier of the phone number.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'Unique Identifier of the phone number.' })
                  .exactOptional(),
                number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', z.object({ callQueueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    sValidator('param', z.object({ callQueueId: z.string(), phoneNumberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    sValidator('param', z.object({ callQueueId: z.string() })),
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
        next_page_token: z.string().exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/calling_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone/common_area_phones',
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
    '/phone/common_area_phones',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'Description for the common area phone.' })
          .exactOptional(),
        display_name: z.string().meta({ description: 'Display name of the Common area phone.' }),
        extension_number: z
          .int()
          .meta({
            description:
              'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
          }),
        mac_address: z
          .string()
          .meta({
            description:
              'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
          }),
        model: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({
            description:
              '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
          })
          .exactOptional(),
        type: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', z.object({ commonAreaPhoneId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', z.object({ commonAreaPhoneId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', z.object({ commonAreaPhoneId: z.string() })),
    sValidator(
      'json',
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Display name of the common area phone.' })
          .exactOptional(),
        extension_number: z
          .int()
          .meta({
            description:
              'Extension number of the phone. If site code is enabled, provide short extension number instead.',
          })
          .exactOptional(),
        mac_address: z
          .string()
          .meta({
            description:
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Display name of the common area phone.' })
          .exactOptional(),
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Extension number of the phone. If site code is enabled, provide short extension number instead.',
          })
          .exactOptional(),
        mac_address: z
          .string()
          .meta({
            description:
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/company_number',
    sValidator(
      'json',
      z.object({
        phone_number: z
          .string()
          .meta({
            description:
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        phone_number: z
          .string()
          .meta({
            description:
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices',
    sValidator(
      'query',
      z.object({
        type: z.enum(['assigned', 'unassigned']),
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    sValidator(
      'json',
      z.object({
        assigned_to: z
          .string()
          .meta({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          })
          .exactOptional(),
        display_name: z.string().max(255).meta({ description: 'Display name of the desk phone.' }),
        mac_address: z
          .string()
          .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .meta({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
        model: z
          .string()
          .max(50)
          .meta({ description: 'Model name of the device.' })
          .exactOptional(),
        type: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer (brand) name of the device.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        assigned_to: z
          .string()
          .meta({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          })
          .exactOptional(),
        display_name: z.string().max(255).meta({ description: 'Display name of the desk phone.' }),
        mac_address: z
          .string()
          .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .meta({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
        model: z
          .string()
          .max(50)
          .meta({ description: 'Model name of the device.' })
          .exactOptional(),
        type: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer (brand) name of the device.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/devices/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/devices/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        assigned_to: z
          .string()
          .meta({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .max(255)
          .meta({ description: 'Display name of the desk phone.' })
          .exactOptional(),
        mac_address: z
          .string()
          .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .meta({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        assigned_to: z
          .string()
          .meta({
            description:
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .max(255)
          .meta({ description: 'Display name of the desk phone.' })
          .exactOptional(),
        mac_address: z
          .string()
          .regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)
          .meta({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs',
    sValidator(
      'query',
      z.object({
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        quality_type: z.string().exactOptional(),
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
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    sValidator('param', z.object({ callId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    sValidator('param', z.object({ call_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    sValidator(
      'query',
      z.object({
        next_page_token: z.string().exactOptional(),
        type: z.enum(['assigned', 'unassigned', 'all']).exactOptional(),
        extension_type: z
          .enum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(30)
          .exactOptional(),
        number_type: z.enum(['toll', 'tollfree']).exactOptional(),
        pending_numbers: z.stringbool().exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers/:numberId',
    sValidator('param', z.object({ numberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/numbers/:numberId',
    sValidator('param', z.object({ numberId: z.string() })),
    sValidator(
      'json',
      z.object({
        capability: z
          .array(z.string())
          .meta({
            description:
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Phone number display name.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        capability: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Phone number display name.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        owner_type: z.string().default('all').exactOptional(),
        recording_type: z.string().exactOptional(),
        site_id: z.string().default('All sites').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    sValidator(
      'query',
      z.object({
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        category_type: z.string().default('all').exactOptional(),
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
    '/phone/setting_templates',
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
        next_page_token: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the template.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the template.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
          })
          .exactOptional(),
        type: z
          .enum(['user', 'group', 'autoReceptionist', 'commonarea', 'interop'])
          .meta({
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the template.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the template.' }),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
          })
          .exactOptional(),
        type: z
          .enum(['user', 'group', 'autoReceptionist', 'commonarea', 'interop'])
          .meta({
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    sValidator('param', z.object({ templateId: z.string() })),
    sValidator('query', z.object({ custom_query_fields: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    sValidator('param', z.object({ templateId: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'The description of the template.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Specify the name of the template.' }).exactOptional(),
        policy: z
          .object({
            ad_hoc_call_recording: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description: 'Allow current extension to record and save calls in the cloud.',
                  })
                  .exactOptional(),
                recording_start_prompt: z
                  .boolean()
                  .meta({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  })
                  .exactOptional(),
                recording_transcription: z
                  .boolean()
                  .meta({ description: 'Allow call recording transcription.' })
                  .exactOptional(),
              })
              .exactOptional(),
            auto_call_recording: z
              .object({
                enable: z
                  .boolean()
                  .meta({ description: 'Automatic call recording.' })
                  .exactOptional(),
                recording_calls: z
                  .enum(['inbound', 'outbound', 'both'])
                  .meta({ description: 'Values: inbound, outbound, both.' })
                  .exactOptional(),
                recording_start_prompt: z
                  .boolean()
                  .meta({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  })
                  .exactOptional(),
                recording_transcription: z
                  .boolean()
                  .meta({ description: 'Allow call recording transcription.' })
                  .exactOptional(),
              })
              .exactOptional(),
            sms: z
              .object({
                enable: z
                  .boolean()
                  .meta({ description: 'Allow user to send and receive messages.' })
                  .exactOptional(),
                international_sms: z
                  .boolean()
                  .meta({ description: 'Whether or not SMS is international.' })
                  .exactOptional(),
              })
              .exactOptional(),
            voicemail: z
              .object({
                allow_transcription: z
                  .boolean()
                  .meta({ description: 'Allow voicemail transcription.' })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({
                    description: 'Allow current extension to access, receive, or share voicemail.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        profile: z
          .object({
            area_code: z
              .string()
              .meta({ description: 'The area code from which the phone account was created.' })
              .exactOptional(),
            country: z
              .string()
              .meta({ description: 'Name of the country where the template was created.' })
              .exactOptional(),
          })
          .exactOptional(),
        user_settings: z
          .object({
            audio_prompt_language: z
              .string()
              .meta({
                description:
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              })
              .exactOptional(),
            block_calls_without_caller_id: z
              .boolean()
              .meta({ description: 'Block Calls without Caller ID.' })
              .exactOptional(),
            call_handling: z
              .object({
                business_hours: z
                  .object({
                    business_hour_action: z
                      .union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(9),
                        z.literal(26),
                        z.literal(50),
                      ])
                      .meta({
                        description:
                          'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                      })
                      .exactOptional(),
                    connect_to_operator: z
                      .object({
                        enable: z
                          .boolean()
                          .meta({ description: 'Enable connect to operator.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                          })
                          .exactOptional(),
                        type: z
                          .enum([
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ])
                          .meta({
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      })
                      .exactOptional(),
                    custom_hours: z
                      .array(
                        z.object({
                          from: z
                            .string()
                            .regex(
                              /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                            )
                            .meta({ description: 'Values:<br> \nhh:mm' })
                            .exactOptional(),
                          to: z
                            .string()
                            .regex(
                              /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                            )
                            .meta({ description: 'Values:<br> \nhh:mm' })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2)])
                            .meta({
                              description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                            })
                            .exactOptional(),
                          weekday: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({ description: 'Values: 1-7 sun-sat' })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    ring_type: z
                      .union([z.literal(0), z.literal(1)])
                      .meta({
                        description:
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      })
                      .exactOptional(),
                    ringing_duration: z
                      .union([
                        z.literal(15),
                        z.literal(20),
                        z.literal(25),
                        z.literal(30),
                        z.literal(35),
                        z.literal(40),
                        z.literal(45),
                        z.literal(50),
                        z.literal(55),
                        z.literal(60),
                      ])
                      .meta({
                        description:
                          'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      })
                      .exactOptional(),
                    type: z
                      .union([z.literal(1), z.literal(2)])
                      .meta({
                        description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                close_hours: z
                  .object({
                    close_hour_action: z
                      .union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(9),
                        z.literal(26),
                        z.literal(50),
                      ])
                      .meta({
                        description:
                          'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                      })
                      .exactOptional(),
                    connect_to_operator: z
                      .object({
                        enable: z
                          .boolean()
                          .meta({ description: 'Enable connect to operator.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                          })
                          .exactOptional(),
                        type: z
                          .enum([
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ])
                          .meta({
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      })
                      .exactOptional(),
                    max_wait_time: z
                      .union([
                        z.literal(15),
                        z.literal(20),
                        z.literal(25),
                        z.literal(30),
                        z.literal(35),
                        z.literal(40),
                        z.literal(45),
                        z.literal(50),
                        z.literal(55),
                        z.literal(60),
                      ])
                      .meta({
                        description:
                          'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            desk_phone: z
              .object({ pin_code: z.string().meta({ description: 'Pin code.' }).exactOptional() })
              .exactOptional(),
            hold_music: z
              .enum(['default', 'disable'])
              .meta({
                description:
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .meta({ description: 'The description of the template.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Specify the name of the template.' }).exactOptional(),
        policy: z
          .object({
            ad_hoc_call_recording: z
              .object({
                enable: z
                  .stringbool()
                  .meta({
                    description: 'Allow current extension to record and save calls in the cloud.',
                  })
                  .exactOptional(),
                recording_start_prompt: z
                  .stringbool()
                  .meta({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  })
                  .exactOptional(),
                recording_transcription: z
                  .stringbool()
                  .meta({ description: 'Allow call recording transcription.' })
                  .exactOptional(),
              })
              .exactOptional(),
            auto_call_recording: z
              .object({
                enable: z
                  .stringbool()
                  .meta({ description: 'Automatic call recording.' })
                  .exactOptional(),
                recording_calls: z
                  .enum(['inbound', 'outbound', 'both'])
                  .meta({ description: 'Values: inbound, outbound, both.' })
                  .exactOptional(),
                recording_start_prompt: z
                  .stringbool()
                  .meta({
                    description:
                      'Play a prompt to call participants when the recording has started.',
                  })
                  .exactOptional(),
                recording_transcription: z
                  .stringbool()
                  .meta({ description: 'Allow call recording transcription.' })
                  .exactOptional(),
              })
              .exactOptional(),
            sms: z
              .object({
                enable: z
                  .stringbool()
                  .meta({ description: 'Allow user to send and receive messages.' })
                  .exactOptional(),
                international_sms: z
                  .stringbool()
                  .meta({ description: 'Whether or not SMS is international.' })
                  .exactOptional(),
              })
              .exactOptional(),
            voicemail: z
              .object({
                allow_transcription: z
                  .stringbool()
                  .meta({ description: 'Allow voicemail transcription.' })
                  .exactOptional(),
                enable: z
                  .stringbool()
                  .meta({
                    description: 'Allow current extension to access, receive, or share voicemail.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        profile: z
          .object({
            area_code: z
              .string()
              .meta({ description: 'The area code from which the phone account was created.' })
              .exactOptional(),
            country: z
              .string()
              .meta({ description: 'Name of the country where the template was created.' })
              .exactOptional(),
          })
          .exactOptional(),
        user_settings: z
          .object({
            audio_prompt_language: z
              .string()
              .meta({
                description:
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
              })
              .exactOptional(),
            block_calls_without_caller_id: z
              .stringbool()
              .meta({ description: 'Block Calls without Caller ID.' })
              .exactOptional(),
            call_handling: z
              .object({
                business_hours: z
                  .object({
                    business_hour_action: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([
                          z.literal(0),
                          z.literal(1),
                          z.literal(9),
                          z.literal(26),
                          z.literal(50),
                        ]),
                      )
                      .meta({
                        description:
                          'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                      })
                      .exactOptional(),
                    connect_to_operator: z
                      .object({
                        enable: z
                          .stringbool()
                          .meta({ description: 'Enable connect to operator.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                          })
                          .exactOptional(),
                        type: z
                          .enum([
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ])
                          .meta({
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      })
                      .exactOptional(),
                    custom_hours: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            from: z
                              .string()
                              .regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              )
                              .meta({ description: 'Values:<br> \nhh:mm' })
                              .exactOptional(),
                            to: z
                              .string()
                              .regex(
                                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                              )
                              .meta({ description: 'Values:<br> \nhh:mm' })
                              .exactOptional(),
                            type: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.union([z.literal(1), z.literal(2)]),
                              )
                              .meta({
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              })
                              .exactOptional(),
                            weekday: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.union([
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ]),
                              )
                              .meta({ description: 'Values: 1-7 sun-sat' })
                              .exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                    ring_type: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([z.literal(0), z.literal(1)]),
                      )
                      .meta({
                        description:
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                      })
                      .exactOptional(),
                    ringing_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([
                          z.literal(15),
                          z.literal(20),
                          z.literal(25),
                          z.literal(30),
                          z.literal(35),
                          z.literal(40),
                          z.literal(45),
                          z.literal(50),
                          z.literal(55),
                          z.literal(60),
                        ]),
                      )
                      .meta({
                        description:
                          'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      })
                      .exactOptional(),
                    type: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([z.literal(1), z.literal(2)]),
                      )
                      .meta({
                        description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                close_hours: z
                  .object({
                    close_hour_action: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([
                          z.literal(0),
                          z.literal(1),
                          z.literal(9),
                          z.literal(26),
                          z.literal(50),
                        ]),
                      )
                      .meta({
                        description:
                          'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                      })
                      .exactOptional(),
                    connect_to_operator: z
                      .object({
                        enable: z
                          .stringbool()
                          .meta({ description: 'Enable connect to operator.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                          })
                          .exactOptional(),
                        type: z
                          .enum([
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ])
                          .meta({
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                      })
                      .exactOptional(),
                    max_wait_time: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([
                          z.literal(15),
                          z.literal(20),
                          z.literal(25),
                          z.literal(30),
                          z.literal(35),
                          z.literal(40),
                          z.literal(45),
                          z.literal(50),
                          z.literal(55),
                          z.literal(60),
                        ]),
                      )
                      .meta({
                        description:
                          'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            desk_phone: z
              .object({ pin_code: z.string().meta({ description: 'Pin code.' }).exactOptional() })
              .exactOptional(),
            hold_music: z
              .enum(['default', 'disable'])
              .meta({
                description:
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups',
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
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Provide a description for the shared line group.' })
          .exactOptional(),
        display_name: z
          .string()
          .max(200)
          .meta({ description: 'Provide a name to help identify the shared line group.' }),
        extension_number: z
          .int()
          .meta({
            description:
              'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Provide a description for the shared line group.' })
          .exactOptional(),
        display_name: z
          .string()
          .max(200)
          .meta({ description: 'Provide a name to help identify the shared line group.' }),
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Display Name of the Shared Line Group.' })
          .exactOptional(),
        extension_number: z
          .int()
          .meta({ description: 'Extension number assigned to the Shared Line Group.' })
          .exactOptional(),
        primary_number: z
          .object({
            id: z
              .string()
              .meta({ description: 'Phone Number ID. Unique Identifier of the Phone Number.' })
              .exactOptional(),
            number: z
              .string()
              .meta({
                description:
                  'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({ description: 'Status of the Shared Line Group.' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        display_name: z
          .string()
          .meta({ description: 'Display Name of the Shared Line Group.' })
          .exactOptional(),
        extension_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Extension number assigned to the Shared Line Group.' })
          .exactOptional(),
        primary_number: z
          .object({
            id: z
              .string()
              .meta({ description: 'Phone Number ID. Unique Identifier of the Phone Number.' })
              .exactOptional(),
            number: z
              .string()
              .meta({
                description:
                  'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({ description: 'Status of the Shared Line Group.' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .object({
            common_area_phone_ids: z
              .array(z.string())
              .meta({ description: 'Unique identifier(s) of the Common Area Phone. ' })
              .exactOptional(),
            users: z
              .array(
                z.object({
                  email: z
                    .string()
                    .meta({ description: 'Email address of the user.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the user.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Zoom Phone users on the account.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        members: z
          .object({
            common_area_phone_ids: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Unique identifier(s) of the Common Area Phone. ' })
              .exactOptional(),
            users: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    email: z
                      .string()
                      .meta({ description: 'Email address of the user.' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier of the user.' })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({ description: 'Zoom Phone users on the account.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    sValidator('param', z.object({ sharedLineGroupId: z.string(), memberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    sValidator('param', z.object({ sharedLineGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        phone_numbers: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'Unique Identifier of the phone number.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Phone number(s) to be assigned to the Shared Line Group.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'Unique Identifier of the phone number.' })
                  .exactOptional(),
                number: z.string().meta({ description: 'Phone number.' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Phone number(s) to be assigned to the Shared Line Group.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    sValidator('param', z.object({ sharedLineGroupId: z.string(), phoneNumberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    sValidator(
      'query',
      z.object({
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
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
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/sites',
    sValidator(
      'json',
      z.object({
        auto_receptionist_name: z
          .string()
          .meta({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
        default_emergency_address: z
          .object({
            address_line1: z
              .string()
              .meta({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
            address_line2: z
              .string()
              .meta({
                description:
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
              })
              .exactOptional(),
            city: z
              .string()
              .meta({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            country: z
              .string()
              .length(2)
              .meta({
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
            state_code: z
              .string()
              .meta({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            zip: z
              .string()
              .meta({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
          })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Name of the Site.' }),
        short_extension: z
          .object({
            length: z
              .int()
              .default(3)
              .meta({
                description:
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              })
              .exactOptional(),
          })
          .meta({ description: 'Short extension of the phone site.' })
          .exactOptional(),
        site_code: z
          .int()
          .meta({
            description:
              'Identifier for a site. If site code is enabled, this field is required.\n\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        auto_receptionist_name: z
          .string()
          .meta({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
        default_emergency_address: z
          .object({
            address_line1: z
              .string()
              .meta({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
            address_line2: z
              .string()
              .meta({
                description:
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
              })
              .exactOptional(),
            city: z
              .string()
              .meta({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            country: z
              .string()
              .length(2)
              .meta({
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
            state_code: z
              .string()
              .meta({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            zip: z
              .string()
              .meta({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
          })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Name of the Site.' }),
        short_extension: z
          .object({
            length: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(3)
              .meta({
                description:
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              })
              .exactOptional(),
          })
          .meta({ description: 'Short extension of the phone site.' })
          .exactOptional(),
        site_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Identifier for a site. If site code is enabled, this field is required.\n\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/sites/:siteId', sValidator('param', z.object({ siteId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/phone/sites/:siteId',
    sValidator('param', z.object({ siteId: z.string() })),
    sValidator('query', z.object({ transfer_site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    sValidator('param', z.object({ siteId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
        site_code: z
          .int()
          .meta({
            description:
              '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Name of the site.' }).exactOptional(),
        site_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users',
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
        site_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        extension_number: z
          .string()
          .meta({
            description:
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        extension_number: z
          .string()
          .meta({
            description:
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
          })
          .exactOptional(),
        site_id: z
          .string()
          .meta({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/call_logs',
    sValidator('param', z.object({ userId: z.string() })),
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
        from: z.iso.date(),
        to: z.iso.date(),
        type: z.enum(['all', 'missed']).exactOptional(),
        next_page_token: z.string().exactOptional(),
        phone_number: z.string().exactOptional(),
        time_type: z.enum(['startTime', 'endTime']).default('startTime').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    sValidator('param', z.object({ userId: z.string(), callLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        calling_plans: z
          .array(
            z.object({
              type: z
                .string()
                .meta({
                  description:
                    '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        calling_plans: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: z
                  .string()
                  .meta({
                    description:
                      '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                  })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    sValidator('param', z.object({ userId: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        phone_numbers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'ID for phone number' }).exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number in E164 format.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.string().meta({ description: 'ID for phone number' }).exactOptional(),
                number: z
                  .string()
                  .meta({ description: 'Phone number in E164 format.' })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    sValidator('param', z.object({ userId: z.string(), phoneNumberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    sValidator('param', z.object({ userId: z.string() })),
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
        next_page_token: z.string().exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/settings',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', z.object({ userId: z.string(), settingType: z.string() })),
    sValidator(
      'json',
      z.object({
        voice_mail: z
          .object({
            access_user_id: z
              .string()
              .meta({
                description:
                  'Specify the user ID of a user with whom to share voicemail access permissions. ',
              })
              .exactOptional(),
            delete: z
              .boolean()
              .meta({
                description:
                  'Specifies whether the user has delete permissions. The default is **false**.',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Specifies whether the user has download permissions. The default is **false**.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Update the voicemail setting.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        voice_mail: z
          .object({
            access_user_id: z
              .string()
              .meta({
                description:
                  'Specify the user ID of a user with whom to share voicemail access permissions. ',
              })
              .exactOptional(),
            delete: z
              .stringbool()
              .meta({
                description:
                  'Specifies whether the user has delete permissions. The default is **false**.',
              })
              .exactOptional(),
            download: z
              .stringbool()
              .meta({
                description:
                  'Specifies whether the user has download permissions. The default is **false**.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Update the voicemail setting.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', z.object({ userId: z.string(), settingType: z.string() })),
    sValidator('query', z.object({ shared_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', z.object({ settingType: z.string(), userId: z.string() })),
    sValidator(
      'json',
      z.object({
        voice_mail: z
          .object({
            access_user_id: z
              .string()
              .meta({
                description:
                  'Specify the user ID of the user whose voicemail permissions need to be updated.',
              })
              .exactOptional(),
            delete: z
              .boolean()
              .meta({
                description:
                  'Specify whether the user has delete permissions. The default is **false**.',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Specify whether the user has download permissions. The default is **false**.',
              })
              .exactOptional(),
            shared_id: z
              .string()
              .meta({ description: '\nSpecify the ID of the voicemail.' })
              .exactOptional(),
          })
          .meta({ description: 'Update the voicemail setting.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        voice_mail: z
          .object({
            access_user_id: z
              .string()
              .meta({
                description:
                  'Specify the user ID of the user whose voicemail permissions need to be updated.',
              })
              .exactOptional(),
            delete: z
              .stringbool()
              .meta({
                description:
                  'Specify whether the user has delete permissions. The default is **false**.',
              })
              .exactOptional(),
            download: z
              .stringbool()
              .meta({
                description:
                  'Specify whether the user has download permissions. The default is **false**.',
              })
              .exactOptional(),
            shared_id: z
              .string()
              .meta({ description: '\nSpecify the ID of the voicemail.' })
              .exactOptional(),
          })
          .meta({ description: 'Update the voicemail setting.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    sValidator('param', z.object({ userId: z.string() })),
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
        status: z.enum(['all', 'read', 'unread']).default('all').exactOptional(),
        next_page_token: z.string().exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    sValidator('param', z.object({ voicemailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
