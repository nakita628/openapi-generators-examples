import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  usersQuery: t.Object({
    status: t.Optional(t.UnionEnum(['active', 'inactive', 'pending'], { default: 'active' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    role_id: t.Optional(t.String()),
    page_number: t.Optional(t.String()),
    include_fields: t.Optional(t.String()),
    next_page_token: t.Optional(t.String()),
  }),
  usersResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the current results.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of all the records available across pages.',
      }),
    ),
    users: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(
            t.Date({ description: "The time when user's account was created." }),
          ),
          custom_attributes: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({ description: 'Unique identifier of the custom attribute.' }),
                ),
                name: t.Optional(t.String({ description: 'Name of the custom attribute.' })),
                value: t.Optional(t.String({ description: 'Value of the custom attribute.' })),
              }),
              {
                description:
                  'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
              },
            ),
          ),
          dept: t.Optional(t.String({ description: 'Department, if provided by the user.' })),
          email: t.String({ description: "User's email address.", default: 'john.doe@gmail.com' }),
          first_name: t.Optional(t.String({ maxLength: 64, description: "User's first name." })),
          group_ids: t.Optional(
            t.Array(t.String(), { description: 'IDs of groups where the user is a member.' }),
          ),
          host_key: t.Optional(
            t.String({
              description:
                'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
            }),
          ),
          id: t.Optional(t.String({ description: 'User ID.' })),
          im_group_ids: t.Optional(
            t.Array(t.String(), {
              description: 'IDs of IM directory groups where the user is a member.',
            }),
          ),
          last_client_version: t.Optional(
            t.String({ description: 'The last client version that user used to login.' }),
          ),
          last_login_time: t.Optional(
            t.Date({
              description:
                "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
            }),
          ),
          last_name: t.Optional(t.String({ maxLength: 64, description: "User's last name." })),
          plan_united_type: t.Optional(
            t.String({
              description:
                'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
            }),
          ),
          pmi: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Personal meeting ID of the user.',
            }),
          ),
          role_id: t.Optional(
            t.String({
              description:
                'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
            }),
          ),
          status: t.Optional(t.String({ example: 'active', description: "User's status" })),
          timezone: t.Optional(t.String({ description: 'The time zone of the user.' })),
          type: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
          }),
          verified: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
            }),
          ),
        }),
        { description: 'List of user objects.' },
      ),
    ),
  }),
  userCreateBody: t.Object({
    action: t.UnionEnum(['create', 'autoCreate', 'custCreate', 'ssoCreate'], {
      description:
        'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
      default: undefined,
    }),
    user_info: t.Optional(
      t.Object({
        email: t.String({ maxLength: 128, description: 'User email address.' }),
        first_name: t.Optional(
          t.String({
            maxLength: 64,
            description: "User's first name: cannot contain more than 5 Chinese words.",
          }),
        ),
        last_name: t.Optional(
          t.String({
            maxLength: 64,
            description: "User's last name: cannot contain more than 5 Chinese words.",
          }),
        ),
        password: t.Optional(
          t.String({
            minLength: 8,
            maxLength: 32,
            description:
              "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
          }),
        ),
        type: t.UnionEnum([1, 2, 3, 99], {
          description:
            'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
          default: undefined,
        }),
      }),
    ),
  }),
  userCreateResponse201: t.Object({
    email: t.Optional(t.String({ description: 'User email address.' })),
    first_name: t.Optional(t.String({ maxLength: 64, description: "User's first name." })),
    id: t.Optional(t.String({ description: 'User ID.' })),
    last_name: t.Optional(t.String({ maxLength: 64, description: "User's last name." })),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 99], {
        description:
          'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
        default: undefined,
      }),
    ),
  }),
  userEmailQuery: t.Object({ email: t.String() }),
  userEmailResponse200: t.Object({
    existed_email: t.Optional(
      t.Boolean({ description: 'Indicates whether or not the email already exists in Zoom.' }),
    ),
  }),
  userZakResponse200: t.Object({ token: t.Optional(t.String({ description: "The user's ZAK." })) }),
  userVanityNameQuery: t.Object({ vanity_name: t.String() }),
  userVanityNameResponse200: t.Object({
    existed: t.Optional(
      t.Boolean({
        description:
          'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
      }),
    ),
  }),
  userParams: t.Object({ userId: t.String() }),
  userQuery: t.Object({
    login_type: t.Optional(t.UnionEnum(['0', '1', '99', '100', '101'], { default: undefined })),
  }),
  userResponse200: t.Intersect([
    t.Object({ id: t.Optional(t.String({ description: 'User ID.' })) }),
    t.Object(
      {
        created_at: t.Optional(t.Date({ description: 'User create time.' })),
        dept: t.Optional(t.String({ description: 'Department.' })),
        email: t.String({ description: "User's email address.", default: 'john.doe@email.com' }),
        first_name: t.Optional(t.String({ maxLength: 64, description: "User's first name." })),
        last_client_version: t.Optional(
          t.String({ description: 'User last login client version.' }),
        ),
        last_login_time: t.Optional(t.Date({ description: 'User last login time.' })),
        last_name: t.Optional(t.String({ maxLength: 64, description: "User's last name." })),
        pmi: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Personal meeting ID.',
          }),
        ),
        role_name: t.Optional(
          t.String({
            description:
              "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
          }),
        ),
        timezone: t.Optional(t.String({ description: 'The time zone of the user.' })),
        type: t.UnionEnum([1, 2, 3, 99], {
          description:
            "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
          default: undefined,
        }),
        use_pmi: t.Optional(
          t.Boolean({
            description: 'Use Personal Meeting ID for instant meetings.',
            default: false,
          }),
        ),
      },
      { description: 'The user object represents a specific user on Zoom.' },
    ),
    t.Object({
      account_id: t.Optional(t.String({ description: "User's account ID." })),
      cms_user_id: t.Optional(
        t.String({ description: 'CMS ID of user, only enabled for Kaltura integration.' }),
      ),
      company: t.Optional(t.String({ description: "User's company." })),
      created_at: t.Optional(
        t.Date({ description: 'The date and time at which this user was created.' }),
      ),
      custom_attributes: t.Optional(
        t.Object(
          {
            key: t.Optional(t.String({ description: 'Identifier for the custom attribute.' })),
            name: t.Optional(t.String({ description: 'Name of the custom attribute.' })),
            value: t.Optional(t.String({ description: 'Value of the custom attribute.' })),
          },
          { description: 'Custom attribute(s) that have been assigned to the user.' },
        ),
      ),
      group_ids: t.Optional(
        t.Array(t.String(), { description: 'IDs of the web groups user belongs to. ' }),
      ),
      host_key: t.Optional(t.String({ description: "User's host key." })),
      im_group_ids: t.Optional(
        t.Array(t.String(), { description: 'IM IDs of the groups user belongs to.' }),
      ),
      jid: t.Optional(t.String()),
      job_title: t.Optional(t.String({ description: "User's job title." })),
      language: t.Optional(t.String({ description: 'Default language for the Zoom Web Portal.' })),
      location: t.Optional(t.String({ description: "User's location." })),
      login_type: t.Optional(
        t.UnionEnum([0, 1, 99, 100, 101], {
          description:
            'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
          default: undefined,
        }),
      ),
      manager: t.Optional(t.String({ format: 'email', description: 'The manager for the user.' })),
      personal_meeting_url: t.Optional(t.String({ description: "User's personal meeting url." })),
      phone_country: t.Optional(
        t.String({
          description:
            "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
        }),
      ),
      phone_number: t.Optional(
        t.String({
          description:
            "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
        }),
      ),
      phone_numbers: t.Optional(
        t.Object({
          code: t.Optional(
            t.String({
              description:
                'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
            }),
          ),
          country: t.Optional(
            t.String({
              description:
                '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
            }),
          ),
          number: t.Optional(t.String({ description: 'Phone number of the user.' })),
          verified: t.Optional(
            t.Boolean({
              description: 'Indicates whether the phone number has been verified by Zoom or not.',
            }),
          ),
        }),
      ),
      pic_url: t.Optional(t.String({ description: "The URL for user's profile picture." })),
      plan_united_type: t.Optional(
        t.String({
          description:
            'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
        }),
      ),
      role_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['pending', 'active', 'inactive'], {
          description: "Status of user's account.",
          default: undefined,
        }),
      ),
      use_pmi: t.Optional(
        t.Boolean({
          description:
            'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
          default: false,
        }),
      ),
      vanity_url: t.Optional(
        t.String({ description: 'Personal meeting room URL, if the user has one.' }),
      ),
      verified: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
        }),
      ),
    }),
  ]),
  userDeleteParams: t.Object({ userId: t.String() }),
  userDeleteQuery: t.Object({
    action: t.Optional(t.UnionEnum(['disassociate', 'delete'], { default: 'disassociate' })),
    transfer_email: t.Optional(t.String()),
    transfer_meeting: t.Optional(t.Boolean()),
    transfer_webinar: t.Optional(t.Boolean()),
    transfer_recording: t.Optional(t.Boolean()),
  }),
  userUpdateParams: t.Object({ userId: t.String() }),
  userUpdateQuery: t.Object({
    login_type: t.Optional(t.UnionEnum(['0', '1', '99', '100', '101'], { default: undefined })),
  }),
  userUpdateBody: t.Object(
    {
      cms_user_id: t.Optional(t.String({ description: 'Kaltura user ID.' })),
      company: t.Optional(t.String({ maxLength: 255, description: "User's company." })),
      custom_attributes: t.Optional(
        t.Object(
          {
            key: t.Optional(t.String({ description: 'Identifier for the custom attribute.' })),
            name: t.Optional(t.String({ description: 'Name of the custom attribute.' })),
            value: t.Optional(t.String({ description: 'Value of the custom attribute.' })),
          },
          { description: 'Custom attribute(s) of the user.' },
        ),
      ),
      dept: t.Optional(t.String({ description: 'Department for user profile: use for report.' })),
      first_name: t.Optional(
        t.String({
          maxLength: 64,
          description: "User's first name. Cannot contain more than 5 Chinese characters.",
        }),
      ),
      group_id: t.Optional(
        t.String({
          description:
            'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
        }),
      ),
      host_key: t.Optional(
        t.String({
          minLength: 6,
          maxLength: 10,
          description: 'Host key. It should be a 6-10 digit number.',
        }),
      ),
      job_title: t.Optional(t.String({ maxLength: 128, description: "User's job title." })),
      language: t.Optional(t.String({ description: 'language' })),
      last_name: t.Optional(
        t.String({
          maxLength: 64,
          description: "User's last name. Cannot contain more than 5 Chinese characters.",
        }),
      ),
      location: t.Optional(t.String({ maxLength: 256, description: "User's location." })),
      manager: t.Optional(t.String({ format: 'email', description: 'The manager for the user.' })),
      phone_country: t.Optional(
        t.String({
          description:
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
        }),
      ),
      phone_number: t.Optional(
        t.String({
          description:
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
        }),
      ),
      phone_numbers: t.Optional(
        t.Object({
          code: t.Optional(
            t.String({
              description:
                'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
            }),
          ),
          country: t.Optional(
            t.String({
              description:
                '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
            }),
          ),
          number: t.Optional(t.String({ description: 'Phone number of the user.' })),
        }),
      ),
      pmi: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Personal meeting ID: length must be 10.',
        }),
      ),
      timezone: t.Optional(
        t.String({
          description:
            'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum([1, 2, 3, 99], {
          description:
            'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
          default: undefined,
        }),
      ),
      use_pmi: t.Optional(
        t.Boolean({ description: 'Use Personal Meeting ID for instant meetings.', default: false }),
      ),
      vanity_name: t.Optional(t.String({ description: 'Personal meeting room name.' })),
    },
    { description: 'The user update object represents a user on Zoom.' },
  ),
  userAssistantsParams: t.Object({ userId: t.String() }),
  userAssistantsResponse200: t.Object(
    {
      assistants: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(t.String({ description: "Assistant's email address." })),
            id: t.Optional(t.String({ description: "Assistant's user ID." })),
          }),
          { description: "List of User's assistants." },
        ),
      ),
    },
    { title: 'User assistants List', description: "List of user's assistants." },
  ),
  userAssistantCreateParams: t.Object({ userId: t.String() }),
  userAssistantCreateBody: t.Object(
    {
      assistants: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(t.String({ description: "Assistant's email address." })),
            id: t.Optional(t.String({ description: "Assistant's user ID." })),
          }),
          { description: "List of User's assistants." },
        ),
      ),
    },
    { title: 'User assistants List', description: "List of user's assistants." },
  ),
  userAssistantCreateResponse201: t.Object({
    add_at: t.Optional(t.Date()),
    ids: t.Optional(t.String({ description: 'User ID.' })),
  }),
  userAssistantsDeleteParams: t.Object({ userId: t.String() }),
  userAssistantDeleteParams: t.Object({ userId: t.String(), assistantId: t.String() }),
  userEmailUpdateParams: t.Object({ userId: t.String() }),
  userEmailUpdateBody: t.Object({
    email: t.String({
      format: 'email',
      description: 'User’s email. The length should be less than 128 characters.',
    }),
  }),
  listMeetingTemplatesParams: t.Object({ userId: t.String() }),
  listMeetingTemplatesResponse200: t.Object({
    templates: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique identifier of the template.' })),
          name: t.Optional(t.String({ description: 'Name of the template.' })),
          type: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
            }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total records found for this request.',
      }),
    ),
  }),
  meetingsParams: t.Object({ userId: t.String() }),
  meetingsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['scheduled', 'live', 'upcoming'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    page_number: t.Optional(t.String()),
  }),
  meetingsResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        meetings: t.Optional(
          t.Array(
            t.Object({
              agenda: t.Optional(
                t.String({
                  description:
                    'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                }),
              ),
              created_at: t.Optional(t.Date({ description: 'Time of creation. ' })),
              duration: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
              ),
              host_id: t.Optional(
                t.String({ description: 'ID of the user who is set as the host of the meeting.' }),
              ),
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'Meeting ID - also known as the meeting number in long (int64) format.',
                }),
              ),
              join_url: t.Optional(
                t.String({ description: 'URL using which participants can join a meeting.' }),
              ),
              pmi: t.Optional(
                t.String({
                  description:
                    '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                }),
              ),
              start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
              timezone: t.Optional(
                t.String({ description: 'Timezone to format the meeting start time. ' }),
              ),
              topic: t.Optional(t.String({ description: 'Meeting topic.' })),
              type: t.Optional(
                t.UnionEnum([1, 2, 3, 8], {
                  description:
                    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                  default: undefined,
                }),
              ),
              uuid: t.Optional(
                t.String({
                  description:
                    'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                }),
              ),
            }),
            { description: 'List of Meeting objects.' },
          ),
        ),
      }),
    ],
    { title: 'Group List', description: 'List of meetings.' },
  ),
  meetingCreateParams: t.Object({ userId: t.String() }),
  meetingCreateBody: t.Object(
    {
      agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description.' })),
      duration: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Meeting duration (minutes). Used for scheduled meetings only.',
        }),
      ),
      password: t.Optional(
        t.String({
          maxLength: 10,
          description:
            'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
        }),
      ),
      recurrence: t.Optional(
        t.Object(
          {
            end_date_time: t.Optional(
              t.Date({
                description:
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
              }),
            ),
            end_times: t.Optional(
              t.Integer({
                maximum: 365,
                description:
                  'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                default: 1,
              }),
            ),
            monthly_day: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                default: 1,
              }),
            ),
            monthly_week: t.Optional(
              t.UnionEnum([-1, 1, 2, 3, 4], {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                default: undefined,
              }),
            ),
            monthly_week_day: t.Optional(
              t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                default: undefined,
              }),
            ),
            repeat_interval: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
              }),
            ),
            type: t.UnionEnum([1, 2, 3], {
              description:
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              default: undefined,
            }),
            weekly_days: t.Optional(
              t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              }),
            ),
          },
          {
            description:
              'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          },
        ),
      ),
      schedule_for: t.Optional(
        t.String({
          description:
            'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
        }),
      ),
      settings: t.Optional(
        t.Object(
          {
            additional_data_center_regions: t.Optional(
              t.Array(t.String(), {
                description:
                  'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
              }),
            ),
            allow_multiple_devices: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
              }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description:
                  "Alternative host's emails or IDs: multiple values separated by a comma.",
              }),
            ),
            alternative_hosts_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                default: true,
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            approved_or_denied_countries_or_regions: t.Optional(
              t.Object(
                {
                  approved_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: t.Optional(
                    t.UnionEnum(['approve', 'deny'], {
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      default: undefined,
                    }),
                  ),
                },
                {
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
              }),
            ),
            authentication_option: t.Optional(
              t.String({
                description:
                  'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
              }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            breakout_room: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: t.Optional(
                    t.Array(
                      t.Object({
                        name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                        participants: t.Optional(
                          t.Array(t.String(), {
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          }),
                        ),
                      }),
                      { description: 'Create room(s).' },
                    ),
                  ),
                },
                {
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                },
              ),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date', default: false }),
            ),
            cn_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in China.', default: false }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            encryption_type: t.Optional(
              t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                default: undefined,
              }),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when the host joins the meeting.' }),
            ),
            in_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in India.', default: false }),
            ),
            jbh_time: t.Optional(
              t.UnionEnum([0, 5, 10], {
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                default: undefined,
              }),
            ),
            join_before_host: t.Optional(
              t.Boolean({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
                default: false,
              }),
            ),
            language_interpretation: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                    }),
                  ),
                  interpreters: t.Optional(
                    t.Array(
                      t.Object({
                        email: t.Optional(
                          t.String({
                            format: 'email',
                            description: 'Email address of the interpreter.',
                          }),
                        ),
                        languages: t.Optional(
                          t.String({
                            description:
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                          }),
                        ),
                      }),
                      { description: 'Information associated with the interpreter.' },
                    ),
                  ),
                },
                {
                  description:
                    "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                },
              ),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({
                description:
                  'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
              }),
            ),
            mute_upon_entry: t.Optional(
              t.Boolean({ description: 'Mute participants upon entry.', default: false }),
            ),
            participant_video: t.Optional(
              t.Boolean({ description: 'Start video when participants join the meeting.' }),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
              }),
            ),
            use_pmi: t.Optional(
              t.Boolean({
                description:
                  'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
                default: false,
              }),
            ),
            waiting_room: t.Optional(
              t.Boolean({
                description:
                  'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
              }),
            ),
            watermark: t.Optional(
              t.Boolean({
                description: 'Add watermark when viewing a shared screen.',
                default: false,
              }),
            ),
          },
          { description: 'Meeting settings.' },
        ),
      ),
      start_time: t.Optional(
        t.Date({
          description:
            'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        }),
      ),
      template_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
        }),
      ),
      timezone: t.Optional(
        t.String({
          description:
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        }),
      ),
      topic: t.Optional(t.String({ description: 'Meeting topic.' })),
      tracking_fields: t.Optional(
        t.Array(
          t.Object({
            field: t.String({ description: 'Label of the tracking field.' }),
            value: t.Optional(t.String({ description: 'Tracking fields value' })),
          }),
          { description: 'Tracking fields' },
        ),
      ),
      type: t.Optional(
        t.UnionEnum([1, 2, 3, 8], {
          description:
            'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
          default: 2,
        }),
      ),
    },
    { description: 'Base object for meeting.' },
  ),
  meetingCreateResponse201: t.Intersect([
    t.Object({
      assistant_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
        }),
      ),
      host_email: t.Optional(
        t.String({ format: 'email', description: 'Email address of the meeting host.' }),
      ),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        }),
      ),
      registration_url: t.Optional(
        t.String({
          description:
            'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
        }),
      ),
    }),
    t.Object(
      {
        agenda: t.Optional(t.String({ description: 'Agenda' })),
        created_at: t.Optional(
          t.Date({ description: 'The date and time at which this meeting was created.' }),
        ),
        duration: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
        ),
        h323_password: t.Optional(t.String({ description: 'H.323/SIP room system password' })),
        join_url: t.Optional(
          t.String({
            description:
              'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
          }),
        ),
        occurrences: t.Optional(
          t.Array(
            t.Object(
              {
                duration: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
                ),
                occurrence_id: t.Optional(
                  t.String({
                    description:
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                  }),
                ),
                start_time: t.Optional(t.Date({ description: 'Start time.' })),
                status: t.Optional(t.String({ description: 'Occurrence status.' })),
              },
              {
                description:
                  'Occurence object. This object is only returned for Recurring Webinars.',
              },
            ),
            { description: 'Array of occurrence objects.' },
          ),
        ),
        password: t.Optional(
          t.String({
            description:
              'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
          }),
        ),
        pmi: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
          }),
        ),
        recurrence: t.Optional(
          t.Object(
            {
              end_date_time: t.Optional(
                t.Date({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: t.Optional(
                t.Integer({
                  maximum: 365,
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  default: 1,
                }),
              ),
              monthly_day: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  default: 1,
                }),
              ),
              monthly_week: t.Optional(
                t.UnionEnum([-1, 1, 2, 3, 4], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  default: undefined,
                }),
              ),
              monthly_week_day: t.Optional(
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  default: undefined,
                }),
              ),
              repeat_interval: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                }),
              ),
              type: t.UnionEnum([1, 2, 3], {
                description:
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                default: undefined,
              }),
              weekly_days: t.Optional(
                t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  default: '1',
                }),
              ),
            },
            {
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            },
          ),
        ),
        settings: t.Optional(
          t.Object(
            {
              allow_multiple_devices: t.Optional(
                t.Boolean({
                  description:
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              alternative_hosts: t.Optional(
                t.String({
                  description:
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                }),
              ),
              alternative_hosts_email_notification: t.Optional(
                t.Boolean({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  default: true,
                }),
              ),
              approval_type: t.Optional(
                t.UnionEnum([0, 1, 2], {
                  description:
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  default: 2,
                }),
              ),
              approved_or_denied_countries_or_regions: t.Optional(
                t.Object(
                  {
                    approved_list: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'List of countries/regions from where participants can join this meeting. ',
                      }),
                    ),
                    denied_list: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'List of countries/regions from where participants can not join this meeting. ',
                      }),
                    ),
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      }),
                    ),
                    method: t.Optional(
                      t.UnionEnum(['approve', 'deny'], {
                        description:
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        default: undefined,
                      }),
                    ),
                  },
                  {
                    description:
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                  },
                ),
              ),
              audio: t.Optional(
                t.UnionEnum(['both', 'telephony', 'voip'], {
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  default: 'both',
                }),
              ),
              authentication_domains: t.Optional(
                t.String({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                }),
              ),
              authentication_exception: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the participant.',
                      }),
                    ),
                    name: t.Optional(t.String({ description: 'Name of the participant.' })),
                  }),
                  {
                    description:
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                  },
                ),
              ),
              authentication_name: t.Optional(
                t.String({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                }),
              ),
              authentication_option: t.Optional(
                t.String({ description: 'Meeting authentication option id.' }),
              ),
              auto_recording: t.Optional(
                t.UnionEnum(['local', 'cloud', 'none'], {
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  default: 'none',
                }),
              ),
              breakout_room: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      }),
                    ),
                    rooms: t.Optional(
                      t.Array(
                        t.Object({
                          name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                          participants: t.Optional(
                            t.Array(t.String(), {
                              description:
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                            }),
                          ),
                        }),
                        { description: 'Create room(s).' },
                      ),
                    ),
                  },
                  {
                    description:
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  },
                ),
              ),
              close_registration: t.Optional(
                t.Boolean({ description: 'Close registration after event date', default: false }),
              ),
              cn_meeting: t.Optional(
                t.Boolean({ description: 'Host meeting in China.', default: false }),
              ),
              contact_email: t.Optional(
                t.String({ description: 'Contact email for registration' }),
              ),
              contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
              custom_keys: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(
                      t.String({
                        maxLength: 64,
                        description: 'Custom key associated with the user.',
                      }),
                    ),
                    value: t.Optional(
                      t.String({
                        maxLength: 256,
                        description: 'Value of the custom key associated with the user.',
                      }),
                    ),
                  }),
                  { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
                ),
              ),
              encryption_type: t.Optional(
                t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  default: undefined,
                }),
              ),
              enforce_login: t.Optional(
                t.Boolean({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              enforce_login_domains: t.Optional(
                t.String({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                }),
              ),
              global_dial_in_countries: t.Optional(
                t.Array(t.String(), { description: 'List of global dial-in countries' }),
              ),
              global_dial_in_numbers: t.Optional(
                t.Array(
                  t.Object({
                    city: t.Optional(
                      t.String({
                        description: 'City of the number, if any. For example, Chicago.',
                      }),
                    ),
                    country: t.Optional(
                      t.String({ description: 'Country code. For example, BR.' }),
                    ),
                    country_name: t.Optional(
                      t.String({ description: 'Full name of country. For example, Brazil.' }),
                    ),
                    number: t.Optional(
                      t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                    ),
                    type: t.Optional(
                      t.UnionEnum(['toll', 'tollfree'], {
                        description: 'Type of number. ',
                        default: undefined,
                      }),
                    ),
                  }),
                  { description: 'Global Dial-in Countries/Regions' },
                ),
              ),
              host_video: t.Optional(
                t.Boolean({ description: 'Start video when the host joins the meeting.' }),
              ),
              in_meeting: t.Optional(
                t.Boolean({ description: 'Host meeting in India.', default: false }),
              ),
              jbh_time: t.Optional(
                t.UnionEnum([0, 5, 10], {
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  default: undefined,
                }),
              ),
              join_before_host: t.Optional(
                t.Boolean({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  default: false,
                }),
              ),
              language_interpretation: t.Optional(
                t.Object({
                  enable: t.Optional(t.Boolean()),
                  interpreters: t.Optional(
                    t.Array(
                      t.Object({
                        email: t.Optional(
                          t.String({
                            format: 'email',
                            description: 'Email address of the interpreter.',
                          }),
                        ),
                        languages: t.Optional(
                          t.String({
                            description:
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                          }),
                        ),
                      }),
                      { description: 'Information associated with the interpreter.' },
                    ),
                  ),
                }),
              ),
              meeting_authentication: t.Optional(
                t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
              ),
              mute_upon_entry: t.Optional(
                t.Boolean({ description: 'Mute participants upon entry.', default: false }),
              ),
              participant_video: t.Optional(
                t.Boolean({ description: 'Start video when participants join the meeting.' }),
              ),
              registrants_confirmation_email: t.Optional(
                t.Boolean({
                  description:
                    'Send confirmation email to registrants upon successful registration.',
                }),
              ),
              registrants_email_notification: t.Optional(
                t.Boolean({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                }),
              ),
              registration_type: t.Optional(
                t.UnionEnum([1, 2, 3], {
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  default: 1,
                }),
              ),
              show_share_button: t.Optional(
                t.Boolean({
                  description:
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                }),
              ),
              use_pmi: t.Optional(
                t.Boolean({
                  description:
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  default: false,
                }),
              ),
              waiting_room: t.Optional(
                t.Boolean({ description: 'Enable waiting room', default: false }),
              ),
              watermark: t.Optional(
                t.Boolean({
                  description: 'Add watermark when viewing a shared screen.',
                  default: false,
                }),
              ),
            },
            { description: 'Meeting settings.' },
          ),
        ),
        start_time: t.Optional(
          t.Date({
            description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
          }),
        ),
        start_url: t.Optional(
          t.String({
            description:
              'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
          }),
        ),
        timezone: t.Optional(t.String({ description: 'Timezone to format start_time' })),
        topic: t.Optional(t.String({ maxLength: 200, description: 'Meeting topic' })),
        tracking_fields: t.Optional(
          t.Array(
            t.Object({
              field: t.Optional(t.String({ description: 'Label of the tracking field.' })),
              value: t.Optional(t.String({ description: 'Value for the field.' })),
              visible: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                }),
              ),
            }),
            { description: 'Tracking fields' },
          ),
        ),
        type: t.Optional(t.UnionEnum([1, 2, 3, 8], { description: 'Meeting Type', default: 2 })),
      },
      { description: 'Meeting object' },
    ),
  ]),
  userPACsParams: t.Object({ userId: t.String() }),
  userPACsResponse200: t.Object({
    pac_accounts: t.Optional(
      t.Array(
        t.Object({
          conference_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Conference ID.' }),
          ),
          dedicated_dial_in_number: t.Optional(
            t.Array(
              t.Object({
                country: t.Optional(t.String({ description: 'Country code.' })),
                number: t.Optional(
                  t.String({ description: 'Dial-in number: length is less than 16.' }),
                ),
              }),
              { description: 'List of dedicated dial-in numbers.' },
            ),
          ),
          global_dial_in_numbers: t.Optional(
            t.Array(
              t.Object({
                country: t.Optional(t.String({ description: 'Country code.' })),
                number: t.Optional(
                  t.String({ description: 'Dial-in number: length is less than 16.' }),
                ),
              }),
              { description: 'List of global dial-in numbers.' },
            ),
          ),
          listen_only_password: t.Optional(
            t.String({
              maxLength: 6,
              description: 'Listen-Only password: numeric value - length is less than 6.',
            }),
          ),
          participant_password: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 6,
              description: 'Participant password: numeric value - length is less than 6.',
            }),
          ),
        }),
      ),
    ),
  }),
  userPasswordParams: t.Object({ userId: t.String() }),
  userPasswordBody: t.Object({
    password: t.String({
      description:
        'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
    }),
  }),
  userPermissionParams: t.Object({ userId: t.String() }),
  userPermissionResponse200: t.Object(
    { permissions: t.Optional(t.Array(t.String(), { description: 'List of user permissions.' })) },
    { description: '' },
  ),
  userPictureParams: t.Object({ userId: t.String() }),
  userPictureBody: t.Form({ pic_file: t.File({ description: "The file's path. " }) }),
  updatePresenceStatusParams: t.Object({ userId: t.String() }),
  updatePresenceStatusBody: t.Object({
    duration: t.Optional(
      t.Integer({
        minimum: 20,
        maximum: 1440,
        description:
          "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['Do_No_Disturb', 'Away', 'Available'], {
        description:
          'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
        default: undefined,
      }),
    ),
  }),
  updatePresenceStatusResponse204: t.Unknown(),
  recordingsListParams: t.Object({ userId: t.String() }),
  recordingsListQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    mc: t.Optional(t.String({ default: 'false' })),
    trash: t.Optional(t.Boolean({ default: false })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    trash_type: t.Optional(t.String({ default: 'meeting_recordings' })),
  }),
  recordingsListResponse200: t.Intersect(
    [
      t.Object(
        {
          from: t.Optional(t.Date({ description: 'Start Date.' })),
          to: t.Optional(t.Date({ description: 'End Date.' })),
        },
        { description: 'DateTime Object.' },
      ),
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned within a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of all records available across pages.',
            }),
          ),
        },
        { description: 'Pagination object.' },
      ),
      t.Object({
        meetings: t.Optional(
          t.Array(
            t.Intersect(
              [
                t.Object({
                  account_id: t.Optional(
                    t.String({ description: 'Unique Identifier of the user account.' }),
                  ),
                  duration: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
                  ),
                  host_id: t.Optional(
                    t.String({ description: 'ID of the user set as host of meeting.' }),
                  ),
                  id: t.Optional(
                    t.String({ description: 'Meeting ID - also known as the meeting number.' }),
                  ),
                  recording_count: t.Optional(
                    t.String({
                      description:
                        'Number of recording files returned in the response of this API call.',
                    }),
                  ),
                  start_time: t.Optional(
                    t.Date({ description: 'The time at which the meeting started.' }),
                  ),
                  topic: t.Optional(t.String({ description: 'Meeting topic.' })),
                  total_size: t.Optional(t.String({ description: 'Total size of the recording.' })),
                  type: t.Optional(
                    t.String({
                      description:
                        'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                    }),
                  ),
                  uuid: t.Optional(
                    t.String({
                      description:
                        'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                    }),
                  ),
                }),
                t.Object({
                  recording_files: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          deleted_time: t.Optional(
                            t.String({
                              description:
                                'The time at which recording was deleted. Returned in the response only for trash query.',
                            }),
                          ),
                          download_url: t.Optional(
                            t.String({
                              description:
                                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                            }),
                          ),
                          file_size: t.Optional(
                            t.Number({ description: 'The recording file size.' }),
                          ),
                          file_type: t.Optional(
                            t.String({
                              description:
                                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                            }),
                          ),
                          id: t.Optional(
                            t.String({
                              description:
                                'The recording file ID. Included in the response of general query.',
                            }),
                          ),
                          meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
                          play_url: t.Optional(
                            t.String({
                              description: 'The URL using which a recording file can be played.',
                            }),
                          ),
                          recording_end: t.Optional(
                            t.String({
                              description: 'The recording end time. Response in general query.',
                            }),
                          ),
                          recording_start: t.Optional(
                            t.String({ description: 'The recording start time.' }),
                          ),
                          recording_type: t.Optional(
                            t.String({
                              description:
                                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                            }),
                          ),
                          status: t.Optional(
                            t.Literal('completed', { description: 'The recording status.' }),
                          ),
                        },
                        { description: 'Recording file object.' },
                      ),
                      { title: 'Recording file List', description: 'List of recording file.' },
                    ),
                  ),
                }),
              ],
              { description: 'The recording meeting object.' },
            ),
            { title: 'Recording List', description: 'List of recordings.' },
          ),
        ),
      }),
    ],
    { title: 'Recording List', description: 'List of recordings.' },
  ),
  userSchedulersParams: t.Object({ userId: t.String() }),
  userSchedulersResponse200: t.Object(
    {
      schedulers: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(t.String({ description: 'Email address of the scheduler.' })),
            id: t.Optional(
              t.String({ description: 'Unique Identifier (User ID) of the Scheduler.' }),
            ),
            pmi: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'PMI of the meeting host in long (int64) format.',
              }),
            ),
          }),
          { description: 'List of users for whom the current user can schedule meetings.' },
        ),
      ),
    },
    { title: 'User schedulers List', description: "List of user's schedulers." },
  ),
  userSchedulersDeleteParams: t.Object({ userId: t.String() }),
  userSchedulerDeleteParams: t.Object({ userId: t.String(), schedulerId: t.String() }),
  userSettingsParams: t.Object({ userId: t.String() }),
  userSettingsQuery: t.Object({
    login_type: t.Optional(t.UnionEnum(['0', '1', '99', '100', '101'], { default: undefined })),
    option: t.Optional(
      t.UnionEnum(['meeting_authentication', 'recording_authentication'], { default: undefined }),
    ),
    custom_query_fields: t.Optional(t.String()),
  }),
  userSettingsResponse200: t.Union([
    t.Object(
      {
        email_notification: t.Optional(
          t.Object(
            {
              alternative_host_reminder: t.Optional(
                t.Boolean({
                  description: 'When an alternative host is set or removed from a meeting.',
                  default: false,
                }),
              ),
              cancel_meeting_reminder: t.Optional(
                t.Boolean({ description: 'When a meeting is cancelled.', default: false }),
              ),
              jbh_reminder: t.Optional(
                t.Boolean({
                  description: 'When attendees join meeting before host.',
                  default: false,
                }),
              ),
              schedule_for_reminder: t.Optional(
                t.Boolean({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  default: false,
                }),
              ),
            },
            { title: 'User settings: Notification settings', description: '' },
          ),
        ),
        feature: t.Optional(
          t.Object(
            {
              cn_meeting: t.Optional(t.Boolean({ description: 'Host meeting in China.' })),
              in_meeting: t.Optional(t.Boolean({ description: 'Host meeting in India.' })),
              large_meeting: t.Optional(t.Boolean({ description: 'Large meeting feature.' })),
              large_meeting_capacity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
                }),
              ),
              meeting_capacity: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'User’s meeting capacity.' }),
              ),
              webinar: t.Optional(t.Boolean({ description: 'Webinar feature.' })),
              webinar_capacity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
                }),
              ),
              zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
            },
            { title: 'User settings: Feature settings', description: '' },
          ),
        ),
        in_meeting: t.Optional(
          t.Object(
            {
              allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
              annotation: t.Optional(
                t.Boolean({
                  description: 'Allow participants to use annotation tools.',
                  default: false,
                }),
              ),
              attendee_on_hold: t.Optional(
                t.Boolean({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  default: false,
                }),
              ),
              auto_saving_chat: t.Optional(
                t.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
              ),
              breakout_room: t.Optional(
                t.Boolean({
                  description:
                    'Allow host to split meeting participants into separate breakout rooms.',
                  default: false,
                }),
              ),
              chat: t.Optional(
                t.Boolean({
                  description: 'Enable chat during meeting for all participants.',
                  default: false,
                }),
              ),
              closed_caption: t.Optional(
                t.Boolean({ description: 'Enable closed captions.', default: false }),
              ),
              co_host: t.Optional(
                t.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
              ),
              custom_data_center_regions: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                }),
              ),
              custom_live_streaming_service: t.Optional(
                t.Boolean({ description: 'Allow custom live streaming.' }),
              ),
              custom_service_instructions: t.Optional(
                t.String({ description: 'Custom service instructions.' }),
              ),
              data_center_regions: t.Optional(
                t.UnionEnum(['HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA', 'DE', 'NL', 'LA'], {
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                  default: undefined,
                }),
              ),
              e2e_encryption: t.Optional(
                t.Boolean({
                  description:
                    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                }),
              ),
              entry_exit_chime: t.Optional(
                t.UnionEnum(['host', 'all', 'none'], {
                  description:
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                  default: 'all',
                }),
              ),
              far_end_camera_control: t.Optional(
                t.Boolean({
                  description: 'Allow another user to take control of the camera.',
                  default: false,
                }),
              ),
              feedback: t.Optional(
                t.Boolean({
                  description: 'Enable option to send feedback to Zoom at the end of the meeting.',
                  default: false,
                }),
              ),
              file_transfer: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                }),
              ),
              group_hd: t.Optional(
                t.Boolean({ description: 'Enable group HD video.', default: false }),
              ),
              non_verbal_feedback: t.Optional(
                t.Boolean({
                  description: 'Enable non-verbal feedback through screens.',
                  default: false,
                }),
              ),
              polling: t.Optional(
                t.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
              ),
              private_chat: t.Optional(
                t.Boolean({
                  description: 'Enable 1:1 private chat between participants during meetings.',
                  default: false,
                }),
              ),
              record_play_voice: t.Optional(
                t.Boolean({ description: 'Record and play their own voice.' }),
              ),
              remote_control: t.Optional(
                t.Boolean({
                  description: 'Enable remote control during screensharing.',
                  default: false,
                }),
              ),
              remote_support: t.Optional(
                t.Boolean({
                  description: 'Allow host to provide 1:1 remote support to a participant.',
                  default: false,
                }),
              ),
              request_permission_to_unmute: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                }),
              ),
              screen_sharing: t.Optional(
                t.Boolean({
                  description:
                    'Allow host and participants to share their screen or content during meetings\n',
                }),
              ),
              share_dual_camera: t.Optional(
                t.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
              ),
              show_meeting_control_toolbar: t.Optional(
                t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
              ),
              virtual_background: t.Optional(
                t.Boolean({ description: 'Enable virtual background.', default: false }),
              ),
              virtual_background_settings: t.Optional(
                t.Object(
                  {
                    allow_upload_custom: t.Optional(
                      t.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                    ),
                    allow_videos: t.Optional(
                      t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                    ),
                    enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                    files: t.Optional(
                      t.Array(
                        t.Object({
                          id: t.Optional(
                            t.String({ description: 'Unique identifier of the file.' }),
                          ),
                          is_default: t.Optional(
                            t.Boolean({
                              description:
                                'Indicates whether or not this file is the default virtual background file.',
                            }),
                          ),
                          name: t.Optional(t.String({ description: 'File name.' })),
                          size: t.Optional(t.String({ description: 'File size.' })),
                          type: t.Optional(t.String({ description: 'File type.' })),
                        }),
                      ),
                    ),
                  },
                  { description: 'Settings to manage virtual background.' },
                ),
              ),
              waiting_room: t.Optional(
                t.Boolean({
                  description:
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                  default: false,
                }),
              ),
              who_can_share_screen: t.Optional(
                t.UnionEnum(['host', 'all'], {
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  default: undefined,
                }),
              ),
              who_can_share_screen_when_someone_is_sharing: t.Optional(
                t.UnionEnum(['host', 'all'], {
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  default: undefined,
                }),
              ),
              workplace_by_facebook: t.Optional(
                t.Boolean({
                  description: 'Allow livestreaming by host through Workplace by Facebook.',
                }),
              ),
            },
            { title: 'User settings: Meeting settings', description: '' },
          ),
        ),
        profile: t.Optional(
          t.Object(
            {
              recording_storage_location: t.Optional(
                t.Object({
                  allowed_values: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    }),
                  ),
                  value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
                }),
              ),
            },
            { title: 'Profile' },
          ),
        ),
        recording: t.Optional(
          t.Object(
            {
              ask_host_to_confirm_disclaimer: t.Optional(
                t.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
              ),
              ask_participants_to_consent_disclaimer: t.Optional(
                t.Boolean({
                  description:
                    'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                }),
              ),
              auto_delete_cmr: t.Optional(
                t.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
              ),
              auto_delete_cmr_days: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 60,
                  description: 'A specified number of days of auto delete cloud recordings.',
                }),
              ),
              auto_recording: t.Optional(
                t.UnionEnum(['local', 'cloud', 'none'], {
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                  default: 'local',
                }),
              ),
              cloud_recording: t.Optional(
                t.Boolean({ description: 'Cloud recording.', default: false }),
              ),
              host_pause_stop_recording: t.Optional(
                t.Boolean({
                  description: 'Host can pause/stop the auto recording in the cloud.',
                  default: false,
                }),
              ),
              ip_address_access_control: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                      }),
                    ),
                    ip_addresses_or_ranges: t.Optional(
                      t.String({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  },
                  {
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  },
                ),
              ),
              local_recording: t.Optional(t.Boolean({ description: 'Local recording.' })),
              record_audio_file: t.Optional(
                t.Boolean({ description: 'Record an audio only file.', default: false }),
              ),
              record_gallery_view: t.Optional(
                t.Boolean({ description: 'Record the gallery view.', default: false }),
              ),
              record_speaker_view: t.Optional(
                t.Boolean({ description: 'Record the active speaker view.', default: false }),
              ),
              recording_audio_transcript: t.Optional(
                t.Boolean({ description: 'Audio transcript.' }),
              ),
              recording_disclaimer: t.Optional(
                t.Boolean({
                  description: 'Show a disclaimer to participants before a recording starts\n',
                }),
              ),
              recording_password_requirement: t.Optional(
                t.Object(
                  {
                    have_letter: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                      }),
                    ),
                    have_number: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                      }),
                    ),
                    have_special_character: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                      }),
                    ),
                    length: t.Optional(
                      t.Integer({
                        maximum: 10,
                        description: 'Minimum required length for the passcode.',
                      }),
                    ),
                    only_allow_numeric: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain only numeric characters.',
                      }),
                    ),
                  },
                  {
                    description:
                      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                  },
                ),
              ),
              save_chat_text: t.Optional(
                t.Boolean({ description: 'Save chat text from the meeting.', default: false }),
              ),
              show_timestamp: t.Optional(
                t.Boolean({ description: 'Show timestamp on video.', default: false }),
              ),
            },
            { title: 'User settings: Recording settings', description: '' },
          ),
        ),
        schedule_meeting: t.Optional(
          t.Object(
            {
              audio_type: t.Optional(
                t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
                  description:
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                  default: 'voip',
                }),
              ),
              default_password_for_scheduled_meetings: t.Optional(
                t.String({ description: 'Passcode for already scheduled meetings\n' }),
              ),
              embed_password_in_join_link: t.Optional(
                t.Boolean({
                  description:
                    'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                }),
              ),
              force_pmi_jbh_password: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for personal meetings if attendees can join before host.',
                }),
              ),
              host_video: t.Optional(
                t.Boolean({ description: 'Start meetings with host video on.' }),
              ),
              join_before_host: t.Optional(
                t.Boolean({ description: 'Join the meeting before host arrives.' }),
              ),
              meeting_password_requirement: t.Optional(
                t.Object(
                  {
                    consecutive_characters_length: t.Optional(
                      t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                    ),
                    have_letter: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                      }),
                    ),
                    have_number: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                      }),
                    ),
                    have_special_character: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                      }),
                    ),
                    have_upper_and_lower_characters: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                      }),
                    ),
                    length: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'The minimum length that the meeting/webinar passcode needs to have.',
                      }),
                    ),
                    only_allow_numeric: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                      }),
                    ),
                    weak_enhance_detection: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  },
                ),
              ),
              participants_video: t.Optional(
                t.Boolean({ description: 'Start meetings with participants video on.' }),
              ),
              personal_meeting: t.Optional(
                t.Boolean({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                }),
              ),
              pmi_password: t.Optional(t.String({ description: 'PMI passcode\n' })),
              pstn_password_protected: t.Optional(
                t.Boolean({
                  description: 'Generate and require passcode for participants joining by phone.',
                }),
              ),
              require_password_for_instant_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              require_password_for_pmi_meetings: t.Optional(
                t.UnionEnum(['jbh_only', 'all', 'none'], {
                  description:
                    'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                  default: undefined,
                }),
              ),
              require_password_for_scheduled_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for meetings which have already been scheduled\n',
                }),
              ),
              require_password_for_scheduling_new_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              use_pmi_for_instant_meetings: t.Optional(
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                }),
              ),
              use_pmi_for_scheduled_meetings: t.Optional(
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                }),
              ),
            },
            { title: 'User settings: Meeting settings', description: '' },
          ),
        ),
        telephony: t.Optional(
          t.Object(
            {
              audio_conference_info: t.Optional(
                t.String({
                  maxLength: 2048,
                  description: 'Third party audio conference info.',
                  default: '',
                }),
              ),
              show_international_numbers_link: t.Optional(
                t.Boolean({
                  description: 'Show the international numbers link on the invitation email.',
                }),
              ),
              telephony_regions: t.Optional(
                t.Object(
                  {
                    allowed_values: t.Optional(
                      t.Array(t.String(), {
                        description: 'Telephony region options provided by Zoom to select from.',
                      }),
                    ),
                    selection_values: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Indicates where most of the participants call into or call from duriing a meeting.',
                  },
                ),
              ),
              third_party_audio: t.Optional(
                t.Boolean({ description: 'Third party audio conference.' }),
              ),
            },
            { title: 'User settings: Meeting settings' },
          ),
        ),
        tsp: t.Optional(
          t.Object(
            {
              call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
              call_out_countries: t.Optional(
                t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
              ),
              show_international_numbers_link: t.Optional(
                t.Boolean({
                  description: 'Show international numbers link on the invitation email',
                }),
              ),
            },
            { title: 'User settings: TSP settings', description: 'Account Settings: TSP.' },
          ),
        ),
      },
      { title: 'User settings' },
    ),
    t.Union([
      t.Object({
        authentication_options: t.Optional(
          t.Array(
            t.Object({
              default_option: t.Optional(
                t.Boolean({ description: 'Authentication default option' }),
              ),
              domains: t.Optional(t.String({ description: 'Authentication domains' })),
              id: t.Optional(t.String({ description: 'Authentication id' })),
              name: t.Optional(t.String({ description: 'Authentication name' })),
              type: t.Optional(
                t.UnionEnum(
                  [
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ],
                  {
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                    default: undefined,
                  },
                ),
              ),
              visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
            }),
            { description: 'Meeting Authentication Options' },
          ),
        ),
        meeting_authentication: t.Optional(
          t.Boolean({ description: 'Only authenticated users can join meetings' }),
        ),
      }),
      t.Object({
        authentication_options: t.Optional(
          t.Array(
            t.Object({
              default_option: t.Optional(
                t.Boolean({ description: 'Authentication default option' }),
              ),
              domains: t.Optional(t.String({ description: 'Authentication domians' })),
              id: t.Optional(t.String({ description: 'Authentication id' })),
              name: t.Optional(t.String({ description: 'Authentication name' })),
              type: t.Optional(
                t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                  description: 'Authentication type',
                  default: undefined,
                }),
              ),
              visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
            }),
            { description: 'Authentication Options' },
          ),
        ),
        recording_authentication: t.Optional(
          t.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
        ),
      }),
    ]),
    t.Object(
      {
        meeting_security: t.Optional(
          t.Object({
            auto_security: t.Optional(
              t.Boolean({
                description:
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
              }),
            ),
            embed_password_in_join_link: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
              }),
            ),
            encryption_type: t.Optional(
              t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                default: undefined,
              }),
            ),
            end_to_end_encrypted_meetings: t.Optional(
              t.Boolean({
                description:
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
              }),
            ),
            meeting_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
              }),
            ),
            meeting_password_requirement: t.Optional(
              t.Object(
                {
                  consecutive_characters_length: t.Optional(
                    t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                  ),
                  have_letter: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    }),
                  ),
                  have_number: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    }),
                  ),
                  have_special_character: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    }),
                  ),
                  have_upper_and_lower_characters: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    }),
                  ),
                  length: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    }),
                  ),
                  only_allow_numeric: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    }),
                  ),
                  weak_enhance_detection: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    }),
                  ),
                },
                {
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                },
              ),
            ),
            phone_password: t.Optional(
              t.Boolean({
                description:
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
              }),
            ),
            pmi_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
              }),
            ),
            require_password_for_scheduled_meeting: t.Optional(
              t.Boolean({
                description: 'Require a passcode for meetings which have already been scheduled.\n',
              }),
            ),
            require_password_for_scheduled_webinar: t.Optional(
              t.Boolean({
                description: 'Require a passcode for webinars which have already been scheduled.\n',
              }),
            ),
            waiting_room: t.Optional(
              t.Boolean({
                description:
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
              }),
            ),
            waiting_room_settings: t.Optional(
              t.Object(
                {
                  participants_to_place_in_waiting_room: t.Optional(
                    t.UnionEnum([0, 1, 2], {
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                      default: undefined,
                    }),
                  ),
                  users_who_can_admit_participants_from_waiting_room: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    }),
                  ),
                  whitelisted_domains_for_waiting_room: t.Optional(
                    t.String({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    }),
                  ),
                },
                { description: 'Specify the settings to be applied if waiting room is enabled.' },
              ),
            ),
            webinar_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
              }),
            ),
          }),
        ),
      },
      { title: 'Meeting/Webinar Security Settings' },
    ),
  ]),
  userSettingsUpdateParams: t.Object({ userId: t.String() }),
  userSettingsUpdateQuery: t.Object({
    option: t.Optional(
      t.UnionEnum(['meeting_authentication', 'recording_authentication', 'meeting_secuirty'], {
        default: undefined,
      }),
    ),
  }),
  userSettingsUpdateBody: t.Union([
    t.Object(
      {
        email_notification: t.Optional(
          t.Object(
            {
              alternative_host_reminder: t.Optional(
                t.Boolean({
                  description: 'When an alternative host is set or removed from a meeting.',
                  default: false,
                }),
              ),
              cancel_meeting_reminder: t.Optional(
                t.Boolean({ description: 'When a meeting is cancelled.', default: false }),
              ),
              jbh_reminder: t.Optional(
                t.Boolean({
                  description: 'When attendees join meeting before host.',
                  default: false,
                }),
              ),
              schedule_for_reminder: t.Optional(
                t.Boolean({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  default: false,
                }),
              ),
            },
            { title: 'User settings: Notification settings', description: '' },
          ),
        ),
        feature: t.Optional(
          t.Object(
            {
              large_meeting: t.Optional(
                t.Boolean({
                  description:
                    'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                }),
              ),
              large_meeting_capacity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                }),
              ),
              meeting_capacity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                }),
              ),
              webinar: t.Optional(
                t.Boolean({ description: 'Enable Webinar feature for the user.' }),
              ),
              webinar_capacity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                }),
              ),
              zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
            },
            { title: 'User settings: Feature settings', description: '' },
          ),
        ),
        in_meeting: t.Optional(
          t.Object(
            {
              allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
              annotation: t.Optional(
                t.Boolean({
                  description: 'Allow participants to use annotation tools.',
                  default: false,
                }),
              ),
              attendee_on_hold: t.Optional(
                t.Boolean({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  default: false,
                }),
              ),
              auto_saving_chat: t.Optional(
                t.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
              ),
              breakout_room: t.Optional(
                t.Boolean({
                  description:
                    'Allow host to split meeting participants into separate breakout rooms.',
                  default: false,
                }),
              ),
              chat: t.Optional(
                t.Boolean({
                  description: 'Enable chat during meeting for all participants.',
                  default: false,
                }),
              ),
              closed_caption: t.Optional(
                t.Boolean({ description: 'Enable closed captions.', default: false }),
              ),
              co_host: t.Optional(
                t.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
              ),
              custom_data_center_regions: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                }),
              ),
              custom_live_streaming_service: t.Optional(
                t.Boolean({ description: 'Allow custom live streaming.' }),
              ),
              custom_service_instructions: t.Optional(
                t.String({ description: 'Custom service instructions.' }),
              ),
              data_center_regions: t.Optional(
                t.UnionEnum(['HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA', 'DE', 'NL', 'LA'], {
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                  default: undefined,
                }),
              ),
              e2e_encryption: t.Optional(
                t.Boolean({
                  description:
                    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                }),
              ),
              entry_exit_chime: t.Optional(
                t.UnionEnum(['host', 'all', 'none'], {
                  description:
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                  default: 'all',
                }),
              ),
              far_end_camera_control: t.Optional(
                t.Boolean({
                  description: 'Allow another user to take control of the camera.',
                  default: false,
                }),
              ),
              feedback: t.Optional(
                t.Boolean({
                  description: 'Enable option to send feedback to Zoom at the end of the meeting.',
                  default: false,
                }),
              ),
              file_transfer: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                }),
              ),
              group_hd: t.Optional(
                t.Boolean({ description: 'Enable group HD video.', default: false }),
              ),
              non_verbal_feedback: t.Optional(
                t.Boolean({
                  description: 'Enable non-verbal feedback through screens.',
                  default: false,
                }),
              ),
              polling: t.Optional(
                t.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
              ),
              private_chat: t.Optional(
                t.Boolean({
                  description: 'Enable 1:1 private chat between participants during meetings.',
                  default: false,
                }),
              ),
              record_play_voice: t.Optional(
                t.Boolean({ description: 'Record and play their own voice.' }),
              ),
              remote_control: t.Optional(
                t.Boolean({
                  description: 'Enable remote control during screensharing.',
                  default: false,
                }),
              ),
              remote_support: t.Optional(
                t.Boolean({
                  description: 'Allow host to provide 1:1 remote support to a participant.',
                  default: false,
                }),
              ),
              request_permission_to_unmute: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                }),
              ),
              screen_sharing: t.Optional(
                t.Boolean({
                  description:
                    'Allow host and participants to share their screen or content during meetings\n',
                }),
              ),
              share_dual_camera: t.Optional(
                t.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
              ),
              show_meeting_control_toolbar: t.Optional(
                t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
              ),
              virtual_background: t.Optional(
                t.Boolean({ description: 'Enable virtual background.', default: false }),
              ),
              virtual_background_settings: t.Optional(
                t.Object(
                  {
                    allow_upload_custom: t.Optional(
                      t.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                    ),
                    allow_videos: t.Optional(
                      t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                    ),
                    enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                    files: t.Optional(
                      t.Array(
                        t.Object({
                          id: t.Optional(
                            t.String({ description: 'Unique identifier of the file.' }),
                          ),
                          is_default: t.Optional(
                            t.Boolean({
                              description:
                                'Indicates whether or not this file is the default virtual background file.',
                            }),
                          ),
                          name: t.Optional(t.String({ description: 'File name.' })),
                          size: t.Optional(t.String({ description: 'File size.' })),
                          type: t.Optional(t.String({ description: 'File type.' })),
                        }),
                      ),
                    ),
                  },
                  { description: 'Settings to manage virtual background.' },
                ),
              ),
              waiting_room: t.Optional(
                t.Boolean({
                  description:
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                  default: false,
                }),
              ),
              who_can_share_screen: t.Optional(
                t.UnionEnum(['host', 'all'], {
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  default: undefined,
                }),
              ),
              who_can_share_screen_when_someone_is_sharing: t.Optional(
                t.UnionEnum(['host', 'all'], {
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  default: undefined,
                }),
              ),
              workplace_by_facebook: t.Optional(
                t.Boolean({
                  description: 'Allow livestreaming by host through Workplace by Facebook.',
                }),
              ),
            },
            { title: 'User settings: Meeting settings', description: '' },
          ),
        ),
        profile: t.Optional(
          t.Object(
            {
              recording_storage_location: t.Optional(
                t.Object({
                  allowed_values: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    }),
                  ),
                  value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
                }),
              ),
            },
            { title: 'Profile' },
          ),
        ),
        recording: t.Optional(
          t.Object(
            {
              ask_host_to_confirm_disclaimer: t.Optional(
                t.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
              ),
              ask_participants_to_consent_disclaimer: t.Optional(
                t.Boolean({
                  description:
                    'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                }),
              ),
              auto_delete_cmr: t.Optional(
                t.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
              ),
              auto_delete_cmr_days: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 60,
                  description: 'A specified number of days of auto delete cloud recordings.',
                }),
              ),
              auto_recording: t.Optional(
                t.UnionEnum(['local', 'cloud', 'none'], {
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                  default: 'local',
                }),
              ),
              cloud_recording: t.Optional(
                t.Boolean({ description: 'Cloud recording.', default: false }),
              ),
              host_pause_stop_recording: t.Optional(
                t.Boolean({
                  description: 'Host can pause/stop the auto recording in the cloud.',
                  default: false,
                }),
              ),
              ip_address_access_control: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                      }),
                    ),
                    ip_addresses_or_ranges: t.Optional(
                      t.String({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  },
                  {
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  },
                ),
              ),
              local_recording: t.Optional(t.Boolean({ description: 'Local recording.' })),
              record_audio_file: t.Optional(
                t.Boolean({ description: 'Record an audio only file.', default: false }),
              ),
              record_gallery_view: t.Optional(
                t.Boolean({ description: 'Record the gallery view.', default: false }),
              ),
              record_speaker_view: t.Optional(
                t.Boolean({ description: 'Record the active speaker view.', default: false }),
              ),
              recording_audio_transcript: t.Optional(
                t.Boolean({ description: 'Audio transcript.' }),
              ),
              recording_disclaimer: t.Optional(
                t.Boolean({
                  description: 'Show a disclaimer to participants before a recording starts\n',
                }),
              ),
              recording_password_requirement: t.Optional(
                t.Object(
                  {
                    have_letter: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                      }),
                    ),
                    have_number: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                      }),
                    ),
                    have_special_character: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                      }),
                    ),
                    length: t.Optional(
                      t.Integer({
                        maximum: 10,
                        description: 'Minimum required length for the passcode.',
                      }),
                    ),
                    only_allow_numeric: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not passcode must contain only numeric characters.',
                      }),
                    ),
                  },
                  {
                    description:
                      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                  },
                ),
              ),
              save_chat_text: t.Optional(
                t.Boolean({ description: 'Save chat text from the meeting.', default: false }),
              ),
              show_timestamp: t.Optional(
                t.Boolean({ description: 'Show timestamp on video.', default: false }),
              ),
            },
            { title: 'User settings: Recording settings', description: '' },
          ),
        ),
        schedule_meeting: t.Optional(
          t.Object(
            {
              audio_type: t.Optional(
                t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
                  description:
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                  default: 'voip',
                }),
              ),
              default_password_for_scheduled_meetings: t.Optional(
                t.String({ description: 'Passcode for already scheduled meetings\n' }),
              ),
              embed_password_in_join_link: t.Optional(
                t.Boolean({
                  description:
                    'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                }),
              ),
              force_pmi_jbh_password: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for personal meetings if attendees can join before host.',
                }),
              ),
              host_video: t.Optional(
                t.Boolean({ description: 'Start meetings with host video on.' }),
              ),
              join_before_host: t.Optional(
                t.Boolean({ description: 'Join the meeting before host arrives.' }),
              ),
              meeting_password_requirement: t.Optional(
                t.Object(
                  {
                    consecutive_characters_length: t.Optional(
                      t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                    ),
                    have_letter: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                      }),
                    ),
                    have_number: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                      }),
                    ),
                    have_special_character: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                      }),
                    ),
                    have_upper_and_lower_characters: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                      }),
                    ),
                    length: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'The minimum length that the meeting/webinar passcode needs to have.',
                      }),
                    ),
                    only_allow_numeric: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                      }),
                    ),
                    weak_enhance_detection: t.Optional(
                      t.Boolean({
                        description:
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  },
                ),
              ),
              participants_video: t.Optional(
                t.Boolean({ description: 'Start meetings with participants video on.' }),
              ),
              personal_meeting: t.Optional(
                t.Boolean({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                }),
              ),
              pmi_password: t.Optional(t.String({ description: 'PMI passcode\n' })),
              pstn_password_protected: t.Optional(
                t.Boolean({
                  description: 'Generate and require passcode for participants joining by phone.',
                }),
              ),
              require_password_for_instant_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              require_password_for_pmi_meetings: t.Optional(
                t.UnionEnum(['jbh_only', 'all', 'none'], {
                  description:
                    'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                  default: undefined,
                }),
              ),
              require_password_for_scheduled_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode for meetings which have already been scheduled\n',
                }),
              ),
              require_password_for_scheduling_new_meetings: t.Optional(
                t.Boolean({
                  description:
                    'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              use_pmi_for_instant_meetings: t.Optional(
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                }),
              ),
              use_pmi_for_scheduled_meetings: t.Optional(
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                }),
              ),
            },
            { title: 'User settings: Meeting settings', description: '' },
          ),
        ),
        telephony: t.Optional(
          t.Object(
            {
              audio_conference_info: t.Optional(
                t.String({
                  maxLength: 2048,
                  description: 'Third party audio conference info.',
                  default: '',
                }),
              ),
              show_international_numbers_link: t.Optional(
                t.Boolean({
                  description: 'Show the international numbers link on the invitation email.',
                }),
              ),
              telephony_regions: t.Optional(
                t.Object(
                  {
                    selection_values: t.Optional(
                      t.Array(t.String(), {
                        description:
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Indicates where most of the participants call into or call from duriing a meeting.',
                  },
                ),
              ),
              third_party_audio: t.Optional(
                t.Boolean({ description: 'Third party audio conference.' }),
              ),
            },
            { title: 'Telephony update settings: Meeting settings' },
          ),
        ),
        tsp: t.Optional(
          t.Object(
            {
              call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
              call_out_countries: t.Optional(
                t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
              ),
              show_international_numbers_link: t.Optional(
                t.Boolean({
                  description: 'Show international numbers link on the invitation email',
                }),
              ),
            },
            { title: 'User settings: TSP settings', description: 'Account Settings: TSP.' },
          ),
        ),
      },
      { title: 'User settings' },
    ),
    t.Union(
      [
        t.Object({
          authentication_option: t.Optional(
            t.Object(
              {
                action: t.Optional(
                  t.UnionEnum(['update', 'show', 'hide'], {
                    description: 'Authentication action',
                    default: undefined,
                  }),
                ),
                default_option: t.Optional(
                  t.Boolean({ description: 'Authentication default option' }),
                ),
                domains: t.Optional(t.String({ description: 'Authentication domains' })),
                id: t.Optional(t.String({ description: 'Authentication id' })),
                name: t.Optional(t.String({ description: 'Authentication name' })),
                type: t.Optional(
                  t.UnionEnum(
                    [
                      'enforce_login',
                      'enforce_login_with_same_account',
                      'enforce_login_with_domains',
                    ],
                    {
                      description:
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                      default: undefined,
                    },
                  ),
                ),
              },
              { description: 'Meeting Authentication Options' },
            ),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: 'Only authenticated users can join meetings' }),
          ),
        }),
        t.Object({
          authentication_option: t.Optional(
            t.Object(
              {
                action: t.Optional(
                  t.UnionEnum(['update', 'show', 'hide'], {
                    description: 'Authentication action',
                    default: undefined,
                  }),
                ),
                default_option: t.Optional(
                  t.Boolean({ description: 'Authentication default option' }),
                ),
                domians: t.Optional(t.String({ description: 'Authentication domians' })),
                id: t.Optional(t.String({ description: 'Authentication id' })),
                name: t.Optional(t.String({ description: 'Authentication name' })),
                type: t.Optional(
                  t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                    description: 'Authentication type',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Authentication Options' },
            ),
          ),
          recording_authentication: t.Optional(
            t.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
          ),
        }),
      ],
      { title: 'GroupSettingsAuthenticationUpdate' },
    ),
    t.Object(
      {
        meeting_security: t.Optional(
          t.Object({
            auto_security: t.Optional(
              t.Boolean({
                description:
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
              }),
            ),
            embed_password_in_join_link: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
              }),
            ),
            encryption_type: t.Optional(
              t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                default: undefined,
              }),
            ),
            end_to_end_encrypted_meetings: t.Optional(
              t.Boolean({
                description:
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
              }),
            ),
            meeting_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
              }),
            ),
            meeting_password_requirement: t.Optional(
              t.Object(
                {
                  consecutive_characters_length: t.Optional(
                    t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                  ),
                  have_letter: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    }),
                  ),
                  have_number: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    }),
                  ),
                  have_special_character: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    }),
                  ),
                  have_upper_and_lower_characters: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    }),
                  ),
                  length: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    }),
                  ),
                  only_allow_numeric: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    }),
                  ),
                  weak_enhance_detection: t.Optional(
                    t.Boolean({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    }),
                  ),
                },
                {
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                },
              ),
            ),
            phone_password: t.Optional(
              t.Boolean({
                description:
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
              }),
            ),
            pmi_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
              }),
            ),
            require_password_for_scheduled_meeting: t.Optional(
              t.Boolean({
                description: 'Require a passcode for meetings which have already been scheduled.\n',
              }),
            ),
            require_password_for_scheduled_webinar: t.Optional(
              t.Boolean({
                description: 'Require a passcode for webinars which have already been scheduled.\n',
              }),
            ),
            waiting_room: t.Optional(
              t.Boolean({
                description:
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
              }),
            ),
            waiting_room_settings: t.Optional(
              t.Object(
                {
                  participants_to_place_in_waiting_room: t.Optional(
                    t.UnionEnum([0, 1, 2], {
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                      default: undefined,
                    }),
                  ),
                  users_who_can_admit_participants_from_waiting_room: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    }),
                  ),
                  whitelisted_domains_for_waiting_room: t.Optional(
                    t.String({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    }),
                  ),
                },
                { description: 'Specify the settings to be applied if waiting room is enabled.' },
              ),
            ),
            webinar_password: t.Optional(
              t.Boolean({
                description:
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
              }),
            ),
          }),
        ),
      },
      { title: 'Meeting/Webinar Security Settings' },
    ),
  ]),
  uploadVBuserParams: t.Object({ userId: t.String() }),
  uploadVBuserBody: t.Form({
    file: t.Optional(t.String({ description: "Provide the file's path here." })),
  }),
  uploadVBuserResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
    is_default: t.Optional(
      t.Boolean({
        description: 'Indicate whether or not this file is the default virtual background file.',
      }),
    ),
    name: t.Optional(t.String({ description: 'File name.' })),
    size: t.Optional(t.String({ description: 'File size.' })),
    type: t.Optional(t.String({ description: 'File type.' })),
  }),
  delUserVBParams: t.Object({ userId: t.String() }),
  delUserVBQuery: t.Object({ file_ids: t.Optional(t.String()) }),
  userStatusParams: t.Object({ userId: t.String() }),
  userStatusBody: t.Object(
    {
      action: t.UnionEnum(['activate', 'deactivate'], {
        description:
          'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
        default: undefined,
      }),
    },
    { description: 'The action.' },
  ),
  userTokenParams: t.Object({ userId: t.String() }),
  userTokenQuery: t.Object({
    type: t.Optional(t.UnionEnum(['token', 'zak'], { default: undefined })),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userTokenResponse200: t.Object({ token: t.Optional(t.String({ description: 'User token.' })) }),
  userSSOTokenDeleteParams: t.Object({ userId: t.String() }),
  userTSPsParams: t.Object({ userId: t.String() }),
  userTSPsResponse200: t.Object({
    tsp_accounts: t.Optional(
      t.Array(
        t.Object(
          {
            conference_code: t.String({
              minLength: 1,
              maxLength: 16,
              description: 'Conference code: numeric value, length is less than 16.',
            }),
            dial_in_numbers: t.Optional(
              t.Array(
                t.Object({
                  code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
                  country_label: t.Optional(
                    t.String({
                      maxLength: 10,
                      description: 'Country Label, if passed, will display in place of code.',
                    }),
                  ),
                  number: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 16,
                      description: 'Dial-in number: length is less than 16.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum(['toll', 'tollfree', 'media_link'], {
                      description:
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                      default: undefined,
                    }),
                  ),
                }),
                { description: 'List of dial in numbers.' },
              ),
            ),
            id: t.Optional(
              t.UnionEnum([1, 2], {
                description: 'The ID of the TSP account.',
                default: undefined,
              }),
            ),
            leader_pin: t.String({
              minLength: 1,
              maxLength: 16,
              description: 'Leader PIN: numeric value, length is less than 16.',
            }),
            tsp_bridge: t.Optional(
              t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
                description: 'Telephony bridge\n',
                default: undefined,
              }),
            ),
          },
          { title: 'TSP Accounts List', description: 'List of TSP accounts.' },
        ),
      ),
    ),
  }),
  userTSPCreateParams: t.Object({ userId: t.String() }),
  userTSPCreateBody: t.Object(
    {
      conference_code: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Conference code: numeric value, length is less than 16.',
      }),
      dial_in_numbers: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
            country_label: t.Optional(
              t.String({
                maxLength: 10,
                description: 'Country Label, if passed, will display in place of code.',
              }),
            ),
            number: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 16,
                description: 'Dial-in number: length is less than 16.',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['toll', 'tollfree', 'media_link'], {
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                default: undefined,
              }),
            ),
          }),
          { description: 'List of dial in numbers.' },
        ),
      ),
      leader_pin: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Leader PIN: numeric value, length is less than 16.',
      }),
      tsp_bridge: t.Optional(
        t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
          description: 'Telephony bridge',
          default: undefined,
        }),
      ),
    },
    { title: 'TSP Accounts List', description: 'List of TSP accounts.' },
  ),
  userTSPCreateResponse201: t.Object(
    {
      conference_code: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Conference code: numeric value, length is less than 16.',
      }),
      dial_in_numbers: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
            country_label: t.Optional(
              t.String({
                maxLength: 10,
                description: 'Country Label, if passed, will display in place of code.',
              }),
            ),
            number: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 16,
                description: 'Dial-in number: length is less than 16.',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['toll', 'tollfree', 'media_link'], {
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                default: undefined,
              }),
            ),
          }),
          { description: 'List of dial in numbers.' },
        ),
      ),
      leader_pin: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Leader PIN: numeric value, length is less than 16.',
      }),
      tsp_bridge: t.Optional(
        t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
          description: 'Telephony bridge',
          default: undefined,
        }),
      ),
    },
    { title: 'TSP Accounts List', description: 'List of TSP accounts.' },
  ),
  tspUrlUpdateParams: t.Object({ userId: t.String() }),
  tspUrlUpdateBody: t.Object(
    {
      audio_url: t.Optional(
        t.String({
          maxLength: 512,
          description:
            'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
        }),
      ),
    },
    { title: 'TSP Global Dial-In URL Setting' },
  ),
  userTSPParams: t.Object({
    userId: t.String(),
    tspId: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  userTSPResponse200: t.Object(
    {
      conference_code: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Conference code: numeric value, length is less than 16.',
      }),
      dial_in_numbers: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
            country_label: t.Optional(
              t.String({
                maxLength: 10,
                description: 'Country Label, if passed, will display in place of code.',
              }),
            ),
            number: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 16,
                description: 'Dial-in number: length is less than 16.',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['toll', 'tollfree', 'media_link'], {
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                default: undefined,
              }),
            ),
          }),
          { description: 'List of dial in numbers.' },
        ),
      ),
      id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The ID of the TSP account.' }),
      ),
      leader_pin: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Leader PIN: numeric value, length is less than 16.',
      }),
      tsp_bridge: t.Optional(
        t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
          description: 'Telephony bridge',
          default: undefined,
        }),
      ),
    },
    { title: 'TSP Account', description: 'TSP account of the user.' },
  ),
  userTSPDeleteParams: t.Object({
    userId: t.String(),
    tspId: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  userTSPUpdateParams: t.Object({
    userId: t.String(),
    tspId: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  userTSPUpdateBody: t.Object(
    {
      conference_code: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Conference code: numeric value, length is less than 16.',
      }),
      dial_in_numbers: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
            country_label: t.Optional(
              t.String({
                maxLength: 10,
                description: 'Country Label, if passed, will display in place of code.',
              }),
            ),
            number: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 16,
                description: 'Dial-in number: length is less than 16.',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['toll', 'tollfree', 'media_link'], {
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                default: undefined,
              }),
            ),
          }),
          { description: 'List of dial in numbers.' },
        ),
      ),
      leader_pin: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'Leader PIN: numeric value, length is less than 16.',
      }),
      tsp_bridge: t.Optional(
        t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
          description: 'Telephony bridge',
          default: undefined,
        }),
      ),
    },
    { title: 'TSP Account', description: 'TSP account.' },
  ),
  listWebinarTemplatesParams: t.Object({ userId: t.String() }),
  listWebinarTemplatesResponse200: t.Object({
    templates: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              description:
                'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the template.' })),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of records returned.' }),
    ),
  }),
  webinarsParams: t.Object({ userId: t.String() }),
  webinarsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  webinarsResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        webinars: t.Optional(
          t.Array(
            t.Object({
              agenda: t.Optional(
                t.String({
                  description:
                    'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                }),
              ),
              created_at: t.Optional(t.Date({ description: 'Time of webinar creation.' })),
              duration: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
              ),
              host_id: t.Optional(t.String({ description: 'ID of the host of the webinar.' })),
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                }),
              ),
              join_url: t.Optional(
                t.String({
                  description: 'Join URL of the webinar (using which others can join the webinar).',
                }),
              ),
              start_time: t.Optional(
                t.Date({ description: 'Scheduled start time of the Webinar.' }),
              ),
              timezone: t.Optional(
                t.String({
                  description:
                    '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                }),
              ),
              topic: t.Optional(t.String({ description: 'Meeting topic.' })),
              type: t.Optional(
                t.String({
                  description:
                    'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                }),
              ),
              uuid: t.Optional(
                t.String({
                  description:
                    'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                }),
              ),
            }),
            { description: 'List of webinar objects.' },
          ),
        ),
      }),
    ],
    { title: 'User List', description: 'List of webinars.' },
  ),
  webinarCreateParams: t.Object({ userId: t.String() }),
  webinarCreateBody: t.Object(
    {
      agenda: t.Optional(t.String({ description: 'Webinar description.' })),
      duration: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Webinar duration (minutes). Used for scheduled webinars only.',
        }),
      ),
      password: t.Optional(
        t.String({
          description:
            'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
        }),
      ),
      recurrence: t.Optional(
        t.Object(
          {
            end_date_time: t.Optional(
              t.Date({
                description:
                  'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
              }),
            ),
            end_times: t.Optional(
              t.Integer({
                maximum: 365,
                description:
                  'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                default: 1,
              }),
            ),
            monthly_day: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              }),
            ),
            monthly_week: t.Optional(
              t.UnionEnum([-1, 1, 2, 3, 4], {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                default: undefined,
              }),
            ),
            monthly_week_day: t.Optional(
              t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                default: undefined,
              }),
            ),
            repeat_interval: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
              }),
            ),
            type: t.UnionEnum([1, 2, 3], {
              description:
                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              default: undefined,
            }),
            weekly_days: t.Optional(
              t.String({
                description:
                  'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
              }),
            ),
          },
          {
            title: 'Recurrence Webinar',
            description:
              'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
          },
        ),
      ),
      settings: t.Optional(
        t.Object(
          {
            allow_multiple_devices: t.Optional(
              t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            attendees_and_panelists_reminder_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send reminder email to attendees and panelists.' },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the meeting.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
              }),
            ),
            authentication_option: t.Optional(
              t.String({
                description:
                  'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
              }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date.' }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            email_language: t.Optional(
              t.String({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              }),
            ),
            enforce_login: t.Optional(
              t.Boolean({
                description:
                  'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
              }),
            ),
            enforce_login_domains: t.Optional(
              t.String({
                description:
                  'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
              }),
            ),
            follow_up_absentees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to absentees.' },
              ),
            ),
            follow_up_attendees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to attendees.' },
              ),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            hd_video: t.Optional(
              t.Boolean({ description: 'Default to HD video.', default: false }),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when host joins webinar.' }),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({
                description:
                  'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
              }),
            ),
            on_demand: t.Optional(
              t.Boolean({ description: 'Make the webinar on-demand', default: false }),
            ),
            panelists_invitation_email_notification: t.Optional(
              t.Boolean({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              }),
            ),
            panelists_video: t.Optional(
              t.Boolean({ description: 'Start video when panelists join webinar.' }),
            ),
            post_webinar_survey: t.Optional(
              t.Boolean({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              }),
            ),
            practice_session: t.Optional(
              t.Boolean({ description: 'Enable practice session.', default: false }),
            ),
            question_and_answer: t.Optional(
              t.Object(
                {
                  allow_anonymous_questions: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: t.Optional(
                    t.UnionEnum(['only', 'all'], {
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      default: undefined,
                    }),
                  ),
                  attendees_can_comment: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    }),
                  ),
                },
                {
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                },
              ),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registrants_restrict_number: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 20000,
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                default: 0,
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({ description: 'Show social share buttons on the registration page.' }),
            ),
            survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
          },
          { description: 'Create Webinar settings.' },
        ),
      ),
      start_time: t.Optional(
        t.Date({
          description:
            'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        }),
      ),
      timezone: t.Optional(
        t.String({
          description:
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        }),
      ),
      topic: t.Optional(t.String({ description: 'Webinar topic.' })),
      tracking_fields: t.Optional(
        t.Array(
          t.Object({
            field: t.String({ description: 'Tracking fields type' }),
            value: t.Optional(t.String({ description: 'Tracking fields value' })),
          }),
          { description: 'Tracking fields' },
        ),
      ),
      type: t.Optional(
        t.UnionEnum([5, 6, 9], {
          description:
            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
          default: 5,
        }),
      ),
    },
    { description: 'Base webinar object for sessions.' },
  ),
  webinarCreateResponse201: t.Intersect([
    t.Object({
      host_email: t.Optional(
        t.String({ format: 'email', description: 'Email address of the meeting host.' }),
      ),
      host_id: t.Optional(t.String({ description: 'ID of the user set as host of the webinar.' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
        }),
      ),
      registrants_confirmation_email: t.Optional(
        t.Boolean({
          description:
            'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
        }),
      ),
      template_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
        }),
      ),
      uuid: t.Optional(
        t.String({
          description:
            'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
        }),
      ),
    }),
    t.Object(
      {
        agenda: t.Optional(t.String({ description: 'Webinar agenda.' })),
        created_at: t.Optional(t.Date({ description: 'Create time.' })),
        duration: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Webinar duration.' }),
        ),
        join_url: t.Optional(
          t.String({
            description:
              'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
          }),
        ),
        occurrences: t.Optional(
          t.Array(
            t.Object(
              {
                duration: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
                ),
                occurrence_id: t.Optional(
                  t.String({
                    description:
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                  }),
                ),
                start_time: t.Optional(t.Date({ description: 'Start time.' })),
                status: t.Optional(t.String({ description: 'Occurrence status.' })),
              },
              {
                description:
                  'Occurence object. This object is only returned for Recurring Webinars.',
              },
            ),
            { description: 'Array of occurrence objects.' },
          ),
        ),
        password: t.Optional(
          t.String({
            maxLength: 10,
            description:
              'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
          }),
        ),
        recurrence: t.Optional(
          t.Object(
            {
              end_date_time: t.Optional(
                t.Date({
                  description:
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                }),
              ),
              end_times: t.Optional(
                t.Integer({
                  maximum: 365,
                  description:
                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                  default: 1,
                }),
              ),
              monthly_day: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                }),
              ),
              monthly_week: t.Optional(
                t.UnionEnum([-1, 1, 2, 3, 4], {
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  default: undefined,
                }),
              ),
              monthly_week_day: t.Optional(
                t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  default: undefined,
                }),
              ),
              repeat_interval: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                }),
              ),
              type: t.UnionEnum([1, 2, 3], {
                description:
                  'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                default: undefined,
              }),
              weekly_days: t.Optional(
                t.String({
                  description:
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                }),
              ),
            },
            {
              title: 'Recurrence Webinar',
              description:
                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            },
          ),
        ),
        settings: t.Optional(
          t.Object(
            {
              allow_multiple_devices: t.Optional(
                t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
              ),
              alternative_hosts: t.Optional(
                t.String({
                  description:
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                }),
              ),
              approval_type: t.Optional(
                t.UnionEnum([0, 1, 2], {
                  description:
                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  default: 2,
                }),
              ),
              attendees_and_panelists_reminder_email_notification: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                      }),
                    ),
                    type: t.Optional(
                      t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        default: undefined,
                      }),
                    ),
                  },
                  { description: 'Send reminder email to attendees and panelists.' },
                ),
              ),
              audio: t.Optional(
                t.UnionEnum(['both', 'telephony', 'voip'], {
                  description:
                    'Determine how participants can join the audio portion of the webinar.',
                  default: 'both',
                }),
              ),
              authentication_domains: t.Optional(
                t.String({
                  description:
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                }),
              ),
              authentication_name: t.Optional(
                t.String({
                  description:
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                }),
              ),
              authentication_option: t.Optional(
                t.String({ description: 'Webinar authentication option id.' }),
              ),
              auto_recording: t.Optional(
                t.UnionEnum(['local', 'cloud', 'none'], {
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  default: 'none',
                }),
              ),
              close_registration: t.Optional(
                t.Boolean({ description: 'Close registration after event date.' }),
              ),
              contact_email: t.Optional(
                t.String({ description: 'Contact email for registration' }),
              ),
              contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
              email_language: t.Optional(
                t.String({
                  description:
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                }),
              ),
              enforce_login: t.Optional(
                t.Boolean({
                  description:
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                }),
              ),
              enforce_login_domains: t.Optional(
                t.String({
                  description:
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                }),
              ),
              follow_up_absentees_email_notification: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                      }),
                    ),
                    type: t.Optional(
                      t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        default: undefined,
                      }),
                    ),
                  },
                  { description: 'Send follow-up email to absentees.' },
                ),
              ),
              follow_up_attendees_email_notification: t.Optional(
                t.Object(
                  {
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                      }),
                    ),
                    type: t.Optional(
                      t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        default: undefined,
                      }),
                    ),
                  },
                  { description: 'Send follow-up email to attendees.' },
                ),
              ),
              global_dial_in_countries: t.Optional(
                t.Array(t.String(), { description: 'List of global dial-in countries' }),
              ),
              hd_video: t.Optional(
                t.Boolean({ description: 'Default to HD video.', default: false }),
              ),
              host_video: t.Optional(
                t.Boolean({ description: 'Start video when host joins webinar.' }),
              ),
              meeting_authentication: t.Optional(
                t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
              ),
              notify_registrants: t.Optional(
                t.Boolean({
                  description:
                    'Send notification email to registrants when the host updates a webinar.',
                }),
              ),
              on_demand: t.Optional(
                t.Boolean({ description: 'Make the webinar on-demand', default: false }),
              ),
              panelists_invitation_email_notification: t.Optional(
                t.Boolean({
                  description:
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                }),
              ),
              panelists_video: t.Optional(
                t.Boolean({ description: 'Start video when panelists join webinar.' }),
              ),
              post_webinar_survey: t.Optional(
                t.Boolean({
                  description:
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                }),
              ),
              practice_session: t.Optional(
                t.Boolean({ description: 'Enable practice session.', default: false }),
              ),
              question_and_answer: t.Optional(
                t.Object(
                  {
                    allow_anonymous_questions: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                      }),
                    ),
                    answer_questions: t.Optional(
                      t.UnionEnum(['only', 'all'], {
                        description:
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        default: undefined,
                      }),
                    ),
                    attendees_can_comment: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                      }),
                    ),
                    attendees_can_upvote: t.Optional(
                      t.Boolean({
                        description:
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                      }),
                    ),
                    enable: t.Optional(
                      t.Boolean({
                        description:
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                      }),
                    ),
                  },
                  {
                    description:
                      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                  },
                ),
              ),
              registrants_confirmation_email: t.Optional(
                t.Boolean({ description: 'Send confirmation email to registrants' }),
              ),
              registrants_email_notification: t.Optional(
                t.Boolean({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                }),
              ),
              registrants_restrict_number: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 20000,
                  description:
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                  default: 0,
                }),
              ),
              registration_type: t.Optional(
                t.UnionEnum([1, 2, 3], {
                  description:
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                  default: 1,
                }),
              ),
              show_share_button: t.Optional(
                t.Boolean({ description: 'Show social share buttons on the registration page.' }),
              ),
              survey_url: t.Optional(
                t.String({ description: 'Survey url for post webinar survey' }),
              ),
            },
            { description: 'Webinar settings.' },
          ),
        ),
        start_time: t.Optional(t.Date({ description: 'Webinar start time in GMT/UTC.' })),
        start_url: t.Optional(
          t.String({
            description:
              '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
          }),
        ),
        timezone: t.Optional(t.String({ description: 'Time zone to format start_time.' })),
        topic: t.Optional(t.String({ maxLength: 200, description: 'Webinar topic.' })),
        tracking_fields: t.Optional(
          t.Array(
            t.Object({
              field: t.Optional(t.String({ description: 'Tracking fields type' })),
              value: t.Optional(t.String({ description: 'Tracking fields value' })),
            }),
            { description: 'Tracking fields' },
          ),
        ),
        type: t.Optional(
          t.UnionEnum([5, 6, 9], {
            description:
              'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            default: 5,
          }),
        ),
      },
      { description: 'Webinar object.' },
    ),
  ]),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
