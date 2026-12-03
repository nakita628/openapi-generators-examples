import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Provide a name to help identify the auto receptionist.'),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Provide a name to help identify the auto receptionist.'),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    sValidator('param', v.object({ autoReceptionistId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          extension_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Display name of the auto receptionist.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          extension_number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Display name of the auto receptionist.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', v.object({ autoReceptionistId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Unique Identifier of the Phone number.')),
                  number: v.pipe(v.string(), v.description('Phone number in e164 format.')),
                }),
              ),
            ),
            v.description(
              'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique Identifier of the Phone number.')),
                    number: v.pipe(v.string(), v.description('Phone number in e164 format.')),
                  }),
                ),
              ),
            ),
            v.description(
              'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator('param', v.object({ autoReceptionistId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    sValidator('param', v.object({ autoReceptionistId: v.string(), phoneNumberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    sValidator(
      'query',
      v.object({
        next_page_token: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    sValidator(
      'json',
      v.partial(
        v.object({
          block_type: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description(
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            ),
          ),
          comment: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a comment to help you identify the blocked number or prefix.'),
          ),
          match_type: v.pipe(
            v.picklist(['phoneNumber', 'prefix']),
            v.description(
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            ),
          ),
          phone_number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          block_type: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description(
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            ),
          ),
          comment: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a comment to help you identify the blocked number or prefix.'),
          ),
          match_type: v.pipe(
            v.picklist(['phoneNumber', 'prefix']),
            v.description(
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            ),
          ),
          phone_number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', v.object({ blockedListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', v.object({ blockedListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', v.object({ blockedListId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          block_type: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description(
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            ),
          ),
          comment: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a comment to help you identify the blocked number or prefix.'),
          ),
          match_type: v.pipe(
            v.picklist(['phoneNumber', 'prefix']),
            v.description(
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            ),
          ),
          phone_number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          block_type: v.pipe(
            v.picklist(['inbound', 'outbound']),
            v.description(
              'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            ),
          ),
          comment: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a comment to help you identify the blocked number or prefix.'),
          ),
          match_type: v.pipe(
            v.picklist(['phoneNumber', 'prefix']),
            v.description(
              'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            ),
          ),
          phone_number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/byoc_numbers',
    sValidator(
      'json',
      v.object({
        carrier: v.pipe(v.string(), v.description('Name of the carrier.')),
        phone_numbers: v.pipe(
          v.array(v.string()),
          v.description('Phone number(s) to be added to Zoom. The value should be in e164 format.'),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        carrier: v.pipe(v.string(), v.description('Name of the carrier.')),
        phone_numbers: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Phone number(s) to be added to Zoom. The value should be in e164 format.'),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_logs',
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
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        type: v.optional(v.string()),
        next_page_token: v.optional(v.string()),
        path: v.optional(v.string()),
        time_type: v.optional(v.picklist(['startTime', 'endTime']), 'startTime'),
        site_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    sValidator(
      'query',
      v.object({
        next_page_token: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Description for the Call Queue.'),
          ),
        ),
        extension_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                  ),
                ),
                users: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description(
                            'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Users object. Provide either the id (userId) field or the email address of the user.',
                  ),
                ),
              }),
            ),
            v.description(
              'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Name of the Call Queue.'),
        ),
        site_id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Description for the Call Queue.'),
          ),
        ),
        extension_number: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description(
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                  ),
                ),
                users: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description(
                              'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                  v.description(
                    'Users object. Provide either the id (userId) field or the email address of the user.',
                  ),
                ),
              }),
            ),
            v.description(
              'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Name of the Call Queue.'),
        ),
        site_id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId',
    sValidator('param', v.object({ callQueueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    sValidator('param', v.object({ callQueueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    sValidator('param', v.object({ callQueueId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Description for the Call Queue.'),
          ),
          extension_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Name of the Call Queue.'),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            ),
          ),
          timezone: v.pipe(
            v.string(),
            v.description(
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Description for the Call Queue.'),
          ),
          extension_number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Name of the Call Queue.'),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            ),
          ),
          timezone: v.pipe(
            v.string(),
            v.description(
              '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    sValidator('param', v.object({ callQueueId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          member_id: v.pipe(
            v.string(),
            v.description(
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          member_id: v.pipe(
            v.string(),
            v.description(
              'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', v.object({ callQueueId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                  ),
                ),
                users: v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user.'),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('User ID: Unique Identifier of the user.'),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            v.description('A maximum of 10 members can be added at a time.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          members: v.pipe(
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description(
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                  ),
                ),
                users: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Email address of the user.'),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('User ID: Unique Identifier of the user.'),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
            v.description('A maximum of 10 members can be added at a time.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', v.object({ callQueueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    sValidator('param', v.object({ callQueueId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', v.object({ callQueueId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                  number: v.pipe(v.string(), v.description('Phone number.')),
                }),
              ),
            ),
            v.description(
              'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                    number: v.pipe(v.string(), v.description('Phone number.')),
                  }),
                ),
              ),
            ),
            v.description(
              'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', v.object({ callQueueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    sValidator('param', v.object({ callQueueId: v.string(), phoneNumberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    sValidator('param', v.object({ callQueueId: v.string() })),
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
        next_page_token: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
    '/phone/common_area_phones',
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('Description for the common area phone.')),
        ),
        display_name: v.pipe(v.string(), v.description('Display name of the Common area phone.')),
        extension_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
          ),
        ),
        mac_address: v.pipe(
          v.string(),
          v.description(
            'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
          ),
        ),
        model: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
            ),
          ),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
            ),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
            ),
          ),
        ),
        type: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', v.object({ commonAreaPhoneId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', v.object({ commonAreaPhoneId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator('param', v.object({ commonAreaPhoneId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          display_name: v.pipe(v.string(), v.description('Display name of the common area phone.')),
          extension_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Extension number of the phone. If site code is enabled, provide short extension number instead.',
            ),
          ),
          mac_address: v.pipe(
            v.string(),
            v.description(
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          display_name: v.pipe(v.string(), v.description('Display name of the common area phone.')),
          extension_number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Extension number of the phone. If site code is enabled, provide short extension number instead.',
            ),
          ),
          mac_address: v.pipe(
            v.string(),
            v.description(
              ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/company_number',
    sValidator(
      'json',
      v.partial(
        v.object({
          phone_number: v.pipe(
            v.string(),
            v.description(
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          phone_number: v.pipe(
            v.string(),
            v.description(
              'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices',
    sValidator(
      'query',
      v.object({
        type: v.picklist(['assigned', 'unassigned']),
        next_page_token: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    sValidator(
      'json',
      v.object({
        assigned_to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            ),
          ),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Display name of the desk phone.'),
        ),
        mac_address: v.pipe(
          v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
          v.description(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
        ),
        model: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Model name of the device.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer (brand) name of the device.'),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        assigned_to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            ),
          ),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Display name of the desk phone.'),
        ),
        mac_address: v.pipe(
          v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
          v.description(
            "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          ),
        ),
        model: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Model name of the device.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer (brand) name of the device.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/devices/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/devices/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          assigned_to: v.pipe(
            v.string(),
            v.description(
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            ),
          ),
          display_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Display name of the desk phone.'),
          ),
          mac_address: v.pipe(
            v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
            v.description(
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          assigned_to: v.pipe(
            v.string(),
            v.description(
              'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            ),
          ),
          display_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Display name of the desk phone.'),
          ),
          mac_address: v.pipe(
            v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/)),
            v.description(
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs',
    sValidator(
      'query',
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        site_id: v.optional(v.string()),
        quality_type: v.optional(v.string()),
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
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    sValidator('param', v.object({ callId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    sValidator('param', v.object({ call_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    sValidator(
      'query',
      v.object({
        next_page_token: v.optional(v.string()),
        type: v.optional(v.picklist(['assigned', 'unassigned', 'all'])),
        extension_type: v.optional(
          v.picklist(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
        ),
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
        number_type: v.optional(v.picklist(['toll', 'tollfree'])),
        pending_numbers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        site_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers/:numberId',
    sValidator('param', v.object({ numberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/numbers/:numberId',
    sValidator('param', v.object({ numberId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          capability: v.pipe(
            v.array(v.string()),
            v.description(
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            ),
          ),
          display_name: v.pipe(v.string(), v.description('Phone number display name.')),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          capability: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            ),
          ),
          display_name: v.pipe(v.string(), v.description('Phone number display name.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    sValidator(
      'query',
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_page_token: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        owner_type: v.optional(v.string(), 'all'),
        recording_type: v.optional(v.string()),
        site_id: v.optional(v.string(), 'All sites'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    sValidator(
      'query',
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        category_type: v.optional(v.string(), 'all'),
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
    '/phone/setting_templates',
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
        next_page_token: v.optional(v.string()),
        site_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the template.')),
        ),
        name: v.pipe(v.string(), v.description('The name of the template.')),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['user', 'group', 'autoReceptionist', 'commonarea', 'interop']),
          v.description(
            'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the template.')),
        ),
        name: v.pipe(v.string(), v.description('The name of the template.')),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['user', 'group', 'autoReceptionist', 'commonarea', 'interop']),
          v.description(
            'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    sValidator('param', v.object({ templateId: v.string() })),
    sValidator('query', v.partial(v.object({ custom_query_fields: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    sValidator('param', v.object({ templateId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('The description of the template.')),
          name: v.pipe(v.string(), v.description('Specify the name of the template.')),
          policy: v.partial(
            v.object({
              ad_hoc_call_recording: v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description('Allow current extension to record and save calls in the cloud.'),
                  ),
                  recording_start_prompt: v.pipe(
                    v.boolean(),
                    v.description(
                      'Play a prompt to call participants when the recording has started.',
                    ),
                  ),
                  recording_transcription: v.pipe(
                    v.boolean(),
                    v.description('Allow call recording transcription.'),
                  ),
                }),
              ),
              auto_call_recording: v.partial(
                v.object({
                  enable: v.pipe(v.boolean(), v.description('Automatic call recording.')),
                  recording_calls: v.pipe(
                    v.picklist(['inbound', 'outbound', 'both']),
                    v.description('Values: inbound, outbound, both.'),
                  ),
                  recording_start_prompt: v.pipe(
                    v.boolean(),
                    v.description(
                      'Play a prompt to call participants when the recording has started.',
                    ),
                  ),
                  recording_transcription: v.pipe(
                    v.boolean(),
                    v.description('Allow call recording transcription.'),
                  ),
                }),
              ),
              sms: v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description('Allow user to send and receive messages.'),
                  ),
                  international_sms: v.pipe(
                    v.boolean(),
                    v.description('Whether or not SMS is international.'),
                  ),
                }),
              ),
              voicemail: v.partial(
                v.object({
                  allow_transcription: v.pipe(
                    v.boolean(),
                    v.description('Allow voicemail transcription.'),
                  ),
                  enable: v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow current extension to access, receive, or share voicemail.',
                    ),
                  ),
                }),
              ),
            }),
          ),
          profile: v.partial(
            v.object({
              area_code: v.pipe(
                v.string(),
                v.description('The area code from which the phone account was created.'),
              ),
              country: v.pipe(
                v.string(),
                v.description('Name of the country where the template was created.'),
              ),
            }),
          ),
          user_settings: v.partial(
            v.object({
              audio_prompt_language: v.pipe(
                v.string(),
                v.description(
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                ),
              ),
              block_calls_without_caller_id: v.pipe(
                v.boolean(),
                v.description('Block Calls without Caller ID.'),
              ),
              call_handling: v.partial(
                v.object({
                  business_hours: v.partial(
                    v.object({
                      business_hour_action: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(9),
                          v.literal(26),
                          v.literal(50),
                        ]),
                        v.description(
                          'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        ),
                      ),
                      connect_to_operator: v.pipe(
                        v.partial(
                          v.object({
                            enable: v.pipe(
                              v.boolean(),
                              v.description('Enable connect to operator.'),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'user',
                                'zoomRoom',
                                'commonAreaPhone',
                                'autoReceptionist',
                                'callQueue',
                                'sharedLineGroup',
                              ]),
                              v.description(
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        ),
                      ),
                      custom_hours: v.array(
                        v.partial(
                          v.object({
                            from: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ),
                              v.description('Values:<br> \nhh:mm'),
                            ),
                            to: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ),
                              v.description('Values:<br> \nhh:mm'),
                            ),
                            type: v.pipe(
                              v.union([v.literal(1), v.literal(2)]),
                              v.description('Values:<br>\n1-24 Hours,<br>\n2-customized hours'),
                            ),
                            weekday: v.pipe(
                              v.union([
                                v.literal(1),
                                v.literal(2),
                                v.literal(3),
                                v.literal(4),
                                v.literal(5),
                                v.literal(6),
                                v.literal(7),
                              ]),
                              v.description('Values: 1-7 sun-sat'),
                            ),
                          }),
                        ),
                      ),
                      ring_type: v.pipe(
                        v.union([v.literal(0), v.literal(1)]),
                        v.description(
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        ),
                      ),
                      ringing_duration: v.pipe(
                        v.union([
                          v.literal(15),
                          v.literal(20),
                          v.literal(25),
                          v.literal(30),
                          v.literal(35),
                          v.literal(40),
                          v.literal(45),
                          v.literal(50),
                          v.literal(55),
                          v.literal(60),
                        ]),
                        v.description(
                          'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        ),
                      ),
                      type: v.pipe(
                        v.union([v.literal(1), v.literal(2)]),
                        v.description(
                          'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        ),
                      ),
                    }),
                  ),
                  close_hours: v.partial(
                    v.object({
                      close_hour_action: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(9),
                          v.literal(26),
                          v.literal(50),
                        ]),
                        v.description(
                          'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        ),
                      ),
                      connect_to_operator: v.pipe(
                        v.partial(
                          v.object({
                            enable: v.pipe(
                              v.boolean(),
                              v.description('Enable connect to operator.'),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'user',
                                'zoomRoom',
                                'commonAreaPhone',
                                'autoReceptionist',
                                'callQueue',
                                'sharedLineGroup',
                              ]),
                              v.description(
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        ),
                      ),
                      max_wait_time: v.pipe(
                        v.union([
                          v.literal(15),
                          v.literal(20),
                          v.literal(25),
                          v.literal(30),
                          v.literal(35),
                          v.literal(40),
                          v.literal(45),
                          v.literal(50),
                          v.literal(55),
                          v.literal(60),
                        ]),
                        v.description(
                          'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        ),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: v.partial(
                v.object({ pin_code: v.pipe(v.string(), v.description('Pin code.')) }),
              ),
              hold_music: v.pipe(
                v.picklist(['default', 'disable']),
                v.description(
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('The description of the template.')),
          name: v.pipe(v.string(), v.description('Specify the name of the template.')),
          policy: v.partial(
            v.object({
              ad_hoc_call_recording: v.partial(
                v.object({
                  enable: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow current extension to record and save calls in the cloud.'),
                  ),
                  recording_start_prompt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Play a prompt to call participants when the recording has started.',
                    ),
                  ),
                  recording_transcription: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow call recording transcription.'),
                  ),
                }),
              ),
              auto_call_recording: v.partial(
                v.object({
                  enable: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Automatic call recording.'),
                  ),
                  recording_calls: v.pipe(
                    v.picklist(['inbound', 'outbound', 'both']),
                    v.description('Values: inbound, outbound, both.'),
                  ),
                  recording_start_prompt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Play a prompt to call participants when the recording has started.',
                    ),
                  ),
                  recording_transcription: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow call recording transcription.'),
                  ),
                }),
              ),
              sms: v.partial(
                v.object({
                  enable: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow user to send and receive messages.'),
                  ),
                  international_sms: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Whether or not SMS is international.'),
                  ),
                }),
              ),
              voicemail: v.partial(
                v.object({
                  allow_transcription: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow voicemail transcription.'),
                  ),
                  enable: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Allow current extension to access, receive, or share voicemail.',
                    ),
                  ),
                }),
              ),
            }),
          ),
          profile: v.partial(
            v.object({
              area_code: v.pipe(
                v.string(),
                v.description('The area code from which the phone account was created.'),
              ),
              country: v.pipe(
                v.string(),
                v.description('Name of the country where the template was created.'),
              ),
            }),
          ),
          user_settings: v.partial(
            v.object({
              audio_prompt_language: v.pipe(
                v.string(),
                v.description(
                  'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                ),
              ),
              block_calls_without_caller_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Block Calls without Caller ID.'),
              ),
              call_handling: v.partial(
                v.object({
                  business_hours: v.partial(
                    v.object({
                      business_hour_action: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1, 9, 26, 50] }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(0),
                            v.literal(1),
                            v.literal(9),
                            v.literal(26),
                            v.literal(50),
                          ]),
                        ),
                        v.description(
                          'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        ),
                      ),
                      connect_to_operator: v.pipe(
                        v.partial(
                          v.object({
                            enable: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description('Enable connect to operator.'),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'user',
                                'zoomRoom',
                                'commonAreaPhone',
                                'autoReceptionist',
                                'callQueue',
                                'sharedLineGroup',
                              ]),
                              v.description(
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        ),
                      ),
                      custom_hours: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.partial(
                            v.object({
                              from: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                  ),
                                ),
                                v.description('Values:<br> \nhh:mm'),
                              ),
                              to: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                  ),
                                ),
                                v.description('Values:<br> \nhh:mm'),
                              ),
                              type: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', enum: [1, 2] }),
                                  v.transform((input) => Number(input)),
                                  v.union([v.literal(1), v.literal(2)]),
                                ),
                                v.description('Values:<br>\n1-24 Hours,<br>\n2-customized hours'),
                              ),
                              weekday: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5, 6, 7] }),
                                  v.transform((input) => Number(input)),
                                  v.union([
                                    v.literal(1),
                                    v.literal(2),
                                    v.literal(3),
                                    v.literal(4),
                                    v.literal(5),
                                    v.literal(6),
                                    v.literal(7),
                                  ]),
                                ),
                                v.description('Values: 1-7 sun-sat'),
                              ),
                            }),
                          ),
                        ),
                      ),
                      ring_type: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(0), v.literal(1)]),
                        ),
                        v.description(
                          'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        ),
                      ),
                      ringing_duration: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            enum: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
                          }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(15),
                            v.literal(20),
                            v.literal(25),
                            v.literal(30),
                            v.literal(35),
                            v.literal(40),
                            v.literal(45),
                            v.literal(50),
                            v.literal(55),
                            v.literal(60),
                          ]),
                        ),
                        v.description(
                          'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        ),
                      ),
                      type: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [1, 2] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(1), v.literal(2)]),
                        ),
                        v.description(
                          'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        ),
                      ),
                    }),
                  ),
                  close_hours: v.partial(
                    v.object({
                      close_hour_action: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1, 9, 26, 50] }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(0),
                            v.literal(1),
                            v.literal(9),
                            v.literal(26),
                            v.literal(50),
                          ]),
                        ),
                        v.description(
                          'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        ),
                      ),
                      connect_to_operator: v.pipe(
                        v.partial(
                          v.object({
                            enable: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description('Enable connect to operator.'),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'user',
                                'zoomRoom',
                                'commonAreaPhone',
                                'autoReceptionist',
                                'callQueue',
                                'sharedLineGroup',
                              ]),
                              v.description(
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        ),
                      ),
                      max_wait_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({
                            type: 'integer',
                            enum: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
                          }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(15),
                            v.literal(20),
                            v.literal(25),
                            v.literal(30),
                            v.literal(35),
                            v.literal(40),
                            v.literal(45),
                            v.literal(50),
                            v.literal(55),
                            v.literal(60),
                          ]),
                        ),
                        v.description(
                          'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        ),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: v.partial(
                v.object({ pin_code: v.pipe(v.string(), v.description('Pin code.')) }),
              ),
              hold_music: v.pipe(
                v.picklist(['default', 'disable']),
                v.description(
                  'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups',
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
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups',
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a description for the shared line group.'),
          ),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Provide a name to help identify the shared line group.'),
        ),
        extension_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
            ),
          ),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Provide a description for the shared line group.'),
          ),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Provide a name to help identify the shared line group.'),
        ),
        extension_number: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
            ),
          ),
        ),
        site_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          display_name: v.pipe(v.string(), v.description('Display Name of the Shared Line Group.')),
          extension_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Extension number assigned to the Shared Line Group.'),
          ),
          primary_number: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Phone Number ID. Unique Identifier of the Phone Number.'),
                ),
                number: v.pipe(
                  v.string(),
                  v.description(
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                  ),
                ),
              }),
            ),
            v.description(
              'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description('Status of the Shared Line Group.'),
          ),
          timezone: v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          display_name: v.pipe(v.string(), v.description('Display Name of the Shared Line Group.')),
          extension_number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Extension number assigned to the Shared Line Group.'),
          ),
          primary_number: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Phone Number ID. Unique Identifier of the Phone Number.'),
                ),
                number: v.pipe(
                  v.string(),
                  v.description(
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                  ),
                ),
              }),
            ),
            v.description(
              'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'inactive']),
            v.description('Status of the Shared Line Group.'),
          ),
          timezone: v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.array(v.string()),
                  v.description('Unique identifier(s) of the Common Area Phone. '),
                ),
                users: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(v.string(), v.description('Email address of the user.')),
                        id: v.pipe(v.string(), v.description('Unique identifier of the user.')),
                      }),
                    ),
                  ),
                  v.description('Zoom Phone users on the account.'),
                ),
              }),
            ),
            v.description(
              'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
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
            v.partial(
              v.object({
                common_area_phone_ids: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Unique identifier(s) of the Common Area Phone. '),
                ),
                users: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('Email address of the user.')),
                          id: v.pipe(v.string(), v.description('Unique identifier of the user.')),
                        }),
                      ),
                    ),
                  ),
                  v.description('Zoom Phone users on the account.'),
                ),
              }),
            ),
            v.description(
              'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    sValidator('param', v.object({ sharedLineGroupId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    sValidator('param', v.object({ sharedLineGroupId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                  number: v.pipe(v.string(), v.description('Phone number.')),
                }),
              ),
            ),
            v.description('Phone number(s) to be assigned to the Shared Line Group.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique Identifier of the phone number.')),
                    number: v.pipe(v.string(), v.description('Phone number.')),
                  }),
                ),
              ),
            ),
            v.description('Phone number(s) to be assigned to the Shared Line Group.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    sValidator('param', v.object({ sharedLineGroupId: v.string(), phoneNumberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    sValidator(
      'query',
      v.object({
        next_page_token: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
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
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/sites',
    sValidator(
      'json',
      v.object({
        auto_receptionist_name: v.pipe(
          v.string(),
          v.description(
            'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          ),
        ),
        default_emergency_address: v.optional(
          v.object({
            address_line1: v.pipe(
              v.string(),
              v.description(
                'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              ),
            ),
            address_line2: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                ),
              ),
            ),
            city: v.pipe(
              v.string(),
              v.description(
                'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
            country: v.pipe(
              v.pipe(v.string(), v.codePoints(2)),
              v.description(
                "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              ),
            ),
            state_code: v.pipe(
              v.string(),
              v.description(
                'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
            zip: v.pipe(
              v.string(),
              v.description(
                'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
          }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the Site.'),
        ),
        short_extension: v.optional(
          v.pipe(
            v.object({
              length: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 3),
                v.description(
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
                ),
              ),
            }),
            v.description('Short extension of the phone site.'),
          ),
        ),
        site_code: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Identifier for a site. If site code is enabled, this field is required.\n\n',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        auto_receptionist_name: v.pipe(
          v.string(),
          v.description(
            'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          ),
        ),
        default_emergency_address: v.optional(
          v.object({
            address_line1: v.pipe(
              v.string(),
              v.description(
                'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              ),
            ),
            address_line2: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                ),
              ),
            ),
            city: v.pipe(
              v.string(),
              v.description(
                'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
            country: v.pipe(
              v.pipe(v.string(), v.codePoints(2)),
              v.description(
                "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              ),
            ),
            state_code: v.pipe(
              v.string(),
              v.description(
                'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
            zip: v.pipe(
              v.string(),
              v.description(
                'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              ),
            ),
          }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the Site.'),
        ),
        short_extension: v.optional(
          v.pipe(
            v.object({
              length: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  '3',
                ),
                v.description(
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
                ),
                v.metadata({ default: 3 }),
              ),
            }),
            v.description('Short extension of the phone site.'),
          ),
        ),
        site_code: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Identifier for a site. If site code is enabled, this field is required.\n\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/sites/:siteId', sValidator('param', v.object({ siteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/phone/sites/:siteId',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator('query', v.object({ transfer_site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the site.')),
          site_code: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the site.')),
          site_code: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users',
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
        site_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          extension_number: v.pipe(
            v.string(),
            v.description(
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          extension_number: v.pipe(
            v.string(),
            v.description(
              'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            ),
          ),
          site_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/call_logs',
    sValidator('param', v.object({ userId: v.string() })),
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
        type: v.optional(v.picklist(['all', 'missed'])),
        next_page_token: v.optional(v.string()),
        phone_number: v.optional(v.string()),
        time_type: v.optional(v.picklist(['startTime', 'endTime']), 'startTime'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    sValidator('param', v.object({ userId: v.string(), callLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          calling_plans: v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          calling_plans: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.string(),
                    v.description(
                      '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                    ),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    sValidator('param', v.object({ userId: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          phone_numbers: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('ID for phone number')),
                number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('ID for phone number')),
                  number: v.pipe(v.string(), v.description('Phone number in E164 format.')),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    sValidator('param', v.object({ userId: v.string(), phoneNumberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    sValidator('param', v.object({ userId: v.string() })),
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
        next_page_token: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/settings',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', v.object({ userId: v.string(), settingType: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          voice_mail: v.pipe(
            v.partial(
              v.object({
                access_user_id: v.pipe(
                  v.string(),
                  v.description(
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                  ),
                ),
                delete: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the user has delete permissions. The default is **false**.',
                  ),
                ),
                download: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the user has download permissions. The default is **false**.',
                  ),
                ),
              }),
            ),
            v.description('Update the voicemail setting.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          voice_mail: v.pipe(
            v.partial(
              v.object({
                access_user_id: v.pipe(
                  v.string(),
                  v.description(
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                  ),
                ),
                delete: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Specifies whether the user has delete permissions. The default is **false**.',
                  ),
                ),
                download: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Specifies whether the user has download permissions. The default is **false**.',
                  ),
                ),
              }),
            ),
            v.description('Update the voicemail setting.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', v.object({ userId: v.string(), settingType: v.string() })),
    sValidator('query', v.object({ shared_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    sValidator('param', v.object({ settingType: v.string(), userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          voice_mail: v.pipe(
            v.partial(
              v.object({
                access_user_id: v.pipe(
                  v.string(),
                  v.description(
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                  ),
                ),
                delete: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether the user has delete permissions. The default is **false**.',
                  ),
                ),
                download: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether the user has download permissions. The default is **false**.',
                  ),
                ),
                shared_id: v.pipe(v.string(), v.description('\nSpecify the ID of the voicemail.')),
              }),
            ),
            v.description('Update the voicemail setting.'),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          voice_mail: v.pipe(
            v.partial(
              v.object({
                access_user_id: v.pipe(
                  v.string(),
                  v.description(
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                  ),
                ),
                delete: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Specify whether the user has delete permissions. The default is **false**.',
                  ),
                ),
                download: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Specify whether the user has download permissions. The default is **false**.',
                  ),
                ),
                shared_id: v.pipe(v.string(), v.description('\nSpecify the ID of the voicemail.')),
              }),
            ),
            v.description('Update the voicemail setting.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    sValidator('param', v.object({ userId: v.string() })),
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
        status: v.optional(v.picklist(['all', 'read', 'unread']), 'all'),
        next_page_token: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    sValidator('param', v.object({ voicemailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
