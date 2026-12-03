import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneAutoReceptionists: t.procedure
    .input(
      type({
        name: type('string').describe('Provide a name to help identify the auto receptionist.'),
        'site_id?': type('string').describe(
          'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
        ),
      }),
    )
    .output(
      type({
        'extension_number?': type('number.integer').describe(
          ' Extension number assigned to the auto receptionist.',
        ),
        'id?': type('string').describe(
          'Auto receptionist ID. Unique Identifier of the auto receptionist.',
        ),
        'name?': type('string').describe(' Name of the auto receptionist.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneAutoReceptionistsAutoReceptionistId: t.procedure
    .input(
      type({
        autoReceptionistId: 'string',
        'extension_number?': type('number.integer').describe(
          'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Display name of the auto receptionist.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
    .input(
      type({
        autoReceptionistId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbers: t.procedure
    .input(type({ autoReceptionistId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ autoReceptionistId: 'string', phoneNumberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedList: t.procedure
    .input(type({ 'next_page_token?': 'string', 'page_size?': 'number.integer <= 100' }))
    .output(
      type({
        'blocked_list?': type(
          type({
            'block_type?': type("'inbound' | 'outbound'").describe(
              'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
            ),
            'comment?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Provide a comment to help you identify the blocked number or prefix.'),
            'id?': type('string').describe('Unique identifier of the blocked list.'),
            'match_type?': type("'phoneNumber' | 'prefix'").describe(
              'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
            ),
            'phone_number?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
              ),
            'status?': type("'active' | 'inactive'").describe(
              'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The total number of records returned from a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of records found for this query.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneBlockedList: t.procedure
    .input(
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
    )
    .output(type({ 'id?': type('string').describe('Unique identifier of the blocked list.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneBlockedListBlockedListId: t.procedure
    .input(type({ blockedListId: 'string' }))
    .output(
      type({
        'block_type?': type("'inbound' | 'outbound'").describe(
          'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Provide a comment to help you identify the blocked number or prefix.'),
        'id?': type('string').describe('Unique identifier of the blocked list.'),
        'match_type?': type("'phoneNumber' | 'prefix'").describe(
          'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
        ),
        'phone_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The phone number or the prefix number that is blocked based on the `match_type`.',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneBlockedListBlockedListId: t.procedure
    .input(type({ blockedListId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneBlockedListBlockedListId: t.procedure
    .input(
      type({
        blockedListId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneByocNumbers: t.procedure
    .input(
      type({
        carrier: type('string').describe('Name of the carrier.'),
        phone_numbers: type('string[]').describe(
          'Phone number(s) to be added to Zoom. The value should be in e164 format.',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
        ),
      }),
    )
    .output(
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique identifier of the phone number.'),
            'number?': type('string').describe('Phone number in e164 format.'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallLogs: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 300',
        'from?': 'string',
        'to?': 'string',
        'type?': 'string',
        'next_page_token?': 'string',
        'path?': 'string',
        'time_type?': "'startTime' | 'endTime'",
        'site_id?': 'string',
      }),
    )
    .output(
      type({
        'call_logs?': type(
          type({
            'answer_start_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
            ),
            'call_id?': type('string').describe('Unique identifier of the phone call.'),
            'call_type?': type(
              "'voip' | 'pstn' | 'tollfree' | 'international' | 'contactCenter'",
            ).describe(
              'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
            ),
            'callee_name?': type('string').describe('Contact name of callee'),
            'callee_number?': type('string').describe('Number of callee'),
            'callee_number_type?': type('string').describe(
              "Type of callee's number. 1 - internal | 2 - external",
            ),
            'caller_name?': type('string').describe('Contact name of caller'),
            'caller_number?': type('string').describe('Number of caller'),
            'caller_number_type?': type('string').describe(
              "Type of caller's number. 1 - internal | 2 - external",
            ),
            'charge?': type('string').describe('Billing charge for the call.'),
            'client_code?': type('string').describe('Client code.'),
            'date_time?': type('string').describe('Start time of the call'),
            'direction?': type('string').describe('Direction of the call. "inbound" | "outbound"'),
            'duration?': type('number.integer').describe('Duration of the call in seconds.'),
            'id?': type('string').describe('Call Log ID'),
            'owner?': type({
              'extension_number?': type('number.integer').describe("The owner's extension number."),
              'id?': type('string').describe('The owner ID.'),
              'name?': type('string').describe('The owner name.'),
              'type?': type(
                "'user' | 'callQueue' | 'autoReceptionist' | 'commonAreaPhone' | 'sharedLineGroup'",
              ).describe(
                'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
              ),
            }),
            'path?': type('string').describe('Path of the call. '),
            'rate?': type('string').describe('Billing rate for the call.'),
            'recording_id?': type('string').describe('Unique identifier of the call recording.'),
            'recording_type?': type('1 | 2').describe(
              'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
            ),
            'result?': type('string').describe(
              'Result of the call. "call_connected" | "recorded" | "no_answer"',
            ),
            'site?': type({
              'id?': type('string').describe(
                'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
              ),
              'name?': type('string').describe(
                'Name of the site where the phone number is assigned.',
              ),
            }),
            'user_id?': type('string').describe('User ID of the call log owner.'),
            'waiting_time?': type('string').describe(
              'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
            ),
          }),
        )
          .array()
          .describe('Call Log'),
        'from?': type('string').describe('Date from which you would like to view the logs.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe('Total number of pages'),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call for each page.',
        ),
        'to?': type('string').describe('Date up to which you would like to view the phone log.'),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }).describe('Account Call Logs'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueues: t.procedure
    .input(type({ 'next_page_token?': 'string', 'page_size?': 'number.integer <= 100' }))
    .output(
      type({
        'call_queues?': type(
          type({
            'extension_number?': type('number.integer').describe(
              'Extension number assigned to the queue.',
            ),
            'id?': type('string').describe('Unique Identifier of the Call Queue.'),
            'name?': type('string').describe('Name of the Call Queue.'),
            'phone_numbers?': type(
              type({
                'id?': type('string').describe('Unique Identifier of the Phone number assigned.'),
                'number?': type('string').describe('Phone number.'),
                'source?': type("'internal' | 'external'").describe('Source'),
              }),
            )
              .array()
              .describe('Phone number(s) assigned to the call queue.'),
            'site?': type({
              'id?': type('string').describe(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
              ),
              'name?': type('string').describe(
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
              ),
            }),
            'status?': type("'active' | 'inactive'").describe(
              'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned from a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of records found for this query.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueues: t.procedure
    .input(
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
    )
    .output(
      type({
        'extension_number?': type('number.integer').describe(
          'Extension number assigned for the Call Queue.',
        ),
        'id?': type('string').describe('Unique Identifier of the Call Queue.'),
        'name?': type('string').describe('Name of the Call Queue.'),
        'status?': type('string').describe(
          'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueId: t.procedure
    .input(type({ callQueueId: 'string' }))
    .output(
      type({
        'extension_number?': type('number.integer').describe(
          'Extension number assigned to the Call Queue.',
        ),
        'id?': type('string').describe('Unique Identifier of the Call Queue.'),
        'members?': type({
          'common_area_phones?': type(
            type({
              'id?': type('string').describe(
                'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
              ),
              'name?': type('string').describe(
                'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
              ),
            }),
          ).array(),
          'users?': type(
            type({
              'id?': type('string').describe('User ID: Unique Identifier of the user.'),
              'level?': type("'manager' | 'user'").describe(
                'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
              ),
              'name?': type('string').describe('Name of the user.'),
              'receive_call?': type('boolean').describe(
                'Determines whether the user can receive calls or not.',
              ),
            }),
          ).array(),
        }),
        'name?': type('string').describe('Name of the Call Queue.'),
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique Identifier of the number.'),
            'number?': type('string').describe('Phone number.'),
            'source?': type("'internal' | 'external'").describe('Source'),
          }),
        ).array(),
        'site?': type({
          'id?': type('string').describe(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          ),
          'name?': type('string').describe(
            'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
          ),
        }),
        'status?': type("'active' | 'inactive'").describe('Status of the Call Queue.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueId: t.procedure
    .input(type({ callQueueId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCallQueuesCallQueueId: t.procedure
    .input(
      type({
        callQueueId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCallQueuesCallQueueIdManager: t.procedure
    .input(
      type({
        callQueueId: 'string',
        'member_id?': type('string').describe(
          'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdMembers: t.procedure
    .input(
      type({
        callQueueId: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembers: t.procedure
    .input(type({ callQueueId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdMembersMemberId: t.procedure
    .input(type({ callQueueId: 'string', memberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
    .input(
      type({
        callQueueId: 'string',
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbers: t.procedure
    .input(type({ callQueueId: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ callQueueId: 'string', phoneNumberId: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallQueuesCallQueueIdRecordings: t.procedure
    .input(
      type({
        callQueueId: 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'from?': type('string').describe('Start date.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call.',
        ),
        'recordings?': type(
          type({
            'callee_name?': type('string').describe('Contact name of the callee.'),
            'callee_number?': type('string').describe('Name of the callee.'),
            'callee_number_type?': type('string').describe(
              'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
            ),
            'caller_name?': type('string').describe('Name of the caller.'),
            'caller_number?': type('string').describe('Phone number of the caller.'),
            'caller_number_type?': type('string').describe(
              'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
            ),
            'date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the recording.'),
            'direction?': type('string').describe(
              'Direction of call. The value of this field can be either `outbound` or `inbound`.',
            ),
            'download_url?': type('string').describe(
              'URL using which the recording can be downloaded.',
            ),
            'duration?': type('number.integer').describe('Duration of the call.'),
            'id?': type('string').describe('Unique Identifier of the recording.'),
          }),
        ).array(),
        'to?': type('string').describe('End date.'),
        'total_records?': type('string').describe(
          'The total number of records returned for this API call.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCallingPlans: t.procedure
    .output(
      type({
        'calling_plans?': type(
          type({
            'assigned?': type('number.integer').describe('Total number of plan used.'),
            'available?': type('number.integer').describe(
              'Remaining number of calling plans that can be assigned.',
            ),
            'name?': type('string').describe('Name of the plan.'),
            'subscribed?': type('number.integer').describe(
              'Total number of plan subscriptions bought.',
            ),
            'type?': type('number.integer').describe(
              'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCommonAreaPhones: t.procedure
    .input(type({ 'page_size?': 'number.integer <= 100', 'next_page_token?': 'string' }))
    .output(
      type({
        'common_area_phones?': type(
          type({
            'calling_plans?': type(
              type({
                'name?': type('string').describe('Plan name.'),
                'type?': type('string').describe(
                  '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                ),
              }),
            ).array(),
            'device_type?': type('string').describe(
              'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
            ),
            'display_name?': type('string').describe('Display name of the common area phone.'),
            'id?': type('string').describe('Unique Identifier of the common area phone.'),
            'mac_address?': type('string').describe(' Mac address or serial number.'),
            'phone_numbers?': type(
              type({
                'id?': type('string').describe('Unique Identifier of the Phone number.'),
                'number?': type('string').describe('Phone number.'),
                'source?': type("'internal' | 'external'").describe(
                  'Phone number source. The value can be either `internal` or `external`.',
                ),
              }),
            ).array(),
            'site?': type({
              'id?': type('string').describe(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
              ),
              'name?': type('string').describe('Name of the site.'),
            }),
            'status?': type('string').describe(
              'Status of the common area phone. It can be either `online` or `offline`.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer').describe(
          'Total number of records returned from a single API call.',
        ),
        'total_records?': type('number.integer <= 100').describe(
          'Total number of records found for this query.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneCommonAreaPhones: t.procedure
    .input(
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
    )
    .output(
      type({
        'display_name?': type('string').describe('Display name of the common area phone.'),
        'id?': type('string').describe('Unique Identifier of the common area phone.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(type({ commonAreaPhoneId: 'string' }))
    .output(
      type({
        'device_type?': type('string').describe('Type of device (manufacturer name + model name).'),
        'id?': type('string').describe('Unique Identifier of the common area phone.'),
        'mac_address?': type('string').describe(' Mac address or serial number.'),
        'name?': type('string').describe('Display name of the common area phone.'),
        'provision?': type({
          'sip_accounts?': type(
            type({
              'authorization_id?': type('string').describe(
                'Authorization ID of the SIP account provided in the provisioning process.',
              ),
              'outbound_proxy?': type('string').describe(
                'Outbound proxy provided in the provisioning process.',
              ),
              'password?': type('string').describe(
                'Password entered during the  provisioning process. ',
              ),
              'sip_domain?': type('string').describe(
                'SIP Domain provided in the provisioning process.<br> \n ',
              ),
              'user_name?': type('string').describe(
                'User name of the SIP account provided in the provisioning process.',
              ),
            }),
          )
            .array()
            .describe(
              'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
            ),
          'type?': type("'assisted' | 'ztp' | 'manual'").describe(
            '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
          ),
          'url?': type('string').describe(
            'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
          ),
        }).describe('Provisioning information of the common area phone.'),
        'site?': type({
          'id?': type('string').describe(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          ),
          'name?': type('string').describe('Name of the site.'),
        }),
        'status?': type('string').describe(
          'Status of the common area phone. It can be either `online` or `offline`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(type({ commonAreaPhoneId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneCommonAreaPhonesCommonAreaPhoneId: t.procedure
    .input(
      type({
        commonAreaPhoneId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPhoneCompanyNumber: t.procedure
    .input(
      type({
        'phone_number?': type('string').describe(
          'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevices: t.procedure
    .input(
      type({
        type: "'assigned' | 'unassigned'",
        'next_page_token?': 'string',
        'page_size?': 'number.integer <= 300',
      }),
    )
    .output(
      type({
        'devices?': type(
          type({
            'assignee?': type({
              'extension_number?': type('number.integer').describe(
                'Extension number of the Zoom Phone used by the user.',
              ),
              'id?': type('string').describe(
                'User ID of the user to whom the device has been assigned.',
              ),
              'name?': type('string').describe('Name of the user.'),
            }),
            'device_type?': type('string').describe(
              'Includes manufacturer name and the model name.',
            ),
            'display_name?': type('string').describe('Display name of the device.'),
            'id?': type('string').describe('Device ID - Unique Identifier of the Device.'),
            'mac_address?': type('string').describe('MAC address or serial number of the device.'),
            'site?': type({
              'id?': type('string').describe(
                'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
              ),
              'name?': type('string').describe(
                'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
              ),
            }),
            'status?': type("'online' | 'offline'").describe(
              'Status of the device. The value is either `online` or `offline`.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned with a single API call.',
        ),
        'total_records?': type('string').describe(
          'The total number of records found for the query across all pages.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneDevices: t.procedure
    .input(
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneDevicesDeviceId: t.procedure
    .input(type({ deviceId: 'string' }))
    .output(
      type({
        'assignee?': type({
          'extension_number?': type('number.integer').describe(
            'Extension number of the Zoom Phone used by the user.',
          ),
          'id?': type('string').describe(
            'User ID of the user to whom the device has been assigned.',
          ),
          'name?': type('string').describe('Name of the user.'),
        }).describe('User to whom the device has been assigned.'),
        'device_type?': type('string').describe('Includes manufacturer name and the model name.'),
        'display_name?': type('string').describe('Display name of the device.'),
        'id?': type('string').describe('Device ID - Unique Identifier of the Device.'),
        'mac_address?': type('string').describe('MAC address or serial number of the device.'),
        'provision?': type({
          'sip_accounts?': type(
            type({
              'authorization_id?': type('string').describe(
                'Authorization ID of the SIP account provided in the provisioning process.',
              ),
              'outbound_proxy?': type('string').describe(
                'Outbound proxy provided in the provisioning process.',
              ),
              'password?': type('string').describe(
                'Password entered during the  provisioning process. ',
              ),
              'shared_line?': type({
                'alias?': type('string').describe('Alias.'),
                'line_subscription?': type({
                  'display_name?': type('string').describe('Display name.'),
                  'extension_number?': type('number.integer').describe('Extension number.'),
                  'phone_number?': type('string').describe('Phone number.'),
                }).describe('Line subscription.'),
                'outbound_caller_id?': type('string').describe('Outbound caller ID.'),
              }).describe(
                'Return additional provisioning information with generic device SIP credentials.',
              ),
              'sip_domain?': type('string').describe(
                'SIP Domain provided in the provisioning process.<br> \n ',
              ),
              'user_name?': type('string').describe(
                'User name of the SIP account provided in the provisioning process.',
              ),
            }),
          )
            .array()
            .describe(
              'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
            ),
          'type?': type("'assisted' | 'ztp' | 'manual'").describe(
            '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
          ),
          'url?': type('string').describe(
            'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
          ),
        }).describe('Provisioning information of a device.'),
        'site?': type({
          'id?': type('string').describe(
            'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
          ),
          'name?': type('string').describe(
            'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
          ),
        }),
        'status?': type("'online' | 'offline'").describe(
          'Status of the device. The value is either `online` or `offline`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneDevicesDeviceId: t.procedure
    .input(type({ deviceId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneDevicesDeviceId: t.procedure
    .input(
      type({
        deviceId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogs: t.procedure
    .input(
      type({
        'from?': 'string',
        'to?': 'string',
        'site_id?': 'string',
        'quality_type?': 'string',
        'page_size?': 'number.integer <= 100',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'call_logs?': type(
          type({
            'call_id?': type('string').describe('Unique identifier of the phone call.'),
            'callee?': type({
              'codec?': type('string').describe('Audio codec.'),
              'device_type?': type('string').describe('Device type.'),
              'extension_number?': type('string').describe('Full extension number of the callee.'),
              'headset?': type('string').describe('Headset used for the call by the callee.'),
              'isp?': type('string').describe('ISP.'),
              'microphone?': type('string').describe('Microphone used for the call by the callee.'),
              'phone_number?': type('string').describe(
                'Phone number of the callee in E164 format.',
              ),
              'site_id?': type('string').describe(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
              ),
            }).describe('Callee object contains information of the calee.'),
            'caller?': type({
              'codec?': type('string').describe('Audio codec.'),
              'device_type?': type('string').describe('Device type.'),
              'extension_number?': type('string').describe('Full extension number of the caller.'),
              'headset?': type('string').describe('Headset used for the call by the caller.'),
              'isp?': type('string').describe('ISP.'),
              'microphone?': type('string').describe('Microphone used for the call by the caller.'),
              'phone_number?': type('string').describe(
                'Phone number of the caller in E164 format.',
              ),
              'site_id?': type('string').describe(
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
              ),
            }).describe('Caller object contains information of the caller.'),
            'date_time?': type('string').describe('Date and time at which the call started.'),
            'direction?': type('string').describe(
              'Direction of the call. The value of this field can be either `internal` or `outbound`.',
            ),
            'duration?': type('number.integer').describe('Duration of the call in seconds.'),
            'mos?': type('string').describe(
              'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
            ),
          }),
        )
          .array()
          .describe('Call logs.'),
        'from?': type('string').describe('Start date for the report in `yyyy-mm-dd` format.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single call.',
        ),
        'to?': type('string').describe('End date for the report in `yyyy-mm-dd` format.'),
        'total_records?': type('number.integer').describe(
          'The total number of records available across all pages.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallIdQos: t.procedure
    .input(type({ callId: 'string' }))
    .output(
      type({
        'call_id?': type('string').describe('Unique identifier of the phone call.'),
        'callee_qos?': type({
          'receiving?': type(
            type({
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date and time at which the QoS was received.'),
              'qos?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second in kbps that can be transmitted along a digital network.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                ),
                'mos?': type('string').describe(
                  'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                ),
                'network_delay?': type('string').describe(
                  'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                ),
              }),
            }),
          )
            .array()
            .describe('QoS received by the callee.'),
          'sending?': type(
            type({
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date and time at which the QoS was delivered.'),
              'qos?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                ),
                'mos?': type('string').describe(
                  'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                ),
                'network_delay?': type('string').describe(
                  'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                ),
              }),
            }),
          )
            .array()
            .describe('QoS sent by the callee.'),
        }),
        'caller_qos?': type({
          'receiving?': type(
            type({
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date and time at which the QoS was received.'),
              'qos?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second in kbps that can be transmitted along a digital network.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                ),
                'mos?': type('string').describe(
                  'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                ),
                'network_delay?': type('string').describe(
                  'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                ),
              }),
            }),
          )
            .array()
            .describe('QoS received by the caller.'),
          'sending?': type(
            type({
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date and time at which the QoS was delivered.'),
              'qos?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second in kbps that can be transmitted along a digital network.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                ),
                'mos?': type('string').describe(
                  'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                ),
                'network_delay?': type('string').describe(
                  'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                ),
              }),
            }),
          )
            .array()
            .describe('QoS sent by the caller.'),
        }).describe(
          'Quality of Service object that represents the call quality data of the caller.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneMetricsCallLogsCallId: t.procedure
    .input(type({ call_id: 'string' }))
    .output(
      type({
        'call_id?': type('string').describe('Unique identifier of the phone call.'),
        'callee?': type({
          'codec?': type('string').describe('Audio codec.'),
          'device_type?': type('string').describe('Device type.'),
          'extension_number?': type('string').describe('Full extension number of the callee.'),
          'headset?': type('string').describe('Headset used for the call by the callee.'),
          'isp?': type('string').describe('ISP.'),
          'microphone?': type('string').describe('Microphone used for the call by the callee.'),
          'phone_number?': type('string').describe('Phone number of the callee in E164 format.'),
          'site_id?': type('string').describe(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
          ),
        }).describe('Callee object contains information of the calee.'),
        'caller?': type({
          'codec?': type('string').describe('Audio codec.'),
          'device_type?': type('string').describe('Device type.'),
          'extension_number?': type('string').describe('Full extension number of the caller.'),
          'headset?': type('string').describe('Headset used for the call by the caller.'),
          'isp?': type('string').describe('ISP.'),
          'microphone?': type('string').describe('Microphone used for the call by the caller.'),
          'phone_number?': type('string').describe('Phone number of the caller in E164 format.'),
          'site_id?': type('string').describe(
            'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
          ),
        }).describe('Caller object contains information of the caller.'),
        'date_time?': type('string').describe('Date and time at which the call started.'),
        'direction?': type('string').describe(
          'Direction of the call. The value of this field can be either `internal` or `outbound`.',
        ),
        'duration?': type('number.integer').describe('Duration of the call in seconds.'),
        'mos?': type('string').describe(
          'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      type({
        'next_page_token?': 'string',
        'type?': "'assigned' | 'unassigned' | 'all'",
        'extension_type?': "'user' | 'callQueue' | 'autoReceptionist' | 'commonAreaPhone'",
        'page_size?': 'number.integer <= 100',
        'number_type?': "'toll' | 'tollfree'",
        'pending_numbers?': 'boolean',
        'site_id?': 'string',
      }),
    )
    .output(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call.',
        ),
        'phone_numbers?': type(
          type({
            'assignee?': type({
              'extension_number?': type('number.integer').describe(
                'Extension number of the Phone.',
              ),
              'id?': type('string').describe(
                'Unique Identifier of the user to whom the number has been assigned.',
              ),
              'name?': type('string').describe(
                'Name of the user to whom the number has been assigned.',
              ),
              'type?': type(
                "'user' | 'callQueue' | 'autoReceptionist' | 'commonAreaPhone'",
              ).describe(
                'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
              ),
            }),
            'capability?': type('string[]').describe(
              'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
            ),
            'carrier?': type({
              'code?': type('string').describe('The carrier code.'),
              'name?': type('string').describe(
                'Name of the carrier to which the phone number is assigned.',
              ),
            }).describe('Displayed when the `type` request parameter is `byoc`.'),
            'display_name?': type('string').describe('The display name for the phone number.'),
            'id?': type('string').describe('Unique Identifier of the Phone Number.'),
            'location?': type('string').describe(
              'Location (city, state and country) where the Phone number is assigned.',
            ),
            'number?': type('string').describe('Phone number in E164 format.'),
            'number_type?': type("'toll' | 'tollfree'").describe(
              'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
            ),
            'sip_group?': type({
              'id?': type('string').describe(
                'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
              ),
              'name?': type('string').describe(
                'Name of the SIP group for which the phone number is assigned.',
              ),
            }).describe('Displayed when the `type` request parameter is `byoc`.'),
            'site?': type({
              'id?': type('string').describe(
                'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
              ),
              'name?': type('string').describe(
                'Name of the site where the phone number is assigned.',
              ),
            }),
            'source?': type("'internal' | 'external'").describe('Source of phone number.'),
            'status?': type("'pending' | 'available'").describe('Status of the number.'),
          }),
        ).array(),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbersNumberId: t.procedure
    .input(type({ numberId: 'string' }))
    .output(
      type({
        'assignee?': type({
          'extension_number?': type('number.integer').describe('Extension number of the Phone.'),
          'id?': type('string').describe(
            'Unique Identifier of the user to whom the number has been assigned.',
          ),
          'name?': type('string').describe(
            'Name of the user to whom the number has been assigned.',
          ),
          'type?': type("'user' | 'callQueue' | 'autoReceptionist' | 'commonAreaPhone'").describe(
            'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
          ),
        }),
        'capability?': type('string[]').describe(
          'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
        ),
        'display_name?': type('string').describe('The display name for the phone number.'),
        'id?': type('string').describe('Unique Identifier of the Phone Number.'),
        'location?': type('string').describe(
          'Location (city, state and country) where the Phone number is assigned.',
        ),
        'number?': type('string').describe('Phone number in E164 format.'),
        'number_type?': type("'toll' | 'tollfree'").describe(
          'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
        ),
        'site?': type({
          'id?': type('string').describe(
            'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
          ),
          'name?': type('string').describe('Name of the site where the phone number is assigned.'),
        }),
        'source?': type("'internal' | 'external'").describe('Source of phone number.'),
        'status?': type("'pending' | 'available'").describe('Status of the number.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumbersNumberId: t.procedure
    .input(
      type({
        numberId: 'string',
        'capability?': type('string[]').describe(
          'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
        ),
        'display_name?': type('string').describe('Phone number display name.'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneRecordings: t.procedure
    .input(
      type({
        'page_size?': 'number.integer',
        'next_page_token?': 'string',
        'from?': 'string',
        'to?': 'string',
        'owner_type?': 'string',
        'recording_type?': 'string',
        'site_id?': 'string',
      }),
    )
    .output(
      type({
        'next_page_token?': type('string').describe('The current page number of returned records.'),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        ),
        'recordings?': type(
          type({
            'callee_name?': type('string').describe('The contact name of the callee.'),
            'callee_number?': type('string').describe('The phone number of the callee.'),
            'callee_number_type?': type('1 | 2').describe(
              "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
            ),
            'caller_name?': type('string').describe('The contact name of the caller.'),
            'caller_number?': type('string').describe('The phone number associated to the caller.'),
            'caller_number_type?': type('1 | 2').describe(
              'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
            ),
            'date_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time when the recording was received.'),
            'direction?': type("'inbound' | 'outbound'").describe(
              'The direction of the call. Values: `inbound` or `outbound`.',
            ),
            'download_url?': type('string').describe('The download URL for the recording.'),
            'duration?': type('number.integer').describe('The duration of the recording.'),
            'id?': type('string').describe('Unique identifier of the recording.'),
            'owner?': type({
              'extension_number?': type('string').describe(
                'The extension number associated to the call number.',
              ),
              'id?': type('string').describe("The owner's ID."),
              'name?': type('string').describe('Name of the owner.'),
              'type?': type("'user' | 'call queue'").describe(
                'The owner type: `user` or `call queue`.',
              ),
            }).describe('The owner of the recording.'),
            'recording_type?': type('string').describe(
              'The recording type. The allowed values are `OnDemand` or `Automatic`.',
            ),
            'site?': type({
              'id?': type('string').describe('The site ID.'),
              'name?': type('string').describe('The site name.'),
            }),
          }),
        ).array(),
        'total_records?': type('number.integer').describe('Total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneReportsOperationlogs: t.procedure
    .input(
      type({
        'from?': 'string',
        'to?': 'string',
        'category_type?': 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The amount of records returns within a single API call. ',
          ),
        }).describe('Pagination object.'),
      ).and(
        type({
          'operation_logs?': type(
            type({
              'action?': type('string').describe('Action that was performed.'),
              'category_type?': type('string').describe('Category type of the operation.'),
              'operation_detail?': type('string').describe('Operation detail.'),
              'operator?': type('string').describe('The user who performed the operation.'),
              'time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which the operation was performed.'),
            }),
          )
            .array()
            .describe('Array of operation log objects'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplates: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'site_id?': 'string',
      }),
    )
    .output(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
        ),
        'templates?': type(
          type({
            'description?': type('string').describe('Template description.'),
            'id?': type('string').describe('Unique identifier of the template.'),
            'name?': type('string').describe('Template name.'),
            'type?': type(
              "'user' | 'group' | 'autReceptionist' | 'commonArea' | 'zr' | 'interop'",
            ).describe(
              'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
            ),
          }),
        ).array(),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSettingTemplates: t.procedure
    .input(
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
    )
    .output(
      type({
        'description?': type('string').describe('Template description.'),
        'id?': type('string').describe('Template ID.'),
        'name?': type('string').describe('Template name.'),
        'type?': type('string').describe(
          'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSettingTemplatesTemplateId: t.procedure
    .input(type({ templateId: 'string', 'custom_query_fields?': 'string' }))
    .output(
      type({
        'description?': type('string').describe('The description of the template.'),
        'id?': type('string').describe('Specify the template ID.'),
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
            'enable?': type('boolean').describe('Enable automatic call recording.'),
            'recording_calls?': type('string').describe('Values: inbound, outbound, both.'),
            'recording_start_prompt?': type('boolean').describe(
              'Play a prompt to call participants when the recording has started.',
            ),
            'recording_transcription?': type('boolean').describe(
              'Allow call recording transcription.',
            ),
          }),
          'sms?': type({
            'enable?': type('boolean').describe('Allow user to send and receive messages.'),
            'international_sms?': 'boolean',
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
        'type?': type(
          "'user' | 'group' | 'autoReceptionist' | 'commonArea' | 'zr' | 'interop'",
        ).describe(
          'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
        ),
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
                  'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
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
                'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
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
                'enable?': 'boolean',
                'id?': type('string').describe(
                  'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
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
                'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
              ),
            }),
          }),
          'desk_phone?': type({ 'pin_code?': type('string').describe('Pin code.') }),
          'hold_music?': type("'default' | 'disable'").describe(
            'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSettingTemplatesTemplateId: t.procedure
    .input(
      type({
        templateId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroups: t.procedure
    .input(type({ 'page_size?': 'number.integer <= 300', 'next_page_token?': 'string' }))
    .output(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned within a single API call.',
        ),
        'shared_line_groups?': type(
          type({
            'display_name?': type('string').describe('Display Name of the Shared Line Group.'),
            'extension_number?': type('number.integer').describe(
              'Extension number assigned to the Shared Line Group.',
            ),
            'id?': type('string').describe('Unique Identifier of the Shared Line Group.'),
            'phone_numbers?': type(
              type({
                'id?': type('string').describe('Unique identifier of the phone number.'),
                'number?': type('string').describe('Phone number in E164 format.'),
                'status?': type("'pending' | 'available'").describe('Status of the number.'),
              }),
            )
              .array()
              .describe('Phone Numbers Assigned to the Shared Line Group.'),
            'site?': type({
              'id?': type('string').describe(
                'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
              ),
              'name?': type('string').describe('Name of the Site.'),
            }),
            'status?': type("'active' | 'inactive'").describe('Status of the Shared Line Group.'),
          }),
        ).array(),
        'total_records?': type('number.integer').describe(
          'Total records found in the response for this request.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroups: t.procedure
    .input(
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(type({ sharedLineGroupId: 'string' }))
    .output(
      type({
        'display_name?': type('string').describe('Display Name of the Shared Line Group.'),
        'extension_number?': type('number.integer').describe(
          'Extension number assigned to the Shared Line Group.',
        ),
        'id?': type('string').describe('Unique Identifier of the Shared Line Group.'),
        'members?': type({
          'common_area_phones?': type(
            type({
              'id?': type('string').describe(
                'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
              ),
              'name?': type('string').describe(
                'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
              ),
            }),
          )
            .array()
            .describe(
              '[Common Area Phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) that are members of the shared line group.',
            ),
          'users?': type(
            type({
              'id?': type('string').describe('Unique identifier of the user.'),
              'name?': type('string').describe('Name of the user.'),
            }),
          )
            .array()
            .describe('Users who are members of the Shared Line Group.'),
        }).describe(
          'View current [members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_3ffbbb77-a009-4c09-91e4-81fc264b61d6) of the shared line group.',
        ),
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique identifier of the phone number.'),
            'number?': type('string').describe('Phone number in E164 format.'),
          }),
        )
          .array()
          .describe('Object representing information about phone number(s) assigned to the group.'),
        'primary_number?': type('string').describe(
          'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
        ),
        'site?': type({
          'id?': type('string').describe(
            'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
          ),
          'name?': type('string').describe('Name of the Site.'),
        }).describe('Site assigned to the Shared Line Group.'),
        'status?': type("'active' | 'inactive'").describe('Status of the Shared Line Group.'),
        'timezone?': type('string').describe('Timezone used for the Business Hours.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(type({ sharedLineGroupId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSharedLineGroupsSharedLineGroupId: t.procedure
    .input(
      type({
        sharedLineGroupId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
    .input(
      type({
        sharedLineGroupId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembers: t.procedure
    .input(type({ sharedLineGroupId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberId: t.procedure
    .input(type({ sharedLineGroupId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbers: t.procedure
    .input(
      type({
        sharedLineGroupId: 'string',
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Unique Identifier of the phone number.'),
            'number?': type('string').describe('Phone number.'),
          }),
        )
          .array()
          .describe('Phone number(s) to be assigned to the Shared Line Group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ sharedLineGroupId: 'string', phoneNumberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSipTrunkTrunks: t.procedure
    .input(type({ 'next_page_token?': 'string', 'page_size?': 'number.integer <= 300' }))
    .output(
      type({
        'byoc_sip_trunk?': type(
          type({
            'carrier?': type('string').describe('Name of the carrier.'),
            'carrier_account?': type('string').describe('The account associated to the carrier.'),
            'id?': type('string').describe('The unique SIP Trunk ID.'),
            'name?': type('string').describe('The display name of the SIP Trunk.'),
            'region?': type('string').describe('The region of the carrier.'),
            'sbc_label?': type('string').describe(
              'The Session Border Controller (SBC) routing label.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
        ),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSites: t.procedure
    .input(type({ 'page_size?': 'number.integer <= 300', 'next_page_token?': 'string' }))
    .output(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('string').describe(
          'The number of records returned within a single API call.',
        ),
        'sites?': type(
          type({
            'country?': type({
              'code?': type('string').describe(
                'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
              ),
              'name?': type('string').describe('Name of the country.'),
            }).describe('Site country'),
            'id?': type('string').describe('Site ID. Unique Identifier of the site.'),
            'main_auto_receptionist?': type({
              'extension_id?': type('string').describe('Extension ID'),
              'extension_number?': type('string').describe('Extension number'),
              'id?': type('string').describe(
                'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
              ),
              'name?': type('string').describe('Name of the auto receptionist.'),
            }).describe('Auto Receptionist for each site.'),
            'name?': type('string').describe('Name of the Site.'),
            'site_code?': type('string').describe('Site Code'),
          }),
        )
          .array()
          .describe('List of site(s).'),
        'total_records?': type('string').describe('Total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneSites: t.procedure
    .input(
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
    )
    .output(
      type({
        'id?': type('string').describe('Site ID: Unique Identifier of a site.'),
        'name?': type('string').describe('Name of the site.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneSitesSiteId: t.procedure
    .input(type({ siteId: 'string' }))
    .output(
      type({
        'country?': type({
          'code?': type('string').describe(
            'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
          ),
          'name?': type('string').describe('Name of the country.'),
        }).describe('Site country'),
        'id?': type('string').describe('Site ID. Unique Identifier of the site.'),
        'main_auto_receptionist?': type({
          'extension_id?': type('string').describe('Extension ID'),
          'extension_number?': type('number.integer').describe('Extension number'),
          'id?': type('string').describe('Unique Identifier of the Auto Receptionist.'),
          'name?': type('string').describe('Name of the auto receptionist.'),
        }).describe(
          '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
        ),
        'name?': type('string').describe('Name of the Site.'),
        'short_extension?': type({
          'length?': type('number.integer').describe(
            'The length of short extension number for the site.',
          ),
        }).describe('Short extension of the phone site.'),
        'site_code?': type('number.integer').describe(
          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneSitesSiteId: t.procedure
    .input(type({ siteId: 'string', transfer_site_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneSitesSiteId: t.procedure
    .input(
      type({
        siteId: 'string',
        'name?': type('string').describe('Name of the site.'),
        'site_code?': type('number.integer').describe(
          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsers: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 100',
        'next_page_token?': 'string',
        'site_id?': 'string',
      }),
    )
    .output(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'The number of records returned from a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total records found for this query.',
        ),
        'users?': type(
          type({
            'calling_plans?': type(
              type({
                'name?': type('string').describe(
                  'Name of the calling plan that user is enrolled in.',
                ),
                'type?': type('string').describe('Type of calling plan that user is enrolled in.'),
              }),
            ).array(),
            'email?': type('string.email').describe('Email address of the user.'),
            'extension_number?': type('number.integer').describe(
              "Extension number assigned to the user's Zoom phone number.",
            ),
            'id?': type('string').describe('Unique Identifier of the user (userId).'),
            'name?': type('string').describe('Name of the user.'),
            'phone_user_id?': type('string').describe('Zoom Phone Identifier of the user.'),
            'site?': type({
              'id?': type('string').describe(
                'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
              ),
              'name?': type('string').describe('Name of the site.'),
            }),
            'status?': type('string').describe(
              "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        'calling_plan?': type(
          type({
            'type?': type('number.integer').describe(
              'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
            ),
          }),
        )
          .array()
          .describe('Calling Plan of the user'),
        'email?': type('string').describe('Email address of the user.'),
        'extension_number?': type('number.integer').describe('Extension number'),
        'id?': type('string').describe('Zoom User Id.'),
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('Phone Number Id'),
            'number?': type('string').describe('Phone number'),
          }),
        ).array(),
        'phone_user_id?': type('string').describe('Zoom Phone User Id.'),
        'site_admin?': type('boolean').describe(
          'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
        ),
        'site_id?': type('string').describe(
          'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
        ),
        'status?': type("'activate' | 'deactivate'").describe(
          'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
        ),
      }).describe('Zoom User Profile'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'extension_number?': type('string').describe(
          'The extension number of the user. The number must be complete (i.e. site number + short extension).',
        ),
        'site_id?': type('string').describe(
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdCallLogs: t.procedure
    .input(
      type({
        userId: 'string',
        'page_size?': 'number.integer <= 300',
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
    )
    .output(
      type({
        'call_logs?': type(
          type({
            'accepted_by?': type({
              'extension_number?': 'string',
              'location?': 'string',
              'name?': 'string',
              'number_type?': 'string',
              'phone_number?': 'string',
            }).describe('Indicates who accepted the call.'),
            'call_id?': type('string').describe('Unique identifier of the phone call.'),
            'callee_name?': type('string').describe('Contact name of callee'),
            'callee_number?': type('string').describe('Number of callee'),
            'callee_number_type?': type('string').describe(
              "Type of callee's number. 1 - internal | 2 - external",
            ),
            'caller_name?': type('string').describe('Contact name of caller'),
            'caller_number?': type('string').describe('Number of caller'),
            'caller_number_type?': type('string').describe(
              "Type of caller's number. 1 - internal | 2 - external",
            ),
            'charge?': type('string').describe('Billing charge for the call.'),
            'client_code?': type('string').describe('Client code.'),
            'date_time?': type('string').describe('Start time of the call'),
            'direction?': type('string').describe('Direction of the call. "inbound" | "outbound"'),
            'duration?': type('number.integer').describe('Duration of the call in seconds.'),
            'forwarded_by?': type({
              'extension_number?': 'string',
              'location?': 'string',
              'name?': 'string',
              'number_type?': 'string',
              'phone_number?': 'string',
            }).describe('Indicates where the call was forwarded from.'),
            'forwarded_to?': type({
              'extension_number?': 'string',
              'location?': 'string',
              'name?': 'string',
              'number_type?': 'string',
              'phone_number?': 'string',
            }).describe('Indicates who the call was forwarded to.'),
            'has_recording?': type('boolean').describe('Whether the call has a recording or not.'),
            'has_voicemail?': type('boolean').describe('Whether the call has voicemail or not.'),
            'id?': type('string').describe('Call Log ID'),
            'outgoing_by?': type({
              'extension_number?': 'string',
              'location?': 'string',
              'name?': 'string',
              'number_type?': 'string',
              'phone_number?': 'string',
            }),
            'path?': type('string').describe('Path of the call log.'),
            'rate?': type('string').describe('Billing rate for the call.'),
            'recording_type?': type('string').describe(
              'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
            ),
            'result?': type('string').describe(
              'Result of the call. "call_connected" | "recorded" | "no_answer"',
            ),
            'site?': type({
              'id?': type('string').describe(
                'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
              ),
              'name?': type('string').describe(
                'Name of the site where the phone number is assigned.',
              ),
            }),
            'user_id?': type('string').describe('User ID or user email.'),
            'waiting_time?': type('number.integer').describe(
              'Waiting time for the call, in seconds.',
            ),
          }),
        )
          .array()
          .describe('Call Log'),
        'from?': type('string').describe('Date from which you would like to view the logs.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe('Total number of pages'),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call for each page.',
        ),
        'to?': type('string').describe('Date up to which you would like to view the phone log.'),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }).describe('Phone User Call Logs'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallLogsCallLogId: t.procedure
    .input(type({ userId: 'string', callLogId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdCallingPlans: t.procedure
    .input(
      type({
        userId: 'string',
        'calling_plans?': type(
          type({
            'type?': type('string').describe(
              '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
            ),
          }),
        ).array(),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdCallingPlansType: t.procedure
    .input(type({ userId: 'string', type: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdPhoneNumbers: t.procedure
    .input(
      type({
        userId: 'string',
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('ID for phone number'),
            'number?': type('string').describe('Phone number in E164 format.'),
          }),
        ).array(),
      }),
    )
    .output(
      type({
        'phone_numbers?': type(
          type({
            'id?': type('string').describe('ID of the phone number'),
            'number?': type('string').describe('The phone number that is assigned to the user.'),
          }),
        )
          .array()
          .describe('Assigned phone number'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdPhoneNumbersPhoneNumberId: t.procedure
    .input(type({ userId: 'string', phoneNumberId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdRecordings: t.procedure
    .input(
      type({
        userId: 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date for the query.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe('Total number of pages.'),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call for each page.',
        ),
        'recordings?': type(
          type({
            'callee_name?': type('string').describe('Contact name of callee'),
            'callee_number?': type('string').describe('Number of callee'),
            'callee_number_type?': type('string').describe(
              "Type of callee's number. 1 - internal | 2 - external",
            ),
            'caller_name?': type('string').describe('Contact name of caller'),
            'caller_number?': type('string').describe('Number of caller'),
            'caller_number_type?': type('string').describe(
              "Type of caller's number. 1 - internal | 2 - external",
            ),
            'date_time?': type('string').describe('Date and time at which the record is received'),
            'direction?': type('string').describe('Direction of the call. "inbound" | "outbound"'),
            'download_url?': type('string').describe(
              "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
            ),
            'duration?': type('string').describe(
              'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
            ),
            'id?': type('string').describe('ID of recording'),
          }),
        )
          .array()
          .describe('Recordings'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('End date.'),
        'total_records?': type('number.integer').describe('The total number of records returned.'),
      }).describe('Phone User Recordings'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdSettings: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        'area_code?': type('string').describe('Area Code of User'),
        'company_number?': type('string').describe(
          "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
        ),
        'desk_phone?': type({
          'keys_positions?': type({
            'primary_number?': type('string').describe('Primary number of the user.'),
          }),
        }).describe('Contains information on phones or devices provisioned for the user.'),
        'outbound_caller?': type({
          'number?': type('string').describe('Outbound calling number'),
        }).describe('Outbound Caller Info'),
        'outbound_caller_ids?': type({
          'is_default?': type('boolean').describe(
            'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
          ),
          'name?': type('string').describe('Outbound caller name.'),
          'number?': type('string').describe('Outbound caller number.'),
        }),
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'The user that is allowed to access voicemail messages for the extension.',
          ),
          'delete?': type('boolean').describe(
            'Specifies whether the user has delete permissions. The default is **false**.',
          ),
          'download?': type('boolean').describe(
            'Specifies whether the user has download permissions. The default is **false**.',
          ),
          'shared_id?': type('string').describe(
            'Unique identifier of the shared voicemail that the user can access.',
          ),
        }).describe(
          '[Shared voicemail access](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) assigned to user.',
        ),
      }).describe('Phone User Setting'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneUsersUserIdSettingsSettingType: t.procedure
    .input(
      type({
        userId: 'string',
        settingType: 'string',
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
    )
    .output(
      type({
        'voice_mail?': type({
          'access_user_id?': type('string').describe(
            'The user that is allowed to access voicemail messages for the extension.',
          ),
          'delete?': type('boolean').describe(
            'Specifies whether the user has delete permissions. The default is **false**.',
          ),
          'download?': type('boolean').describe(
            'Specifies whether the user has download permissions. The default is **false**.',
          ),
          'shared_id?': type('string').describe(
            'Unique identifier of the voicemail that the user can access.',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneUsersUserIdSettingsSettingType: t.procedure
    .input(type({ userId: 'string', settingType: 'string', shared_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneUsersUserIdSettingsSettingType: t.procedure
    .input(
      type({
        settingType: 'string',
        userId: 'string',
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
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneUsersUserIdVoiceMails: t.procedure
    .input(
      type({
        userId: 'string',
        'page_size?': 'number.integer <= 300',
        'status?': "'all' | 'read' | 'unread'",
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date for the query.'),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe('Total number of page'),
        'page_size?': type('number.integer').describe('Size of each page'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('End date.'),
        'total_records?': type('number.integer').describe('Total number of records'),
        'voice_mails?': type(
          type({
            'callee_name?': type('string').describe('Contact name of callee'),
            'callee_number?': type('string').describe('Number of callee'),
            'callee_number_type?': type('string').describe(
              "Type of callee's number. 1 - internal | 2 - external",
            ),
            'caller_name?': type('string').describe('Contact name of caller'),
            'caller_number?': type('string').describe('Number of caller '),
            'caller_number_type?': type('string').describe(
              "Type of caller's number. 1 - internal | 2 - external",
            ),
            'date_time?': type('string').describe('Date the voice mail started'),
            'download_url?': type('string').describe('Download url of attachment'),
            'duration?': type('string').describe(
              'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
            ),
            'id?': type('string').describe('Id of voice mail'),
            'status?': type("'read' | 'unread'").describe(
              "Status of the voice mail. Can be either 'read' or 'unread'",
            ),
          }),
        )
          .array()
          .describe('Voice Mails'),
      }).describe('Phone User Voice Mails'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneVoiceMailsVoicemailId: t.procedure
    .input(type({ voicemailId: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
