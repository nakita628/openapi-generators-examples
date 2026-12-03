import { t, type UnwrapSchema } from 'elysia'

export const PhoneModel = {
  addAutoReceptionistBody: t.Object({
    name: t.String({ description: 'Provide a name to help identify the auto receptionist.' }),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
      }),
    ),
  }),
  addAutoReceptionistResponse201: t.Object({
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: ' Extension number assigned to the auto receptionist.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Auto receptionist ID. Unique Identifier of the auto receptionist.',
      }),
    ),
    name: t.Optional(t.String({ description: ' Name of the auto receptionist.' })),
  }),
  updateAutoReceptionistParams: t.Object({ autoReceptionistId: t.String() }),
  updateAutoReceptionistBody: t.Object({
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
      }),
    ),
    name: t.Optional(
      t.String({ maxLength: 32, description: 'Display name of the auto receptionist.' }),
    ),
  }),
  updateAutoReceptionistResponse204: t.Unknown(),
  assignPhoneNumbersAutoReceptionistParams: t.Object({ autoReceptionistId: t.String() }),
  assignPhoneNumbersAutoReceptionistBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique Identifier of the Phone number.' })),
          number: t.Optional(t.String({ description: 'Phone number in e164 format.' })),
        }),
        {
          description:
            'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
        },
      ),
    ),
  }),
  assignPhoneNumbersAutoReceptionistResponse204: t.Unknown(),
  unassignAllPhoneNumsAutoReceptionistParams: t.Object({ autoReceptionistId: t.String() }),
  unassignAllPhoneNumsAutoReceptionistResponse204: t.Unknown(),
  unassignAPhoneNumAutoReceptionistParams: t.Object({
    autoReceptionistId: t.String(),
    phoneNumberId: t.String(),
  }),
  unassignAPhoneNumAutoReceptionistResponse204: t.Unknown(),
  listBlockedListQuery: t.Object({
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
  }),
  listBlockedListResponse200: t.Object({
    blocked_list: t.Optional(
      t.Array(
        t.Object({
          block_type: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              description:
                'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
              default: undefined,
            }),
          ),
          comment: t.Optional(
            t.String({
              maxLength: 255,
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the blocked list.' })),
          match_type: t.Optional(
            t.UnionEnum(['phoneNumber', 'prefix'], {
              description:
                'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
              default: undefined,
            }),
          ),
          phone_number: t.Optional(
            t.String({
              maxLength: 50,
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['active', 'inactive'], {
              description:
                'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'The total number of records returned from a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records found for this query.',
      }),
    ),
  }),
  addAnumberToBlockedListBody: t.Object({
    block_type: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        description:
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        default: undefined,
      }),
    ),
    comment: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Provide a comment to help you identify the blocked number or prefix.',
      }),
    ),
    match_type: t.Optional(
      t.UnionEnum(['phoneNumber', 'prefix'], {
        description:
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        default: undefined,
      }),
    ),
    phone_number: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description:
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        default: undefined,
      }),
    ),
  }),
  addAnumberToBlockedListResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Unique identifier of the blocked list.' })),
  }),
  getABlockedListParams: t.Object({ blockedListId: t.String() }),
  getABlockedListResponse200: t.Object({
    block_type: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        description:
          'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
        default: undefined,
      }),
    ),
    comment: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Provide a comment to help you identify the blocked number or prefix.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier of the blocked list.' })),
    match_type: t.Optional(
      t.UnionEnum(['phoneNumber', 'prefix'], {
        description:
          'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
        default: undefined,
      }),
    ),
    phone_number: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The phone number or the prefix number that is blocked based on the `match_type`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description:
          'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
        default: undefined,
      }),
    ),
  }),
  deleteABlockedListParams: t.Object({ blockedListId: t.String() }),
  deleteABlockedListResponse204: t.Unknown(),
  updateBlockedListParams: t.Object({ blockedListId: t.String() }),
  updateBlockedListBody: t.Object({
    block_type: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        description:
          'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
        default: undefined,
      }),
    ),
    comment: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Provide a comment to help you identify the blocked number or prefix.',
      }),
    ),
    match_type: t.Optional(
      t.UnionEnum(['phoneNumber', 'prefix'], {
        description:
          'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
        default: undefined,
      }),
    ),
    phone_number: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description:
          'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
        default: undefined,
      }),
    ),
  }),
  updateBlockedListResponse204: t.Unknown(),
  addBYOCNumberBody: t.Object({
    carrier: t.String({ description: 'Name of the carrier.' }),
    phone_numbers: t.Array(t.String(), {
      description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
    }),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
      }),
    ),
  }),
  addBYOCNumberResponse201: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique identifier of the phone number.' })),
          number: t.Optional(t.String({ description: 'Phone number in e164 format.' })),
        }),
      ),
    ),
  }),
  accountCallLogsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    type: t.Optional(t.String()),
    next_page_token: t.Optional(t.String()),
    path: t.Optional(t.String()),
    time_type: t.Optional(t.UnionEnum(['startTime', 'endTime'], { default: 'startTime' })),
    site_id: t.Optional(t.String()),
  }),
  accountCallLogsResponse200: t.Object(
    {
      call_logs: t.Optional(
        t.Array(
          t.Object({
            answer_start_time: t.Optional(
              t.Date({
                description:
                  "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
              }),
            ),
            call_id: t.Optional(t.String({ description: 'Unique identifier of the phone call.' })),
            call_type: t.Optional(
              t.UnionEnum(['voip', 'pstn', 'tollfree', 'international', 'contactCenter'], {
                description:
                  'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                default: undefined,
              }),
            ),
            callee_name: t.Optional(t.String({ description: 'Contact name of callee' })),
            callee_number: t.Optional(t.String({ description: 'Number of callee' })),
            callee_number_type: t.Optional(
              t.String({ description: "Type of callee's number. 1 - internal | 2 - external" }),
            ),
            caller_name: t.Optional(t.String({ description: 'Contact name of caller' })),
            caller_number: t.Optional(t.String({ description: 'Number of caller' })),
            caller_number_type: t.Optional(
              t.String({ description: "Type of caller's number. 1 - internal | 2 - external" }),
            ),
            charge: t.Optional(t.String({ description: 'Billing charge for the call.' })),
            client_code: t.Optional(t.String({ description: 'Client code.' })),
            date_time: t.Optional(t.String({ description: 'Start time of the call' })),
            direction: t.Optional(
              t.String({ description: 'Direction of the call. "inbound" | "outbound"' }),
            ),
            duration: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Duration of the call in seconds.',
              }),
            ),
            id: t.Optional(t.String({ description: 'Call Log ID' })),
            owner: t.Optional(
              t.Object({
                extension_number: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: "The owner's extension number.",
                  }),
                ),
                id: t.Optional(t.String({ description: 'The owner ID.' })),
                name: t.Optional(t.String({ description: 'The owner name.' })),
                type: t.Optional(
                  t.UnionEnum(
                    ['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone', 'sharedLineGroup'],
                    {
                      description:
                        'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                      default: undefined,
                    },
                  ),
                ),
              }),
            ),
            path: t.Optional(t.String({ description: 'Path of the call. ' })),
            rate: t.Optional(t.String({ description: 'Billing rate for the call.' })),
            recording_id: t.Optional(
              t.String({ description: 'Unique identifier of the call recording.' }),
            ),
            recording_type: t.Optional(
              t.UnionEnum([1, 2], {
                description: 'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
                default: undefined,
              }),
            ),
            result: t.Optional(
              t.String({
                description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
              }),
            ),
            site: t.Optional(
              t.Object({
                id: t.Optional(
                  t.String({
                    description:
                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                  }),
                ),
                name: t.Optional(
                  t.String({ description: 'Name of the site where the phone number is assigned.' }),
                ),
              }),
            ),
            user_id: t.Optional(t.String({ description: 'User ID of the call log owner.' })),
            waiting_time: t.Optional(
              t.String({
                description:
                  'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
              }),
            ),
          }),
          { description: 'Call Log' },
        ),
      ),
      from: t.Optional(
        t.String({ description: 'Date from which you would like to view the logs.' }),
      ),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      page_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of pages' }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of records returned within a single API call for each page.',
        }),
      ),
      to: t.Optional(
        t.String({ description: 'Date up to which you would like to view the phone log.' }),
      ),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of records returned.',
        }),
      ),
    },
    { description: 'Account Call Logs' },
  ),
  listCallQueuesQuery: t.Object({
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
  }),
  listCallQueuesResponse200: t.Object({
    call_queues: t.Optional(
      t.Array(
        t.Object({
          extension_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Extension number assigned to the queue.',
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the Call Queue.' })),
          name: t.Optional(t.String({ description: 'Name of the Call Queue.' })),
          phone_numbers: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.String({ description: 'Unique Identifier of the Phone number assigned.' }),
                ),
                number: t.Optional(t.String({ description: 'Phone number.' })),
                source: t.Optional(
                  t.UnionEnum(['internal', 'external'], {
                    description: 'Source',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Phone number(s) assigned to the call queue.' },
            ),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                }),
              ),
              name: t.Optional(
                t.String({
                  description:
                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                }),
              ),
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['active', 'inactive'], {
              description:
                'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'The number of records returned from a single API call.',
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records found for this query.',
      }),
    ),
  }),
  createCallQueueBody: t.Object({
    description: t.Optional(
      t.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
    ),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
      }),
    ),
    members: t.Optional(
      t.Object(
        {
          common_area_phone_ids: t.Optional(
            t.Array(t.String(), {
              description:
                '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
            }),
          ),
          users: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({
                    format: 'email',
                    description:
                      'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                  }),
                ),
                id: t.Optional(
                  t.String({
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
    name: t.String({ minLength: 1, maxLength: 32, description: 'Name of the Call Queue.' }),
    site_id: t.String({
      description:
        'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
    }),
  }),
  createCallQueueResponse201: t.Object({
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Extension number assigned for the Call Queue.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique Identifier of the Call Queue.' })),
    name: t.Optional(t.String({ description: 'Name of the Call Queue.' })),
    status: t.Optional(
      t.String({
        description:
          'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
      }),
    ),
  }),
  getACallQueueParams: t.Object({ callQueueId: t.String() }),
  getACallQueueResponse200: t.Object({
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Extension number assigned to the Call Queue.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique Identifier of the Call Queue.' })),
    members: t.Optional(
      t.Object({
        common_area_phones: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                }),
              ),
              name: t.Optional(
                t.String({
                  description:
                    'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                }),
              ),
            }),
          ),
        ),
        users: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ description: 'User ID: Unique Identifier of the user.' })),
              level: t.Optional(
                t.UnionEnum(['manager', 'user'], {
                  description:
                    'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                  default: undefined,
                }),
              ),
              name: t.Optional(t.String({ description: 'Name of the user.' })),
              receive_call: t.Optional(
                t.Boolean({ description: 'Determines whether the user can receive calls or not.' }),
              ),
            }),
          ),
        ),
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the Call Queue.' })),
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique Identifier of the number.' })),
          number: t.Optional(t.String({ description: 'Phone number.' })),
          source: t.Optional(
            t.UnionEnum(['internal', 'external'], { description: 'Source', default: undefined }),
          ),
        }),
      ),
    ),
    site: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
          }),
        ),
        name: t.Optional(
          t.String({
            description:
              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
          }),
        ),
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description: 'Status of the Call Queue.',
        default: undefined,
      }),
    ),
  }),
  deleteACallQueueParams: t.Object({ callQueueId: t.String() }),
  deleteACallQueueResponse204: t.Unknown(),
  updateCallQueueParams: t.Object({ callQueueId: t.String() }),
  updateCallQueueBody: t.Object({
    description: t.Optional(
      t.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
    ),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
      }),
    ),
    name: t.Optional(t.String({ maxLength: 32, description: 'Name of the Call Queue.' })),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description: 'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
        default: undefined,
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
      }),
    ),
  }),
  updateCallQueueResponse204: t.Unknown(),
  changeCallQueueManagerParams: t.Object({ callQueueId: t.String() }),
  changeCallQueueManagerBody: t.Object({
    member_id: t.Optional(
      t.String({
        description:
          'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
      }),
    ),
  }),
  changeCallQueueManagerResponse204: t.Unknown(),
  addMembersToCallQueueParams: t.Object({ callQueueId: t.String() }),
  addMembersToCallQueueBody: t.Object({
    members: t.Optional(
      t.Object(
        {
          common_area_phone_ids: t.Optional(
            t.Array(t.String(), {
              description:
                'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
            }),
          ),
          users: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the user.' }),
                ),
                id: t.Optional(
                  t.String({ description: 'User ID: Unique Identifier of the user.' }),
                ),
              }),
            ),
          ),
        },
        { description: 'A maximum of 10 members can be added at a time.' },
      ),
    ),
  }),
  addMembersToCallQueueResponse201: t.Object({}),
  unassignAllMembersParams: t.Object({ callQueueId: t.String() }),
  unassignAllMembersResponse204: t.Unknown(),
  unassignMemberFromCallQueueParams: t.Object({ callQueueId: t.String(), memberId: t.String() }),
  unassignMemberFromCallQueueResponse204: t.Unknown(),
  assignPhoneToCallQueueParams: t.Object({ callQueueId: t.String() }),
  assignPhoneToCallQueueBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique Identifier of the phone number.' })),
          number: t.Optional(t.String({ description: 'Phone number.' })),
        }),
        {
          description:
            'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
        },
      ),
    ),
  }),
  assignPhoneToCallQueueResponse204: t.Object({}),
  unassignAPhoneNumCallQueueParams: t.Object({ callQueueId: t.String() }),
  unassignAPhoneNumCallQueueResponse204: t.Object({}),
  unAssignPhoneNumCallQueueParams: t.Object({ callQueueId: t.String(), phoneNumberId: t.String() }),
  unAssignPhoneNumCallQueueResponse204: t.Object({}),
  getCallQueueRecordingsParams: t.Object({ callQueueId: t.String() }),
  getCallQueueRecordingsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
  }),
  getCallQueueRecordingsResponse200: t.Object({
    from: t.Optional(t.String({ description: 'Start date.' })),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    recordings: t.Optional(
      t.Array(
        t.Object({
          callee_name: t.Optional(t.String({ description: 'Contact name of the callee.' })),
          callee_number: t.Optional(t.String({ description: 'Name of the callee.' })),
          callee_number_type: t.Optional(
            t.String({
              description: 'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
            }),
          ),
          caller_name: t.Optional(t.String({ description: 'Name of the caller.' })),
          caller_number: t.Optional(t.String({ description: 'Phone number of the caller.' })),
          caller_number_type: t.Optional(
            t.String({
              description: 'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
            }),
          ),
          date_time: t.Optional(t.Date({ description: 'Date of the recording.' })),
          direction: t.Optional(
            t.String({
              description:
                'Direction of call. The value of this field can be either `outbound` or `inbound`.',
            }),
          ),
          download_url: t.Optional(
            t.String({ description: 'URL using which the recording can be downloaded.' }),
          ),
          duration: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Duration of the call.' }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the recording.' })),
        }),
      ),
    ),
    to: t.Optional(t.String({ description: 'End date.' })),
    total_records: t.Optional(
      t.String({ description: 'The total number of records returned for this API call.' }),
    ),
  }),
  listCallingPlansResponse200: t.Object({
    calling_plans: t.Optional(
      t.Array(
        t.Object({
          assigned: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Total number of plan used.' }),
          ),
          available: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Remaining number of calling plans that can be assigned.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the plan.' })),
          subscribed: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total number of plan subscriptions bought.',
            }),
          ),
          type: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
            }),
          ),
        }),
      ),
    ),
  }),
  listCommonAreaPhonesQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listCommonAreaPhonesResponse200: t.Object({
    common_area_phones: t.Optional(
      t.Array(
        t.Object({
          calling_plans: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'Plan name.' })),
                type: t.Optional(
                  t.String({
                    description:
                      '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                  }),
                ),
              }),
            ),
          ),
          device_type: t.Optional(
            t.String({
              description:
                'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
            }),
          ),
          display_name: t.Optional(
            t.String({ description: 'Display name of the common area phone.' }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the common area phone.' })),
          mac_address: t.Optional(t.String({ description: ' Mac address or serial number.' })),
          phone_numbers: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Unique Identifier of the Phone number.' })),
                number: t.Optional(t.String({ description: 'Phone number.' })),
                source: t.Optional(
                  t.UnionEnum(['internal', 'external'], {
                    description:
                      'Phone number source. The value can be either `internal` or `external`.',
                    default: undefined,
                  }),
                ),
              }),
            ),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                }),
              ),
              name: t.Optional(t.String({ description: 'Name of the site.' })),
            }),
          ),
          status: t.Optional(
            t.String({
              description:
                'Status of the common area phone. It can be either `online` or `offline`.',
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of records returned from a single API call.',
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'Total number of records found for this query.',
        default: 30,
      }),
    ),
  }),
  addCommonAreaPhoneBody: t.Object({
    description: t.Optional(t.String({ description: 'Description for the common area phone.' })),
    display_name: t.String({ description: 'Display name of the Common area phone.' }),
    extension_number: t.Integer({
      maximum: 9007199254740991,
      description:
        'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
    }),
    mac_address: t.String({
      description:
        'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
    }),
    model: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
      }),
    ),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
      }),
    ),
    time_zone: t.Optional(
      t.String({
        description:
          '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
      }),
    ),
    type: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
    }),
  }),
  addCommonAreaPhoneResponse201: t.Object({
    display_name: t.Optional(t.String({ description: 'Display name of the common area phone.' })),
    id: t.Optional(t.String({ description: 'Unique Identifier of the common area phone.' })),
  }),
  getACommonAreaPhoneParams: t.Object({ commonAreaPhoneId: t.String() }),
  getACommonAreaPhoneResponse200: t.Object({
    device_type: t.Optional(
      t.String({ description: 'Type of device (manufacturer name + model name).' }),
    ),
    id: t.Optional(t.String({ description: 'Unique Identifier of the common area phone.' })),
    mac_address: t.Optional(t.String({ description: ' Mac address or serial number.' })),
    name: t.Optional(t.String({ description: 'Display name of the common area phone.' })),
    provision: t.Optional(
      t.Object(
        {
          sip_accounts: t.Optional(
            t.Array(
              t.Object({
                authorization_id: t.Optional(
                  t.String({
                    description:
                      'Authorization ID of the SIP account provided in the provisioning process.',
                  }),
                ),
                outbound_proxy: t.Optional(
                  t.String({ description: 'Outbound proxy provided in the provisioning process.' }),
                ),
                password: t.Optional(
                  t.String({ description: 'Password entered during the  provisioning process. ' }),
                ),
                sip_domain: t.Optional(
                  t.String({
                    description: 'SIP Domain provided in the provisioning process.<br> \n ',
                  }),
                ),
                user_name: t.Optional(
                  t.String({
                    description:
                      'User name of the SIP account provided in the provisioning process.',
                  }),
                ),
              }),
              {
                description:
                  'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
              },
            ),
          ),
          type: t.Optional(
            t.UnionEnum(['assisted', 'ztp', 'manual'], {
              description:
                '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
              default: undefined,
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
            }),
          ),
        },
        { description: 'Provisioning information of the common area phone.' },
      ),
    ),
    site: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({
            description:
              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
          }),
        ),
        name: t.Optional(t.String({ description: 'Name of the site.' })),
      }),
    ),
    status: t.Optional(
      t.String({
        description: 'Status of the common area phone. It can be either `online` or `offline`.',
      }),
    ),
  }),
  deleteCommonAreaPhoneParams: t.Object({ commonAreaPhoneId: t.String() }),
  deleteCommonAreaPhoneResponse204: t.Unknown(),
  updateCommonAreaPhoneParams: t.Object({ commonAreaPhoneId: t.String() }),
  updateCommonAreaPhoneBody: t.Object({
    display_name: t.Optional(t.String({ description: 'Display name of the common area phone.' })),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Extension number of the phone. If site code is enabled, provide short extension number instead.',
      }),
    ),
    mac_address: t.Optional(
      t.String({
        description:
          ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
      }),
    ),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
      }),
    ),
  }),
  updateCommonAreaPhoneResponse204: t.Unknown(),
  changeMainCompanyNumberBody: t.Object({
    phone_number: t.Optional(
      t.String({
        description:
          'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
      }),
    ),
  }),
  changeMainCompanyNumberResponse204: t.Unknown(),
  listPhoneDevicesQuery: t.Object({
    type: t.UnionEnum(['assigned', 'unassigned'], { default: undefined }),
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
  }),
  listPhoneDevicesResponse200: t.Object({
    devices: t.Optional(
      t.Array(
        t.Object({
          assignee: t.Optional(
            t.Object({
              extension_number: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Extension number of the Zoom Phone used by the user.',
                }),
              ),
              id: t.Optional(
                t.String({
                  description: 'User ID of the user to whom the device has been assigned.',
                }),
              ),
              name: t.Optional(t.String({ description: 'Name of the user.' })),
            }),
          ),
          device_type: t.Optional(
            t.String({ description: 'Includes manufacturer name and the model name.' }),
          ),
          display_name: t.Optional(t.String({ description: 'Display name of the device.' })),
          id: t.Optional(t.String({ description: 'Device ID - Unique Identifier of the Device.' })),
          mac_address: t.Optional(
            t.String({ description: 'MAC address or serial number of the device.' }),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                }),
              ),
              name: t.Optional(
                t.String({
                  description:
                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                }),
              ),
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['online', 'offline'], {
              description: 'Status of the device. The value is either `online` or `offline`.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned with a single API call.',
      }),
    ),
    total_records: t.Optional(
      t.String({
        description: 'The total number of records found for the query across all pages.',
      }),
    ),
  }),
  addPhoneDeviceBody: t.Object({
    assigned_to: t.Optional(
      t.String({
        description:
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
      }),
    ),
    display_name: t.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
    mac_address: t.String({
      pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
      description:
        "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
    }),
    model: t.Optional(t.String({ maxLength: 50, description: 'Model name of the device.' })),
    type: t.Optional(
      t.String({ maxLength: 50, description: 'Manufacturer (brand) name of the device.' }),
    ),
  }),
  addPhoneDeviceResponse201: t.Unknown(),
  getADeviceParams: t.Object({ deviceId: t.String() }),
  getADeviceResponse200: t.Object({
    assignee: t.Optional(
      t.Object(
        {
          extension_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Extension number of the Zoom Phone used by the user.',
            }),
          ),
          id: t.Optional(
            t.String({ description: 'User ID of the user to whom the device has been assigned.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the user.' })),
        },
        { description: 'User to whom the device has been assigned.' },
      ),
    ),
    device_type: t.Optional(
      t.String({ description: 'Includes manufacturer name and the model name.' }),
    ),
    display_name: t.Optional(t.String({ description: 'Display name of the device.' })),
    id: t.Optional(t.String({ description: 'Device ID - Unique Identifier of the Device.' })),
    mac_address: t.Optional(
      t.String({ description: 'MAC address or serial number of the device.' }),
    ),
    provision: t.Optional(
      t.Object(
        {
          sip_accounts: t.Optional(
            t.Array(
              t.Object({
                authorization_id: t.Optional(
                  t.String({
                    description:
                      'Authorization ID of the SIP account provided in the provisioning process.',
                  }),
                ),
                outbound_proxy: t.Optional(
                  t.String({ description: 'Outbound proxy provided in the provisioning process.' }),
                ),
                password: t.Optional(
                  t.String({ description: 'Password entered during the  provisioning process. ' }),
                ),
                shared_line: t.Optional(
                  t.Object(
                    {
                      alias: t.Optional(t.String({ description: 'Alias.' })),
                      line_subscription: t.Optional(
                        t.Object(
                          {
                            display_name: t.Optional(t.String({ description: 'Display name.' })),
                            extension_number: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Extension number.',
                              }),
                            ),
                            phone_number: t.Optional(t.String({ description: 'Phone number.' })),
                          },
                          { description: 'Line subscription.' },
                        ),
                      ),
                      outbound_caller_id: t.Optional(
                        t.String({ description: 'Outbound caller ID.' }),
                      ),
                    },
                    {
                      description:
                        'Return additional provisioning information with generic device SIP credentials.',
                    },
                  ),
                ),
                sip_domain: t.Optional(
                  t.String({
                    description: 'SIP Domain provided in the provisioning process.<br> \n ',
                  }),
                ),
                user_name: t.Optional(
                  t.String({
                    description:
                      'User name of the SIP account provided in the provisioning process.',
                  }),
                ),
              }),
              {
                description:
                  'SIP Account details registered during the device provisioning process. This object will only be returned if manual provisioning was used for the device.  ',
              },
            ),
          ),
          type: t.Optional(
            t.UnionEnum(['assisted', 'ztp', 'manual'], {
              description:
                '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
              default: undefined,
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
            }),
          ),
        },
        { description: 'Provisioning information of a device.' },
      ),
    ),
    site: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({
            description:
              'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
          }),
        ),
        name: t.Optional(
          t.String({
            description:
              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
          }),
        ),
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['online', 'offline'], {
        description: 'Status of the device. The value is either `online` or `offline`.',
        default: undefined,
      }),
    ),
  }),
  deleteADeviceParams: t.Object({ deviceId: t.String() }),
  deleteADeviceResponse204: t.Unknown(),
  updateADeviceParams: t.Object({ deviceId: t.String() }),
  updateADeviceBody: t.Object({
    assigned_to: t.Optional(
      t.String({
        description:
          'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
      }),
    ),
    display_name: t.Optional(
      t.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
    ),
    mac_address: t.Optional(
      t.String({
        pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
        description:
          "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
      }),
    ),
  }),
  updateADeviceResponse204: t.Unknown(),
  listCallLogsMetricsQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
    quality_type: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listCallLogsMetricsResponse200: t.Object({
    call_logs: t.Optional(
      t.Array(
        t.Object({
          call_id: t.Optional(t.String({ description: 'Unique identifier of the phone call.' })),
          callee: t.Optional(
            t.Object(
              {
                codec: t.Optional(t.String({ description: 'Audio codec.' })),
                device_type: t.Optional(t.String({ description: 'Device type.' })),
                extension_number: t.Optional(
                  t.String({ description: 'Full extension number of the callee.' }),
                ),
                headset: t.Optional(
                  t.String({ description: 'Headset used for the call by the callee.' }),
                ),
                isp: t.Optional(t.String({ description: 'ISP.' })),
                microphone: t.Optional(
                  t.String({ description: 'Microphone used for the call by the callee.' }),
                ),
                phone_number: t.Optional(
                  t.String({ description: 'Phone number of the callee in E164 format.' }),
                ),
                site_id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                  }),
                ),
              },
              { description: 'Callee object contains information of the calee.' },
            ),
          ),
          caller: t.Optional(
            t.Object(
              {
                codec: t.Optional(t.String({ description: 'Audio codec.' })),
                device_type: t.Optional(t.String({ description: 'Device type.' })),
                extension_number: t.Optional(
                  t.String({ description: 'Full extension number of the caller.' }),
                ),
                headset: t.Optional(
                  t.String({ description: 'Headset used for the call by the caller.' }),
                ),
                isp: t.Optional(t.String({ description: 'ISP.' })),
                microphone: t.Optional(
                  t.String({ description: 'Microphone used for the call by the caller.' }),
                ),
                phone_number: t.Optional(
                  t.String({ description: 'Phone number of the caller in E164 format.' }),
                ),
                site_id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                  }),
                ),
              },
              { description: 'Caller object contains information of the caller.' },
            ),
          ),
          date_time: t.Optional(
            t.String({ description: 'Date and time at which the call started.' }),
          ),
          direction: t.Optional(
            t.String({
              description:
                'Direction of the call. The value of this field can be either `internal` or `outbound`.',
            }),
          ),
          duration: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Duration of the call in seconds.',
            }),
          ),
          mos: t.Optional(
            t.String({
              description:
                'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
            }),
          ),
        }),
        { description: 'Call logs.' },
      ),
    ),
    from: t.Optional(
      t.String({ description: 'Start date for the report in `yyyy-mm-dd` format.' }),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single call.',
      }),
    ),
    to: t.Optional(t.String({ description: 'End date for the report in `yyyy-mm-dd` format.' })),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records available across all pages.',
      }),
    ),
  }),
  getCallQoSParams: t.Object({ call_id: t.String() }),
  getCallQoSResponse200: t.Object({
    call_id: t.Optional(t.String({ description: 'Unique identifier of the phone call.' })),
    callee_qos: t.Optional(
      t.Object({
        receiving: t.Optional(
          t.Array(
            t.Object({
              date_time: t.Optional(
                t.Date({ description: 'Date and time at which the QoS was received.' }),
              ),
              qos: t.Optional(
                t.Object({
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second in kbps that can be transmitted along a digital network.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                  mos: t.Optional(
                    t.String({
                      description:
                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                    }),
                  ),
                  network_delay: t.Optional(
                    t.String({
                      description:
                        'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                    }),
                  ),
                }),
              ),
            }),
            { description: 'QoS received by the callee.' },
          ),
        ),
        sending: t.Optional(
          t.Array(
            t.Object({
              date_time: t.Optional(
                t.Date({ description: 'Date and time at which the QoS was delivered.' }),
              ),
              qos: t.Optional(
                t.Object({
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                  mos: t.Optional(
                    t.String({
                      description:
                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                    }),
                  ),
                  network_delay: t.Optional(
                    t.String({
                      description:
                        'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                    }),
                  ),
                }),
              ),
            }),
            { description: 'QoS sent by the callee.' },
          ),
        ),
      }),
    ),
    caller_qos: t.Optional(
      t.Object(
        {
          receiving: t.Optional(
            t.Array(
              t.Object({
                date_time: t.Optional(
                  t.Date({ description: 'Date and time at which the QoS was received.' }),
                ),
                qos: t.Optional(
                  t.Object({
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                    mos: t.Optional(
                      t.String({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      }),
                    ),
                    network_delay: t.Optional(
                      t.String({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      }),
                    ),
                  }),
                ),
              }),
              { description: 'QoS received by the caller.' },
            ),
          ),
          sending: t.Optional(
            t.Array(
              t.Object({
                date_time: t.Optional(
                  t.Date({ description: 'Date and time at which the QoS was delivered.' }),
                ),
                qos: t.Optional(
                  t.Object({
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                    mos: t.Optional(
                      t.String({
                        description:
                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                      }),
                    ),
                    network_delay: t.Optional(
                      t.String({
                        description:
                          'The amount of time(in milliseconds) it takes for a VoIP packet to travel from one point to another.',
                      }),
                    ),
                  }),
                ),
              }),
              { description: 'QoS sent by the caller.' },
            ),
          ),
        },
        {
          description:
            'Quality of Service object that represents the call quality data of the caller.',
        },
      ),
    ),
  }),
  getCallLogMetricsDetailsParams: t.Object({ call_id: t.String() }),
  getCallLogMetricsDetailsResponse200: t.Object({
    call_id: t.Optional(t.String({ description: 'Unique identifier of the phone call.' })),
    callee: t.Optional(
      t.Object(
        {
          codec: t.Optional(t.String({ description: 'Audio codec.' })),
          device_type: t.Optional(t.String({ description: 'Device type.' })),
          extension_number: t.Optional(
            t.String({ description: 'Full extension number of the callee.' }),
          ),
          headset: t.Optional(
            t.String({ description: 'Headset used for the call by the callee.' }),
          ),
          isp: t.Optional(t.String({ description: 'ISP.' })),
          microphone: t.Optional(
            t.String({ description: 'Microphone used for the call by the callee.' }),
          ),
          phone_number: t.Optional(
            t.String({ description: 'Phone number of the callee in E164 format.' }),
          ),
          site_id: t.Optional(
            t.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
            }),
          ),
        },
        { description: 'Callee object contains information of the calee.' },
      ),
    ),
    caller: t.Optional(
      t.Object(
        {
          codec: t.Optional(t.String({ description: 'Audio codec.' })),
          device_type: t.Optional(t.String({ description: 'Device type.' })),
          extension_number: t.Optional(
            t.String({ description: 'Full extension number of the caller.' }),
          ),
          headset: t.Optional(
            t.String({ description: 'Headset used for the call by the caller.' }),
          ),
          isp: t.Optional(t.String({ description: 'ISP.' })),
          microphone: t.Optional(
            t.String({ description: 'Microphone used for the call by the caller.' }),
          ),
          phone_number: t.Optional(
            t.String({ description: 'Phone number of the caller in E164 format.' }),
          ),
          site_id: t.Optional(
            t.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
            }),
          ),
        },
        { description: 'Caller object contains information of the caller.' },
      ),
    ),
    date_time: t.Optional(t.String({ description: 'Date and time at which the call started.' })),
    direction: t.Optional(
      t.String({
        description:
          'Direction of the call. The value of this field can be either `internal` or `outbound`.',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the call in seconds.' }),
    ),
    mos: t.Optional(
      t.String({
        description:
          'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
      }),
    ),
  }),
  listAccountPhoneNumbersQuery: t.Object({
    next_page_token: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['assigned', 'unassigned', 'all'], { default: undefined })),
    extension_type: t.Optional(
      t.UnionEnum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'], {
        default: undefined,
      }),
    ),
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    number_type: t.Optional(t.UnionEnum(['toll', 'tollfree'], { default: undefined })),
    pending_numbers: t.Optional(t.Boolean()),
    site_id: t.Optional(t.String()),
  }),
  listAccountPhoneNumbersResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          assignee: t.Optional(
            t.Object({
              extension_number: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Extension number of the Phone.',
                }),
              ),
              id: t.Optional(
                t.String({
                  description:
                    'Unique Identifier of the user to whom the number has been assigned.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Name of the user to whom the number has been assigned.' }),
              ),
              type: t.Optional(
                t.UnionEnum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'], {
                  description:
                    'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                  default: undefined,
                }),
              ),
            }),
          ),
          capability: t.Optional(
            t.Array(t.String(), {
              description:
                'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
            }),
          ),
          carrier: t.Optional(
            t.Object(
              {
                code: t.Optional(t.String({ description: 'The carrier code.' })),
                name: t.Optional(
                  t.String({
                    description: 'Name of the carrier to which the phone number is assigned.',
                  }),
                ),
              },
              { description: 'Displayed when the `type` request parameter is `byoc`.' },
            ),
          ),
          display_name: t.Optional(
            t.String({ description: 'The display name for the phone number.' }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the Phone Number.' })),
          location: t.Optional(
            t.String({
              description: 'Location (city, state and country) where the Phone number is assigned.',
            }),
          ),
          number: t.Optional(t.String({ description: 'Phone number in E164 format.' })),
          number_type: t.Optional(
            t.UnionEnum(['toll', 'tollfree'], {
              description:
                'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
              default: undefined,
            }),
          ),
          sip_group: t.Optional(
            t.Object(
              {
                id: t.Optional(
                  t.String({
                    description:
                      'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    description: 'Name of the SIP group for which the phone number is assigned.',
                  }),
                ),
              },
              { description: 'Displayed when the `type` request parameter is `byoc`.' },
            ),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Name of the site where the phone number is assigned.' }),
              ),
            }),
          ),
          source: t.Optional(
            t.UnionEnum(['internal', 'external'], {
              description: 'Source of phone number.',
              default: undefined,
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['pending', 'available'], {
              description: 'Status of the number.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records returned.',
      }),
    ),
  }),
  getPhoneNumberDetailsParams: t.Object({ numberId: t.String() }),
  getPhoneNumberDetailsResponse200: t.Object({
    assignee: t.Optional(
      t.Object({
        extension_number: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Extension number of the Phone.' }),
        ),
        id: t.Optional(
          t.String({
            description: 'Unique Identifier of the user to whom the number has been assigned.',
          }),
        ),
        name: t.Optional(
          t.String({ description: 'Name of the user to whom the number has been assigned.' }),
        ),
        type: t.Optional(
          t.UnionEnum(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone'], {
            description:
              'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
            default: undefined,
          }),
        ),
      }),
    ),
    capability: t.Optional(
      t.Array(t.String(), {
        description:
          'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
      }),
    ),
    display_name: t.Optional(t.String({ description: 'The display name for the phone number.' })),
    id: t.Optional(t.String({ description: 'Unique Identifier of the Phone Number.' })),
    location: t.Optional(
      t.String({
        description: 'Location (city, state and country) where the Phone number is assigned.',
      }),
    ),
    number: t.Optional(t.String({ description: 'Phone number in E164 format.' })),
    number_type: t.Optional(
      t.UnionEnum(['toll', 'tollfree'], {
        description:
          'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
        default: undefined,
      }),
    ),
    site: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({
            description:
              'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
          }),
        ),
        name: t.Optional(
          t.String({ description: 'Name of the site where the phone number is assigned.' }),
        ),
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['internal', 'external'], {
        description: 'Source of phone number.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'available'], {
        description: 'Status of the number.',
        default: undefined,
      }),
    ),
  }),
  updatePhoneNumberDetailsParams: t.Object({ numberId: t.String() }),
  updatePhoneNumberDetailsBody: t.Object({
    capability: t.Optional(
      t.Array(t.String(), {
        description: 'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
      }),
    ),
    display_name: t.Optional(t.String({ description: 'Phone number display name.' })),
  }),
  updatePhoneNumberDetailsResponse204: t.Unknown(),
  getPhoneRecordingsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_token: t.Optional(t.String()),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    owner_type: t.Optional(t.String({ default: 'all' })),
    recording_type: t.Optional(t.String()),
    site_id: t.Optional(t.String({ default: 'All sites' })),
  }),
  getPhoneRecordingsResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({ description: 'The current page number of returned records.' }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
      }),
    ),
    recordings: t.Optional(
      t.Array(
        t.Object({
          callee_name: t.Optional(t.String({ description: 'The contact name of the callee.' })),
          callee_number: t.Optional(t.String({ description: 'The phone number of the callee.' })),
          callee_number_type: t.Optional(
            t.UnionEnum([1, 2], {
              description:
                "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
              default: undefined,
            }),
          ),
          caller_name: t.Optional(t.String({ description: 'The contact name of the caller.' })),
          caller_number: t.Optional(
            t.String({ description: 'The phone number associated to the caller.' }),
          ),
          caller_number_type: t.Optional(
            t.UnionEnum([1, 2], {
              description:
                'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
              default: undefined,
            }),
          ),
          date_time: t.Optional(
            t.Date({ description: 'The date and time when the recording was received.' }),
          ),
          direction: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              description: 'The direction of the call. Values: `inbound` or `outbound`.',
              default: undefined,
            }),
          ),
          download_url: t.Optional(
            t.String({ description: 'The download URL for the recording.' }),
          ),
          duration: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The duration of the recording.' }),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the recording.' })),
          owner: t.Optional(
            t.Object(
              {
                extension_number: t.Optional(
                  t.String({ description: 'The extension number associated to the call number.' }),
                ),
                id: t.Optional(t.String({ description: "The owner's ID." })),
                name: t.Optional(t.String({ description: 'Name of the owner.' })),
                type: t.Optional(
                  t.UnionEnum(['user', 'call queue'], {
                    description: 'The owner type: `user` or `call queue`.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'The owner of the recording.' },
            ),
          ),
          recording_type: t.Optional(
            t.String({
              description: 'The recording type. The allowed values are `OnDemand` or `Automatic`.',
            }),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(t.String({ description: 'The site ID.' })),
              name: t.Optional(t.String({ description: 'The site name.' })),
            }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of records returned.' }),
    ),
  }),
  getPhoneRecordingsResponse400: t.Unknown(),
  getPSOperationLogsQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    category_type: t.Optional(t.String({ default: 'all' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  getPSOperationLogsResponse200: t.Intersect([
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The amount of records returns within a single API call. ',
            default: 30,
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      operation_logs: t.Optional(
        t.Array(
          t.Object({
            action: t.Optional(t.String({ description: 'Action that was performed.' })),
            category_type: t.Optional(t.String({ description: 'Category type of the operation.' })),
            operation_detail: t.Optional(t.String({ description: 'Operation detail.' })),
            operator: t.Optional(
              t.String({ description: 'The user who performed the operation.' }),
            ),
            time: t.Optional(
              t.Date({ description: 'The time at which the operation was performed.' }),
            ),
          }),
          { description: 'Array of operation log objects' },
        ),
      ),
    }),
  ]),
  listSettingTemplatesQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
  }),
  listSettingTemplatesResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
      }),
    ),
    templates: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ description: 'Template description.' })),
          id: t.Optional(t.String({ description: 'Unique identifier of the template.' })),
          name: t.Optional(t.String({ description: 'Template name.' })),
          type: t.Optional(
            t.UnionEnum(['user', 'group', 'autReceptionist', 'commonArea', 'zr', 'interop'], {
              description:
                'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records returned.',
      }),
    ),
  }),
  addSettingTemplateBody: t.Object({
    description: t.Optional(t.String({ description: 'A description of the template.' })),
    name: t.String({ description: 'The name of the template.' }),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
      }),
    ),
    type: t.UnionEnum(['user', 'group', 'autoReceptionist', 'commonarea', 'interop'], {
      description:
        'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
      default: undefined,
    }),
  }),
  addSettingTemplateResponse201: t.Object({
    description: t.Optional(t.String({ description: 'Template description.' })),
    id: t.Optional(t.String({ description: 'Template ID.' })),
    name: t.Optional(t.String({ description: 'Template name.' })),
    type: t.Optional(
      t.String({
        description:
          'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
      }),
    ),
  }),
  getSettingTemplateParams: t.Object({ templateId: t.String() }),
  getSettingTemplateQuery: t.Object({ custom_query_fields: t.Optional(t.String()) }),
  getSettingTemplateResponse200: t.Object({
    description: t.Optional(t.String({ description: 'The description of the template.' })),
    id: t.Optional(t.String({ description: 'Specify the template ID.' })),
    name: t.Optional(t.String({ description: 'Specify the name of the template.' })),
    policy: t.Optional(
      t.Object({
        ad_hoc_call_recording: t.Optional(
          t.Object({
            enable: t.Optional(
              t.Boolean({
                description: 'Allow current extension to record and save calls in the cloud.',
              }),
            ),
            recording_start_prompt: t.Optional(
              t.Boolean({
                description: 'Play a prompt to call participants when the recording has started.',
              }),
            ),
            recording_transcription: t.Optional(
              t.Boolean({ description: 'Allow call recording transcription.' }),
            ),
          }),
        ),
        auto_call_recording: t.Optional(
          t.Object({
            enable: t.Optional(t.Boolean({ description: 'Enable automatic call recording.' })),
            recording_calls: t.Optional(
              t.String({ description: 'Values: inbound, outbound, both.' }),
            ),
            recording_start_prompt: t.Optional(
              t.Boolean({
                description: 'Play a prompt to call participants when the recording has started.',
              }),
            ),
            recording_transcription: t.Optional(
              t.Boolean({ description: 'Allow call recording transcription.' }),
            ),
          }),
        ),
        sms: t.Optional(
          t.Object({
            enable: t.Optional(
              t.Boolean({ description: 'Allow user to send and receive messages.' }),
            ),
            international_sms: t.Optional(t.Boolean()),
          }),
        ),
        voicemail: t.Optional(
          t.Object({
            allow_transcription: t.Optional(
              t.Boolean({ description: 'Allow voicemail transcription.' }),
            ),
            enable: t.Optional(
              t.Boolean({
                description: 'Allow current extension to access, receive, or share voicemail.',
              }),
            ),
          }),
        ),
      }),
    ),
    profile: t.Optional(
      t.Object({
        area_code: t.Optional(
          t.String({ description: 'The area code from which the phone account was created.' }),
        ),
        country: t.Optional(
          t.String({ description: 'Name of the country where the template was created.' }),
        ),
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['user', 'group', 'autoReceptionist', 'commonArea', 'zr', 'interop'], {
        description:
          'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
        default: undefined,
      }),
    ),
    user_settings: t.Optional(
      t.Object({
        audio_prompt_language: t.Optional(
          t.String({
            description:
              'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
          }),
        ),
        block_calls_without_caller_id: t.Optional(
          t.Boolean({ description: 'Block Calls without Caller ID.' }),
        ),
        call_handling: t.Optional(
          t.Object({
            business_hours: t.Optional(
              t.Object({
                business_hour_action: t.Optional(
                  t.UnionEnum([0, 1, 9, 26, 50], {
                    description:
                      'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                    default: undefined,
                  }),
                ),
                connect_to_operator: t.Optional(
                  t.Object(
                    {
                      enable: t.Optional(t.Boolean({ description: 'Enable connect to operator.' })),
                      id: t.Optional(
                        t.String({
                          description:
                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                        }),
                      ),
                      type: t.Optional(
                        t.UnionEnum(
                          [
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ],
                          {
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            default: undefined,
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
                custom_hours: t.Optional(
                  t.Array(
                    t.Object({
                      from: t.Optional(
                        t.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                      ),
                      to: t.Optional(
                        t.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                      ),
                      type: t.Optional(
                        t.UnionEnum([1, 2], {
                          description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                          default: undefined,
                        }),
                      ),
                      weekday: t.Optional(
                        t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                          description: 'Values: 1-7 sun-sat',
                          default: undefined,
                        }),
                      ),
                    }),
                  ),
                ),
                ring_type: t.Optional(
                  t.UnionEnum([0, 1], {
                    description: 'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                    default: undefined,
                  }),
                ),
                ringing_duration: t.Optional(
                  t.UnionEnum([15, 20, 25, 30, 35, 40, 45, 50, 55, 60], {
                    description:
                      'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    default: undefined,
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([1, 2], {
                    description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                    default: undefined,
                  }),
                ),
              }),
            ),
            close_hours: t.Optional(
              t.Object({
                close_hour_action: t.Optional(
                  t.UnionEnum([0, 1, 9, 26, 50], {
                    description:
                      'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                    default: undefined,
                  }),
                ),
                connect_to_operator: t.Optional(
                  t.Object(
                    {
                      enable: t.Optional(t.Boolean()),
                      id: t.Optional(
                        t.String({
                          description:
                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                        }),
                      ),
                      type: t.Optional(
                        t.UnionEnum(
                          [
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ],
                          {
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            default: undefined,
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
                max_wait_time: t.Optional(
                  t.UnionEnum([15, 20, 25, 30, 35, 40, 45, 50, 55, 60], {
                    description:
                      'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    default: undefined,
                  }),
                ),
              }),
            ),
          }),
        ),
        desk_phone: t.Optional(
          t.Object({ pin_code: t.Optional(t.String({ description: 'Pin code.' })) }),
        ),
        hold_music: t.Optional(
          t.UnionEnum(['default', 'disable'], {
            description:
              'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
            default: undefined,
          }),
        ),
      }),
    ),
  }),
  getSettingTemplateResponse404: t.Unknown(),
  updateSettingTemplateParams: t.Object({ templateId: t.String() }),
  updateSettingTemplateBody: t.Object({
    description: t.Optional(t.String({ description: 'The description of the template.' })),
    name: t.Optional(t.String({ description: 'Specify the name of the template.' })),
    policy: t.Optional(
      t.Object({
        ad_hoc_call_recording: t.Optional(
          t.Object({
            enable: t.Optional(
              t.Boolean({
                description: 'Allow current extension to record and save calls in the cloud.',
              }),
            ),
            recording_start_prompt: t.Optional(
              t.Boolean({
                description: 'Play a prompt to call participants when the recording has started.',
              }),
            ),
            recording_transcription: t.Optional(
              t.Boolean({ description: 'Allow call recording transcription.' }),
            ),
          }),
        ),
        auto_call_recording: t.Optional(
          t.Object({
            enable: t.Optional(t.Boolean({ description: 'Automatic call recording.' })),
            recording_calls: t.Optional(
              t.UnionEnum(['inbound', 'outbound', 'both'], {
                description: 'Values: inbound, outbound, both.',
                default: undefined,
              }),
            ),
            recording_start_prompt: t.Optional(
              t.Boolean({
                description: 'Play a prompt to call participants when the recording has started.',
              }),
            ),
            recording_transcription: t.Optional(
              t.Boolean({ description: 'Allow call recording transcription.' }),
            ),
          }),
        ),
        sms: t.Optional(
          t.Object({
            enable: t.Optional(
              t.Boolean({ description: 'Allow user to send and receive messages.' }),
            ),
            international_sms: t.Optional(
              t.Boolean({ description: 'Whether or not SMS is international.' }),
            ),
          }),
        ),
        voicemail: t.Optional(
          t.Object({
            allow_transcription: t.Optional(
              t.Boolean({ description: 'Allow voicemail transcription.' }),
            ),
            enable: t.Optional(
              t.Boolean({
                description: 'Allow current extension to access, receive, or share voicemail.',
              }),
            ),
          }),
        ),
      }),
    ),
    profile: t.Optional(
      t.Object({
        area_code: t.Optional(
          t.String({ description: 'The area code from which the phone account was created.' }),
        ),
        country: t.Optional(
          t.String({ description: 'Name of the country where the template was created.' }),
        ),
      }),
    ),
    user_settings: t.Optional(
      t.Object({
        audio_prompt_language: t.Optional(
          t.String({
            description:
              'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
          }),
        ),
        block_calls_without_caller_id: t.Optional(
          t.Boolean({ description: 'Block Calls without Caller ID.' }),
        ),
        call_handling: t.Optional(
          t.Object({
            business_hours: t.Optional(
              t.Object({
                business_hour_action: t.Optional(
                  t.UnionEnum([0, 1, 9, 26, 50], {
                    description:
                      'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                    default: undefined,
                  }),
                ),
                connect_to_operator: t.Optional(
                  t.Object(
                    {
                      enable: t.Optional(t.Boolean({ description: 'Enable connect to operator.' })),
                      id: t.Optional(
                        t.String({
                          description:
                            'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                        }),
                      ),
                      type: t.Optional(
                        t.UnionEnum(
                          [
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ],
                          {
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            default: undefined,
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
                custom_hours: t.Optional(
                  t.Array(
                    t.Object({
                      from: t.Optional(
                        t.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                      ),
                      to: t.Optional(
                        t.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                      ),
                      type: t.Optional(
                        t.UnionEnum([1, 2], {
                          description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                          default: undefined,
                        }),
                      ),
                      weekday: t.Optional(
                        t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                          description: 'Values: 1-7 sun-sat',
                          default: undefined,
                        }),
                      ),
                    }),
                  ),
                ),
                ring_type: t.Optional(
                  t.UnionEnum([0, 1], {
                    description: 'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                    default: undefined,
                  }),
                ),
                ringing_duration: t.Optional(
                  t.UnionEnum([15, 20, 25, 30, 35, 40, 45, 50, 55, 60], {
                    description:
                      'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    default: undefined,
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([1, 2], {
                    description: 'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                    default: undefined,
                  }),
                ),
              }),
            ),
            close_hours: t.Optional(
              t.Object({
                close_hour_action: t.Optional(
                  t.UnionEnum([0, 1, 9, 26, 50], {
                    description:
                      'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                    default: undefined,
                  }),
                ),
                connect_to_operator: t.Optional(
                  t.Object(
                    {
                      enable: t.Optional(t.Boolean({ description: 'Enable connect to operator.' })),
                      id: t.Optional(
                        t.String({
                          description:
                            'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                        }),
                      ),
                      type: t.Optional(
                        t.UnionEnum(
                          [
                            'user',
                            'zoomRoom',
                            'commonAreaPhone',
                            'autoReceptionist',
                            'callQueue',
                            'sharedLineGroup',
                          ],
                          {
                            description:
                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            default: undefined,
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
                max_wait_time: t.Optional(
                  t.UnionEnum([15, 20, 25, 30, 35, 40, 45, 50, 55, 60], {
                    description:
                      'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                    default: undefined,
                  }),
                ),
              }),
            ),
          }),
        ),
        desk_phone: t.Optional(
          t.Object({ pin_code: t.Optional(t.String({ description: 'Pin code.' })) }),
        ),
        hold_music: t.Optional(
          t.UnionEnum(['default', 'disable'], {
            description:
              'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
            default: undefined,
          }),
        ),
      }),
    ),
  }),
  updateSettingTemplateResponse204: t.Unknown(),
  listSharedLineGroupsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listSharedLineGroupsResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    shared_line_groups: t.Optional(
      t.Array(
        t.Object({
          display_name: t.Optional(
            t.String({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Extension number assigned to the Shared Line Group.',
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the Shared Line Group.' })),
          phone_numbers: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Unique identifier of the phone number.' })),
                number: t.Optional(t.String({ description: 'Phone number in E164 format.' })),
                status: t.Optional(
                  t.UnionEnum(['pending', 'available'], {
                    description: 'Status of the number.',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Phone Numbers Assigned to the Shared Line Group.' },
            ),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                }),
              ),
              name: t.Optional(t.String({ description: 'Name of the Site.' })),
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['active', 'inactive'], {
              description: 'Status of the Shared Line Group.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total records found in the response for this request.',
      }),
    ),
  }),
  createASharedLineGroupBody: t.Object({
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Provide a description for the shared line group.' }),
    ),
    display_name: t.String({
      maxLength: 200,
      description: 'Provide a name to help identify the shared line group.',
    }),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
      }),
    ),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
      }),
    ),
  }),
  createASharedLineGroupResponse200: t.Unknown(),
  getASharedLineGroupParams: t.Object({ sharedLineGroupId: t.String() }),
  getASharedLineGroupResponse200: t.Object({
    display_name: t.Optional(t.String({ description: 'Display Name of the Shared Line Group.' })),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Extension number assigned to the Shared Line Group.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique Identifier of the Shared Line Group.' })),
    members: t.Optional(
      t.Object(
        {
          common_area_phones: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    description:
                      'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                  }),
                ),
              }),
              {
                description:
                  '[Common Area Phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) that are members of the shared line group.',
              },
            ),
          ),
          users: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Unique identifier of the user.' })),
                name: t.Optional(t.String({ description: 'Name of the user.' })),
              }),
              { description: 'Users who are members of the Shared Line Group.' },
            ),
          ),
        },
        {
          description:
            'View current [members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_3ffbbb77-a009-4c09-91e4-81fc264b61d6) of the shared line group.',
        },
      ),
    ),
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique identifier of the phone number.' })),
          number: t.Optional(t.String({ description: 'Phone number in E164 format.' })),
        }),
        {
          description:
            'Object representing information about phone number(s) assigned to the group.',
        },
      ),
    ),
    primary_number: t.Optional(
      t.String({
        description:
          'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
      }),
    ),
    site: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              description:
                'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the Site.' })),
        },
        { description: 'Site assigned to the Shared Line Group.' },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description: 'Status of the Shared Line Group.',
        default: undefined,
      }),
    ),
    timezone: t.Optional(t.String({ description: 'Timezone used for the Business Hours.' })),
  }),
  deleteASharedLineGroupParams: t.Object({ sharedLineGroupId: t.String() }),
  deleteASharedLineGroupResponse204: t.Unknown(),
  updateASharedLineGroupParams: t.Object({ sharedLineGroupId: t.String() }),
  updateASharedLineGroupBody: t.Object({
    display_name: t.Optional(t.String({ description: 'Display Name of the Shared Line Group.' })),
    extension_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Extension number assigned to the Shared Line Group.',
      }),
    ),
    primary_number: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({ description: 'Phone Number ID. Unique Identifier of the Phone Number.' }),
          ),
          number: t.Optional(
            t.String({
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
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description: 'Status of the Shared Line Group.',
        default: undefined,
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
      }),
    ),
  }),
  updateASharedLineGroupResponse204: t.Unknown(),
  addMembersToSharedLineGroupParams: t.Object({ sharedLineGroupId: t.String() }),
  addMembersToSharedLineGroupBody: t.Object({
    members: t.Optional(
      t.Object(
        {
          common_area_phone_ids: t.Optional(
            t.Array(t.String(), { description: 'Unique identifier(s) of the Common Area Phone. ' }),
          ),
          users: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(t.String({ description: 'Email address of the user.' })),
                id: t.Optional(t.String({ description: 'Unique identifier of the user.' })),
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
  addMembersToSharedLineGroupResponse201: t.Unknown(),
  deleteMembersOfSLGParams: t.Object({ sharedLineGroupId: t.String() }),
  deleteMembersOfSLGResponse204: t.Unknown(),
  deleteAMemberSLGParams: t.Object({ sharedLineGroupId: t.String(), memberId: t.String() }),
  assignPhoneNumbersSLGParams: t.Object({ sharedLineGroupId: t.String() }),
  assignPhoneNumbersSLGBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique Identifier of the phone number.' })),
          number: t.Optional(t.String({ description: 'Phone number.' })),
        }),
        { description: 'Phone number(s) to be assigned to the Shared Line Group.' },
      ),
    ),
  }),
  deleteAPhoneNumberSLGParams: t.Object({
    sharedLineGroupId: t.String(),
    phoneNumberId: t.String(),
  }),
  listBYOCSIPTrunkQuery: t.Object({
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
  }),
  listBYOCSIPTrunkResponse200: t.Object({
    byoc_sip_trunk: t.Optional(
      t.Array(
        t.Object({
          carrier: t.Optional(t.String({ description: 'Name of the carrier.' })),
          carrier_account: t.Optional(
            t.String({ description: 'The account associated to the carrier.' }),
          ),
          id: t.Optional(t.String({ description: 'The unique SIP Trunk ID.' })),
          name: t.Optional(t.String({ description: 'The display name of the SIP Trunk.' })),
          region: t.Optional(t.String({ description: 'The region of the carrier.' })),
          sbc_label: t.Optional(
            t.String({ description: 'The Session Border Controller (SBC) routing label.' }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
        default: 30,
      }),
    ),
  }),
  listPhoneSitesQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listPhoneSitesResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.String({ description: 'The number of records returned within a single API call.' }),
    ),
    sites: t.Optional(
      t.Array(
        t.Object({
          country: t.Optional(
            t.Object(
              {
                code: t.Optional(
                  t.String({
                    description:
                      'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the country.' })),
              },
              { description: 'Site country' },
            ),
          ),
          id: t.Optional(t.String({ description: 'Site ID. Unique Identifier of the site.' })),
          main_auto_receptionist: t.Optional(
            t.Object(
              {
                extension_id: t.Optional(t.String({ description: 'Extension ID' })),
                extension_number: t.Optional(t.String({ description: 'Extension number' })),
                id: t.Optional(
                  t.String({
                    description:
                      'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the auto receptionist.' })),
              },
              { description: 'Auto Receptionist for each site.' },
            ),
          ),
          name: t.Optional(t.String({ description: 'Name of the Site.' })),
          site_code: t.Optional(t.String({ description: 'Site Code' })),
        }),
        { description: 'List of site(s).' },
      ),
    ),
    total_records: t.Optional(t.String({ description: 'Total number of records returned.' })),
  }),
  createPhoneSiteBody: t.Object({
    auto_receptionist_name: t.String({
      description:
        'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
    }),
    default_emergency_address: t.Optional(
      t.Object({
        address_line1: t.String({
          description:
            'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
        }),
        address_line2: t.Optional(
          t.String({
            description:
              'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
          }),
        ),
        city: t.String({
          description:
            'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
        }),
        country: t.String({
          minLength: 2,
          maxLength: 2,
          description:
            "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
        }),
        state_code: t.String({
          description:
            'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
        }),
        zip: t.String({
          description:
            'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
        }),
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Name of the Site.' }),
    short_extension: t.Optional(
      t.Object(
        {
          length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              default: 3,
            }),
          ),
        },
        { description: 'Short extension of the phone site.' },
      ),
    ),
    site_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifier for a site. If site code is enabled, this field is required.\n\n',
      }),
    ),
  }),
  createPhoneSiteResponse204: t.Object({
    id: t.Optional(t.String({ description: 'Site ID: Unique Identifier of a site.' })),
    name: t.Optional(t.String({ description: 'Name of the site.' })),
  }),
  getASiteParams: t.Object({ siteId: t.String() }),
  getASiteResponse200: t.Object({
    country: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              description:
                'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the country.' })),
        },
        { description: 'Site country' },
      ),
    ),
    id: t.Optional(t.String({ description: 'Site ID. Unique Identifier of the site.' })),
    main_auto_receptionist: t.Optional(
      t.Object(
        {
          extension_id: t.Optional(t.String({ description: 'Extension ID' })),
          extension_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Extension number' }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the Auto Receptionist.' })),
          name: t.Optional(t.String({ description: 'Name of the auto receptionist.' })),
        },
        {
          description:
            '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
        },
      ),
    ),
    name: t.Optional(t.String({ description: 'Name of the Site.' })),
    short_extension: t.Optional(
      t.Object(
        {
          length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The length of short extension number for the site.',
              default: 3,
            }),
          ),
        },
        { description: 'Short extension of the phone site.' },
      ),
    ),
    site_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
      }),
    ),
  }),
  deletePhoneSiteParams: t.Object({ siteId: t.String() }),
  deletePhoneSiteQuery: t.Object({ transfer_site_id: t.String() }),
  deletePhoneSiteResponse204: t.Unknown(),
  updateSiteDetailsParams: t.Object({ siteId: t.String() }),
  updateSiteDetailsBody: t.Object({
    name: t.Optional(t.String({ description: 'Name of the site.' })),
    site_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
      }),
    ),
  }),
  updateSiteDetailsResponse204: t.Unknown(),
  listPhoneUsersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    next_page_token: t.Optional(t.String()),
    site_id: t.Optional(t.String()),
  }),
  listPhoneUsersResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'The number of records returned from a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total records found for this query.',
      }),
    ),
    users: t.Optional(
      t.Array(
        t.Object({
          calling_plans: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(
                  t.String({ description: 'Name of the calling plan that user is enrolled in.' }),
                ),
                type: t.Optional(
                  t.String({ description: 'Type of calling plan that user is enrolled in.' }),
                ),
              }),
            ),
          ),
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the user.' }),
          ),
          extension_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: "Extension number assigned to the user's Zoom phone number.",
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the user (userId).' })),
          name: t.Optional(t.String({ description: 'Name of the user.' })),
          phone_user_id: t.Optional(
            t.String({ description: 'Zoom Phone Identifier of the user.' }),
          ),
          site: t.Optional(
            t.Object({
              id: t.Optional(
                t.String({
                  description:
                    'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                }),
              ),
              name: t.Optional(t.String({ description: 'Name of the site.' })),
            }),
          ),
          status: t.Optional(
            t.String({
              description:
                "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
            }),
          ),
        }),
      ),
    ),
  }),
  phoneUserParams: t.Object({ userId: t.String() }),
  phoneUserResponse200: t.Object(
    {
      calling_plan: t.Optional(
        t.Array(
          t.Object({
            type: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
              }),
            ),
          }),
          { description: 'Calling Plan of the user' },
        ),
      ),
      email: t.Optional(t.String({ description: 'Email address of the user.' })),
      extension_number: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Extension number' }),
      ),
      id: t.Optional(t.String({ description: 'Zoom User Id.' })),
      phone_numbers: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: 'Phone Number Id' })),
            number: t.Optional(t.String({ description: 'Phone number' })),
          }),
        ),
      ),
      phone_user_id: t.Optional(t.String({ description: 'Zoom Phone User Id.' })),
      site_admin: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
        }),
      ),
      site_id: t.Optional(
        t.String({
          description:
            'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['activate', 'deactivate'], {
          description:
            'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
          default: undefined,
        }),
      ),
    },
    { description: 'Zoom User Profile' },
  ),
  updateUserProfileParams: t.Object({ userId: t.String() }),
  updateUserProfileBody: t.Object({
    extension_number: t.Optional(
      t.String({
        description:
          'The extension number of the user. The number must be complete (i.e. site number + short extension).',
      }),
    ),
    site_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
      }),
    ),
  }),
  updateUserProfileResponse204: t.Unknown(),
  phoneUserCallLogsParams: t.Object({ userId: t.String() }),
  phoneUserCallLogsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    from: t.Date(),
    to: t.Date(),
    type: t.Optional(t.UnionEnum(['all', 'missed'], { default: undefined })),
    next_page_token: t.Optional(t.String()),
    phone_number: t.Optional(t.String()),
    time_type: t.Optional(t.UnionEnum(['startTime', 'endTime'], { default: 'startTime' })),
  }),
  phoneUserCallLogsResponse200: t.Object(
    {
      call_logs: t.Optional(
        t.Array(
          t.Object({
            accepted_by: t.Optional(
              t.Object(
                {
                  extension_number: t.Optional(t.String()),
                  location: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                  number_type: t.Optional(t.String()),
                  phone_number: t.Optional(t.String()),
                },
                { description: 'Indicates who accepted the call.' },
              ),
            ),
            call_id: t.Optional(t.String({ description: 'Unique identifier of the phone call.' })),
            callee_name: t.Optional(t.String({ description: 'Contact name of callee' })),
            callee_number: t.Optional(t.String({ description: 'Number of callee' })),
            callee_number_type: t.Optional(
              t.String({ description: "Type of callee's number. 1 - internal | 2 - external" }),
            ),
            caller_name: t.Optional(t.String({ description: 'Contact name of caller' })),
            caller_number: t.Optional(t.String({ description: 'Number of caller' })),
            caller_number_type: t.Optional(
              t.String({ description: "Type of caller's number. 1 - internal | 2 - external" }),
            ),
            charge: t.Optional(t.String({ description: 'Billing charge for the call.' })),
            client_code: t.Optional(t.String({ description: 'Client code.' })),
            date_time: t.Optional(t.String({ description: 'Start time of the call' })),
            direction: t.Optional(
              t.String({ description: 'Direction of the call. "inbound" | "outbound"' }),
            ),
            duration: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Duration of the call in seconds.',
              }),
            ),
            forwarded_by: t.Optional(
              t.Object(
                {
                  extension_number: t.Optional(t.String()),
                  location: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                  number_type: t.Optional(t.String()),
                  phone_number: t.Optional(t.String()),
                },
                { description: 'Indicates where the call was forwarded from.' },
              ),
            ),
            forwarded_to: t.Optional(
              t.Object(
                {
                  extension_number: t.Optional(t.String()),
                  location: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                  number_type: t.Optional(t.String()),
                  phone_number: t.Optional(t.String()),
                },
                { description: 'Indicates who the call was forwarded to.' },
              ),
            ),
            has_recording: t.Optional(
              t.Boolean({ description: 'Whether the call has a recording or not.' }),
            ),
            has_voicemail: t.Optional(
              t.Boolean({ description: 'Whether the call has voicemail or not.' }),
            ),
            id: t.Optional(t.String({ description: 'Call Log ID' })),
            outgoing_by: t.Optional(
              t.Object({
                extension_number: t.Optional(t.String()),
                location: t.Optional(t.String()),
                name: t.Optional(t.String()),
                number_type: t.Optional(t.String()),
                phone_number: t.Optional(t.String()),
              }),
            ),
            path: t.Optional(t.String({ description: 'Path of the call log.' })),
            rate: t.Optional(t.String({ description: 'Billing rate for the call.' })),
            recording_type: t.Optional(
              t.String({
                description:
                  'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
              }),
            ),
            result: t.Optional(
              t.String({
                description: 'Result of the call. "call_connected" | "recorded" | "no_answer"',
              }),
            ),
            site: t.Optional(
              t.Object({
                id: t.Optional(
                  t.String({
                    description:
                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                  }),
                ),
                name: t.Optional(
                  t.String({ description: 'Name of the site where the phone number is assigned.' }),
                ),
              }),
            ),
            user_id: t.Optional(t.String({ description: 'User ID or user email.' })),
            waiting_time: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Waiting time for the call, in seconds.',
              }),
            ),
          }),
          { description: 'Call Log' },
        ),
      ),
      from: t.Optional(
        t.String({ description: 'Date from which you would like to view the logs.' }),
      ),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      page_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of pages' }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of records returned within a single API call for each page.',
        }),
      ),
      to: t.Optional(
        t.String({ description: 'Date up to which you would like to view the phone log.' }),
      ),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of records returned.',
        }),
      ),
    },
    { description: 'Phone User Call Logs' },
  ),
  deleteCallLogParams: t.Object({ userId: t.String(), callLogId: t.String() }),
  deleteCallLogResponse204: t.Unknown(),
  assignCallingPlanParams: t.Object({ userId: t.String() }),
  assignCallingPlanBody: t.Object({
    calling_plans: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(
            t.String({
              description:
                '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
            }),
          ),
        }),
      ),
    ),
  }),
  assignCallingPlanResponse200: t.Unknown(),
  unassignCallingPlanParams: t.Object({ userId: t.String(), type: t.String() }),
  unassignCallingPlanResponse204: t.Unknown(),
  assignPhoneNumberParams: t.Object({ userId: t.String() }),
  assignPhoneNumberBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'ID for phone number' })),
          number: t.Optional(t.String({ description: 'Phone number in E164 format.' })),
        }),
      ),
    ),
  }),
  assignPhoneNumberResponse200: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'ID of the phone number' })),
          number: t.Optional(
            t.String({ description: 'The phone number that is assigned to the user.' }),
          ),
        }),
        { description: 'Assigned phone number' },
      ),
    ),
  }),
  UnassignPhoneNumberParams: t.Object({ userId: t.String(), phoneNumberId: t.String() }),
  UnassignPhoneNumberResponse204: t.Unknown(),
  phoneUserRecordingsParams: t.Object({ userId: t.String() }),
  phoneUserRecordingsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Date(),
  }),
  phoneUserRecordingsResponse200: t.Object(
    {
      from: t.Optional(t.Date({ description: 'Start date for the query.' })),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      page_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of pages.' }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of records returned within a single API call for each page.',
        }),
      ),
      recordings: t.Optional(
        t.Array(
          t.Object({
            callee_name: t.Optional(t.String({ description: 'Contact name of callee' })),
            callee_number: t.Optional(t.String({ description: 'Number of callee' })),
            callee_number_type: t.Optional(
              t.String({ description: "Type of callee's number. 1 - internal | 2 - external" }),
            ),
            caller_name: t.Optional(t.String({ description: 'Contact name of caller' })),
            caller_number: t.Optional(t.String({ description: 'Number of caller' })),
            caller_number_type: t.Optional(
              t.String({ description: "Type of caller's number. 1 - internal | 2 - external" }),
            ),
            date_time: t.Optional(
              t.String({ description: 'Date and time at which the record is received' }),
            ),
            direction: t.Optional(
              t.String({ description: 'Direction of the call. "inbound" | "outbound"' }),
            ),
            download_url: t.Optional(
              t.String({
                description:
                  "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
              }),
            ),
            duration: t.Optional(
              t.String({
                description:
                  'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
              }),
            ),
            id: t.Optional(t.String({ description: 'ID of recording' })),
          }),
          { description: 'Recordings' },
        ),
      ),
      to: t.Optional(t.Date({ description: 'End date.' })),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of records returned.',
        }),
      ),
    },
    { description: 'Phone User Recordings' },
  ),
  phoneUserSettingsParams: t.Object({ userId: t.String() }),
  phoneUserSettingsResponse200: t.Object(
    {
      area_code: t.Optional(t.String({ description: 'Area Code of User' })),
      company_number: t.Optional(
        t.String({
          description:
            "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
        }),
      ),
      desk_phone: t.Optional(
        t.Object(
          {
            keys_positions: t.Optional(
              t.Object({
                primary_number: t.Optional(
                  t.String({ description: 'Primary number of the user.' }),
                ),
              }),
            ),
          },
          { description: 'Contains information on phones or devices provisioned for the user.' },
        ),
      ),
      outbound_caller: t.Optional(
        t.Object(
          { number: t.Optional(t.String({ description: 'Outbound calling number' })) },
          { description: 'Outbound Caller Info' },
        ),
      ),
      outbound_caller_ids: t.Optional(
        t.Object({
          is_default: t.Optional(
            t.Boolean({
              description:
                'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Outbound caller name.' })),
          number: t.Optional(t.String({ description: 'Outbound caller number.' })),
        }),
      ),
      voice_mail: t.Optional(
        t.Object(
          {
            access_user_id: t.Optional(
              t.String({
                description:
                  'The user that is allowed to access voicemail messages for the extension.',
              }),
            ),
            delete: t.Optional(
              t.Boolean({
                description:
                  'Specifies whether the user has delete permissions. The default is **false**.',
              }),
            ),
            download: t.Optional(
              t.Boolean({
                description:
                  'Specifies whether the user has download permissions. The default is **false**.',
              }),
            ),
            shared_id: t.Optional(
              t.String({
                description: 'Unique identifier of the shared voicemail that the user can access.',
              }),
            ),
          },
          {
            description:
              '[Shared voicemail access](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) assigned to user.',
          },
        ),
      ),
    },
    { description: 'Phone User Setting' },
  ),
  addUserSettingParams: t.Object({ userId: t.String(), settingType: t.String() }),
  addUserSettingBody: t.Object({
    voice_mail: t.Optional(
      t.Object(
        {
          access_user_id: t.Optional(
            t.String({
              description:
                'Specify the user ID of a user with whom to share voicemail access permissions. ',
            }),
          ),
          delete: t.Optional(
            t.Boolean({
              description:
                'Specifies whether the user has delete permissions. The default is **false**.',
            }),
          ),
          download: t.Optional(
            t.Boolean({
              description:
                'Specifies whether the user has download permissions. The default is **false**.',
            }),
          ),
        },
        { description: 'Update the voicemail setting.' },
      ),
    ),
  }),
  addUserSettingResponse201: t.Object({
    voice_mail: t.Optional(
      t.Object({
        access_user_id: t.Optional(
          t.String({
            description: 'The user that is allowed to access voicemail messages for the extension.',
          }),
        ),
        delete: t.Optional(
          t.Boolean({
            description:
              'Specifies whether the user has delete permissions. The default is **false**.',
          }),
        ),
        download: t.Optional(
          t.Boolean({
            description:
              'Specifies whether the user has download permissions. The default is **false**.',
          }),
        ),
        shared_id: t.Optional(
          t.String({ description: 'Unique identifier of the voicemail that the user can access.' }),
        ),
      }),
    ),
  }),
  addUserSettingResponse400: t.Unknown(),
  deleteUserSettingParams: t.Object({ userId: t.String(), settingType: t.String() }),
  deleteUserSettingQuery: t.Object({ shared_id: t.String() }),
  deleteUserSettingResponse204: t.Unknown(),
  updateUserSettingParams: t.Object({ settingType: t.String(), userId: t.String() }),
  updateUserSettingBody: t.Object({
    voice_mail: t.Optional(
      t.Object(
        {
          access_user_id: t.Optional(
            t.String({
              description:
                'Specify the user ID of the user whose voicemail permissions need to be updated.',
            }),
          ),
          delete: t.Optional(
            t.Boolean({
              description:
                'Specify whether the user has delete permissions. The default is **false**.',
            }),
          ),
          download: t.Optional(
            t.Boolean({
              description:
                'Specify whether the user has download permissions. The default is **false**.',
            }),
          ),
          shared_id: t.Optional(t.String({ description: '\nSpecify the ID of the voicemail.' })),
        },
        { description: 'Update the voicemail setting.' },
      ),
    ),
  }),
  updateUserSettingResponse204: t.Unknown(),
  updateUserSettingResponse400: t.Object({}),
  phoneUserVoiceMailsParams: t.Object({ userId: t.String() }),
  phoneUserVoiceMailsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    status: t.Optional(t.UnionEnum(['all', 'read', 'unread'], { default: 'all' })),
    next_page_token: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Date(),
  }),
  phoneUserVoiceMailsResponse200: t.Object(
    {
      from: t.Optional(t.Date({ description: 'Start date for the query.' })),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      page_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of page' }),
      ),
      page_size: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Size of each page' }),
      ),
      to: t.Optional(t.Date({ description: 'End date.' })),
      total_records: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of records' }),
      ),
      voice_mails: t.Optional(
        t.Array(
          t.Object({
            callee_name: t.Optional(t.String({ description: 'Contact name of callee' })),
            callee_number: t.Optional(t.String({ description: 'Number of callee' })),
            callee_number_type: t.Optional(
              t.String({ description: "Type of callee's number. 1 - internal | 2 - external" }),
            ),
            caller_name: t.Optional(t.String({ description: 'Contact name of caller' })),
            caller_number: t.Optional(t.String({ description: 'Number of caller ' })),
            caller_number_type: t.Optional(
              t.String({ description: "Type of caller's number. 1 - internal | 2 - external" }),
            ),
            date_time: t.Optional(t.String({ description: 'Date the voice mail started' })),
            download_url: t.Optional(t.String({ description: 'Download url of attachment' })),
            duration: t.Optional(
              t.String({
                description:
                  'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
              }),
            ),
            id: t.Optional(t.String({ description: 'Id of voice mail' })),
            status: t.Optional(
              t.UnionEnum(['read', 'unread'], {
                description: "Status of the voice mail. Can be either 'read' or 'unread'",
                default: undefined,
              }),
            ),
          }),
          { description: 'Voice Mails' },
        ),
      ),
    },
    { description: 'Phone User Voice Mails' },
  ),
  deleteVoicemailParams: t.Object({ voicemailId: t.String() }),
  deleteVoicemailResponse204: t.Unknown(),
} as const

export type PhoneModel = { [k in keyof typeof PhoneModel]: UnwrapSchema<(typeof PhoneModel)[k]> }
