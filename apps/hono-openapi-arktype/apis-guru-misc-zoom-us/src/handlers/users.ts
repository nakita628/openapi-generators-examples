import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'A Zoom account can have one or more users. Use this API to list users on your account.<br><br>\n**Scopes:** `user:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'users',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    total_records: 1,
                    users: [
                      {
                        created_at: '2018-11-15T01:10:08Z',
                        dept: '',
                        email: 'mel@jfggdhfhdfj.djfhdsfh',
                        first_name: 'Melina',
                        id: 'z8yAAAAA8bbbQ',
                        im_group_ids: ['Abdsjkfhdhfj'],
                        last_client_version: '4.4.55383.0716(android)',
                        last_login_time: '2019-09-13T21:08:52Z',
                        last_name: 'Ghimire',
                        pic_url: 'https://lh4.googleusercontent.com/-someurl/photo.jpg',
                        pmi: 581111112,
                        status: 'active',
                        timezone: 'America/Los_Angeles',
                        type: 2,
                        verified: 1,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'next_page_token?': type('string').describe(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  ),
                  'page_count?': type('number.integer').describe(
                    'The number of pages returned for the request made.',
                  ),
                  'page_number?': type('number.integer').describe(
                    'The page number of the current results.',
                  ),
                  'page_size?': type('number.integer <= 300').describe(
                    'The number of records returned within a single API call.',
                  ),
                  'total_records?': type('number.integer').describe(
                    'The total number of all the records available across pages.',
                  ),
                  'users?': type(
                    type({
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe("The time when user's account was created."),
                      'custom_attributes?': type(
                        type({
                          'key?': type('string').describe(
                            'Unique identifier of the custom attribute.',
                          ),
                          'name?': type('string').describe('Name of the custom attribute.'),
                          'value?': type('string').describe('Value of the custom attribute.'),
                        }),
                      )
                        .array()
                        .describe(
                          'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
                        ),
                      'dept?': type('string').describe('Department, if provided by the user.'),
                      email: type('string').describe("User's email address."),
                      'first_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's first name."),
                      'group_ids?': type('string[]').describe(
                        'IDs of groups where the user is a member.',
                      ),
                      'host_key?': type('string').describe(
                        'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
                      ),
                      'id?': type('string').describe('User ID.'),
                      'im_group_ids?': type('string[]').describe(
                        'IDs of IM directory groups where the user is a member.',
                      ),
                      'last_client_version?': type('string').describe(
                        'The last client version that user used to login.',
                      ),
                      'last_login_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
                      ),
                      'last_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's last name."),
                      'plan_united_type?': type('string').describe(
                        'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                      ),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Personal meeting ID of the user.'),
                      'role_id?': type('string').describe(
                        'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                      ),
                      'status?': type('string').describe("User's status"),
                      'timezone?': type('string').describe('The time zone of the user.'),
                      type: type('number.integer').describe(
                        "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
                      ),
                      'verified?': type('number.integer').describe(
                        "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
                      ),
                    }),
                  )
                    .array()
                    .describe('List of user objects.'),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'next_page_token?': type('string').describe(
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  ),
                  'page_count?': type('number.integer').describe(
                    'The number of pages returned for the request made.',
                  ),
                  'page_number?': type('number.integer').describe(
                    'The page number of the current results.',
                  ),
                  'page_size?': type('number.integer <= 300').describe(
                    'The number of records returned within a single API call.',
                  ),
                  'total_records?': type('number.integer').describe(
                    'The total number of all the records available across pages.',
                  ),
                  'users?': type(
                    type({
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe("The time when user's account was created."),
                      'custom_attributes?': type(
                        type({
                          'key?': type('string').describe(
                            'Unique identifier of the custom attribute.',
                          ),
                          'name?': type('string').describe('Name of the custom attribute.'),
                          'value?': type('string').describe('Value of the custom attribute.'),
                        }),
                      )
                        .array()
                        .describe(
                          'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
                        ),
                      'dept?': type('string').describe('Department, if provided by the user.'),
                      email: type('string').describe("User's email address."),
                      'first_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's first name."),
                      'group_ids?': type('string[]').describe(
                        'IDs of groups where the user is a member.',
                      ),
                      'host_key?': type('string').describe(
                        'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
                      ),
                      'id?': type('string').describe('User ID.'),
                      'im_group_ids?': type('string[]').describe(
                        'IDs of IM directory groups where the user is a member.',
                      ),
                      'last_client_version?': type('string').describe(
                        'The last client version that user used to login.',
                      ),
                      'last_login_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
                      ),
                      'last_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's last name."),
                      'plan_united_type?': type('string').describe(
                        'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                      ),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Personal meeting ID of the user.'),
                      'role_id?': type('string').describe(
                        'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                      ),
                      'status?': type('string').describe("User's status"),
                      'timezone?': type('string').describe('The time zone of the user.'),
                      type: type('number.integer').describe(
                        "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
                      ),
                      'verified?': type('number.integer').describe(
                        "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
                      ),
                    }),
                  )
                    .array()
                    .describe('List of user objects.'),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser list returned.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'status?': "'active' | 'inactive' | 'pending'",
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'role_id?': 'string',
        'page_number?': 'string',
        'include_fields?': 'string',
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description:
        'A Zoom account can have one or more users. Use this API to add a new user to your account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email: 'string',
                    first_name: 'string',
                    id: 'string',
                    last_name: 'string',
                    type: 'integer',
                  },
                },
              },
              schema: resolver(
                type({
                  'email?': type('string').describe('User email address.'),
                  'first_name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe("User's first name."),
                  'id?': type('string').describe('User ID.'),
                  'last_name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe("User's last name."),
                  'type?': type('1 | 2 | 3 | 99').describe(
                    'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'email?': type('string').describe('User email address.'),
                  'first_name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe("User's first name."),
                  'id?': type('string').describe('User ID.'),
                  'last_name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe("User's last name."),
                  'type?': type('1 | 2 | 3 | 99').describe(
                    'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
                  ),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nUser created.',
          headers: {
            'Content-Location': {
              description: 'Location of created User',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            "**HTTP Status Code:** `400` **Bad Request** <br><br> **Error Code:** `300`<br>\nInvalid parameter: password<br><br>\n**Error Code:** `200`<br>No privilege. <br>No permission, please contact Zoom customer support.<br><br>**Error Code:** `1000`<br>The user cannot be changed because they are a Call-queue manager or Auto-receptionist operator.<br><br>\n**Error Code:**`300`<br> Your request could not be completed because the name contains an invalid word: {name}<br>The value provided for plan_united_type parameter is invalid. Try again with a valid value.<br><br>\n**Error Code:** `1009`<br>The user $email already holds an active account.<br><br>**Error Code:** `1107`<br>Email domain is blocked<br>**Error Code:** `2034` <br>Your request to add a new {0} user could not be approved at this time because your account has reached the permitted maximum number of {1} users. Please purchase additional licenses or contact the Zoom support team to provision additional users in your account.<br><br>**Error Code:** `2033`<br>\nYour request to add a basic user was not approved because you have already reached the maximum basic user limit allowed in your account. For additional help regarding this issue, contact the Zoom Customer Support team.<br>\n**Error Code:** `3412`<br>Your request to add a basic user could not be approved at this time because your account has reached the permitted maximum number of $maxAllowedNumber basic users. Please remove existing basic user(s) from your Users list or the Pending Users list before attempting to add another user.\n<br>Your request to add a new $userType user could not be approved at this time because your account has reached the permitted maximum number of $maxAllowedNumber paying users. Please purchase additional licenses or contact the Zoom support team to provision additional users in your account.<br><br>\n**Error Code:** `1108`<br>Permission requirements to change the user type of this user were not met.<br><br>\n**Error Code:** `1116`<br>Email address $email doesn't match limited domains: $domains<br><br>\n**Error Code:** `2002`<br>SSO has not been enabled for this account. Contact the Zoom support team to enable this option.<br><br>\n**Error Code:** `2032`<br>The ssoCreate option is only available for SSO Partners that have enabled the pre-provision option. Contact the Zoom Support team to learn more.<br><br>\n\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `4130`<br>\nGroup does not exist: $groupId<br>',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409`<br>User with that email already exists<br>\n**Error Code:** `1005`<br>Email $email has already been used.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create users',
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        action: type("'create' | 'autoCreate' | 'custCreate' | 'ssoCreate'").describe(
          'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
        ),
        'user_info?': type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('User email address.'),
          'first_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe("User's first name: cannot contain more than 5 Chinese words."),
          'last_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe("User's last name: cannot contain more than 5 Chinese words."),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe(
              "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            ),
          type: type('1 | 2 | 3 | 99').describe(
            'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
          ),
        }),
      }),
    ),
    validator(
      'form',
      type({
        action: type("'create' | 'autoCreate' | 'custCreate' | 'ssoCreate'").describe(
          'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
        ),
        'user_info?': type({
          email: type('string')
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('User email address.'),
          'first_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe("User's first name: cannot contain more than 5 Chinese words."),
          'last_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe("User's last name: cannot contain more than 5 Chinese words."),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe(
              "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            ),
          type: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 99')
            .describe(
              'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/email',
    describeRoute({
      description:
        'Verify if a user\'s email is registered with Zoom.<br><br>\n\n<b>Note: </b>You can successfully check if a user is a registered Zoom user only if the user **signed up for Zoom via email and is within your account.** If you provide an email address of a user who is not in your account, the value of "existed_email" parameter will be "false" irrespective of whether or not the user is registered with Zoom. The response of this API call will not include users who joined Zoom using options such as "Sign in with SSO", "Sign in with Google" or "Sign in with Facebook" even if they are in the same account as yours.\n\n**Scopes:** `user:read:admin` `user:read`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'userEmail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { existed_email: false } } },
              schema: resolver(
                type({
                  'existed_email?': type('boolean').describe(
                    'Indicates whether or not the email already exists in Zoom.',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'existed_email?': type('boolean').describe(
                    'Indicates whether or not the email already exists in Zoom.',
                  ),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br><br>\n**Error Code:** `300`<br> Email is required.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Check a user email',
      tags: ['Users'],
    }),
    validator('query', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/zak',
    describeRoute({
      description:
        'Get User’s Zoom Access Token (ZAK). You can use a ZAK to enable a non-login user to join a meeting on your app. Non-login users do not need to enter their username and password to join meetings.\n\n**Scope:** `user_zak:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'userZak',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { token: 'sslldd00933aaas' } } },
              schema: resolver(type({ 'token?': type('string').describe("The user's ZAK.") })),
            },
            'application/xml': {
              schema: resolver(type({ 'token?': type('string').describe("The user's ZAK.") })),
            },
          },
          description: 'OK',
        },
        '400': {
          description:
            '**HTTP Status Code:** `404` <br>\n\n**Error Code:** `1001`<br>\nUser not exist.<br>\nUser {userId} does not exist or does not belong to this account.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's ZAK",
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/vanity_name',
    describeRoute({
      description:
        'A personal meeting room is a virtual meeting room that can be permanently assigned to a user.\nUse this API to check if a personal meeting room with the given name exists or not.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'userVanityName',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { existed: true } } },
              schema: resolver(
                type({
                  'existed?': type('boolean').describe(
                    'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'existed?': type('boolean').describe(
                    'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
                  ),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>Vanity name is required.',
        },
      },
      summary: "Check a user's PM room",
      tags: ['Users'],
    }),
    validator('query', type({ vanity_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      description:
        'A Zoom account can have one or more users. Use this API to view information of a specific user on a Zoom account.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>If a user\'s status is pending, only `id` and `created_at` fields will be returned. The value of `created_at` will be the time at which the API call was made until the user activates their account.</p>',
      operationId: 'user',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    account_id: 'EAAAAAbbbbbCCCCHMA',
                    created_at: '2018-11-15T01:10:08Z',
                    custom_attributes: [
                      { key: 'cb3674544gexq', name: 'Country of Citizenship', value: 'Nepal' },
                    ],
                    dept: '',
                    email: 'harryg@dfkjdslfjkdsfjkdsf.fsdfdfd',
                    first_name: 'Harry',
                    group_ids: [],
                    host_key: '0000',
                    id: 'z8dsdsdsdsdCfp8uQ',
                    im_group_ids: ['CcSAAAAAAABBBVoQ'],
                    jid: 'hghghfghdfghdfhgh@xmpp.zoom.us',
                    language: 'en-US',
                    last_client_version: '4.4.55383.0716(android)',
                    last_login_time: '2019-09-13T21:08:52Z',
                    last_name: 'Grande',
                    manager: 'name@example.com',
                    personal_meeting_url: 'https://zoom.us/j/6352635623323434343443',
                    phone_country: 'USA',
                    phone_number: '00000000',
                    pic_url: 'https://lh4.googleusercontent.com/-hsgfhdgsfghdsfghfd-photo.jpg',
                    pmi: 100000000,
                    role_id: 'hdsfwyteg3675hgfs',
                    role_name: 'Owner',
                    status: 'active',
                    timezone: 'America/Los_Angeles',
                    type: 2,
                    use_pmi: false,
                    verified: 1,
                  },
                },
              },
              schema: resolver(
                type(
                  type(type({ 'id?': type('string').describe('User ID.') })).and(
                    type({
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User create time.'),
                      'dept?': type('string').describe('Department.'),
                      email: type('string').describe("User's email address."),
                      'first_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's first name."),
                      'last_client_version?': type('string').describe(
                        'User last login client version.',
                      ),
                      'last_login_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User last login time.'),
                      'last_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's last name."),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Personal meeting ID.'),
                      'role_name?': type('string').describe(
                        "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                      ),
                      'timezone?': type('string').describe('The time zone of the user.'),
                      type: type('1 | 2 | 3 | 99').describe(
                        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                      ),
                      'use_pmi?': type('boolean').describe(
                        'Use Personal Meeting ID for instant meetings.',
                      ),
                    }).describe('The user object represents a specific user on Zoom.'),
                  ),
                ).and(
                  type({
                    'account_id?': type('string').describe("User's account ID."),
                    'cms_user_id?': type('string').describe(
                      'CMS ID of user, only enabled for Kaltura integration.',
                    ),
                    'company?': type('string').describe("User's company."),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time at which this user was created.'),
                    'custom_attributes?': type({
                      'key?': type('string').describe('Identifier for the custom attribute.'),
                      'name?': type('string').describe('Name of the custom attribute.'),
                      'value?': type('string').describe('Value of the custom attribute.'),
                    }).describe('Custom attribute(s) that have been assigned to the user.'),
                    'group_ids?': type('string[]').describe(
                      'IDs of the web groups user belongs to. ',
                    ),
                    'host_key?': type('string').describe("User's host key."),
                    'im_group_ids?': type('string[]').describe(
                      'IM IDs of the groups user belongs to.',
                    ),
                    'jid?': 'string',
                    'job_title?': type('string').describe("User's job title."),
                    'language?': type('string').describe(
                      'Default language for the Zoom Web Portal.',
                    ),
                    'location?': type('string').describe("User's location."),
                    'login_type?': type('0 | 1 | 99 | 100 | 101').describe(
                      'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
                    ),
                    'manager?': type('string.email').describe('The manager for the user.'),
                    'personal_meeting_url?': type('string').describe(
                      "User's personal meeting url.",
                    ),
                    'phone_country?': type('string').describe(
                      "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
                    ),
                    'phone_number?': type('string').describe(
                      "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
                    ),
                    'phone_numbers?': type({
                      'code?': type('string').describe(
                        'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                      ),
                      'country?': type('string').describe(
                        '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                      ),
                      'number?': type('string').describe('Phone number of the user.'),
                      'verified?': type('boolean').describe(
                        'Indicates whether the phone number has been verified by Zoom or not.',
                      ),
                    }),
                    'pic_url?': type('string').describe("The URL for user's profile picture."),
                    'plan_united_type?': type('string').describe(
                      'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
                    ),
                    'role_id?': type('string').describe(
                      'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                    ),
                    'status?': type("'pending' | 'active' | 'inactive'").describe(
                      "Status of user's account.",
                    ),
                    'use_pmi?': type('boolean').describe(
                      'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
                    ),
                    'vanity_url?': type('string').describe(
                      'Personal meeting room URL, if the user has one.',
                    ),
                    'verified?': type('number.integer').describe(
                      'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type(type({ 'id?': type('string').describe('User ID.') })).and(
                    type({
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User create time.'),
                      'dept?': type('string').describe('Department.'),
                      email: type('string').describe("User's email address."),
                      'first_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's first name."),
                      'last_client_version?': type('string').describe(
                        'User last login client version.',
                      ),
                      'last_login_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('User last login time.'),
                      'last_name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                        )
                        .describe("User's last name."),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Personal meeting ID.'),
                      'role_name?': type('string').describe(
                        "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                      ),
                      'timezone?': type('string').describe('The time zone of the user.'),
                      type: type('1 | 2 | 3 | 99').describe(
                        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                      ),
                      'use_pmi?': type('boolean').describe(
                        'Use Personal Meeting ID for instant meetings.',
                      ),
                    }).describe('The user object represents a specific user on Zoom.'),
                  ),
                ).and(
                  type({
                    'account_id?': type('string').describe("User's account ID."),
                    'cms_user_id?': type('string').describe(
                      'CMS ID of user, only enabled for Kaltura integration.',
                    ),
                    'company?': type('string').describe("User's company."),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time at which this user was created.'),
                    'custom_attributes?': type({
                      'key?': type('string').describe('Identifier for the custom attribute.'),
                      'name?': type('string').describe('Name of the custom attribute.'),
                      'value?': type('string').describe('Value of the custom attribute.'),
                    }).describe('Custom attribute(s) that have been assigned to the user.'),
                    'group_ids?': type('string[]').describe(
                      'IDs of the web groups user belongs to. ',
                    ),
                    'host_key?': type('string').describe("User's host key."),
                    'im_group_ids?': type('string[]').describe(
                      'IM IDs of the groups user belongs to.',
                    ),
                    'jid?': 'string',
                    'job_title?': type('string').describe("User's job title."),
                    'language?': type('string').describe(
                      'Default language for the Zoom Web Portal.',
                    ),
                    'location?': type('string').describe("User's location."),
                    'login_type?': type('0 | 1 | 99 | 100 | 101').describe(
                      'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
                    ),
                    'manager?': type('string.email').describe('The manager for the user.'),
                    'personal_meeting_url?': type('string').describe(
                      "User's personal meeting url.",
                    ),
                    'phone_country?': type('string').describe(
                      "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
                    ),
                    'phone_number?': type('string').describe(
                      "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
                    ),
                    'phone_numbers?': type({
                      'code?': type('string').describe(
                        'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                      ),
                      'country?': type('string').describe(
                        '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                      ),
                      'number?': type('string').describe('Phone number of the user.'),
                      'verified?': type('boolean').describe(
                        'Indicates whether the phone number has been verified by Zoom or not.',
                      ),
                    }),
                    'pic_url?': type('string').describe("The URL for user's profile picture."),
                    'plan_united_type?': type('string').describe(
                      'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
                    ),
                    'role_id?': type('string').describe(
                      'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                    ),
                    'status?': type("'pending' | 'active' | 'inactive'").describe(
                      "Status of user's account.",
                    ),
                    'use_pmi?': type('boolean').describe(
                      'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
                    ),
                    'vanity_url?': type('string').describe(
                      'Personal meeting room URL, if the user has one.',
                    ),
                    'verified?': type('number.integer').describe(
                      'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nUser object returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\nBad request<br>\n**Error Code:** `1120`<br>\nA valid invitation to join the Zoom account was not found for this user. <br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      summary: 'Get a user',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'login_type?': "'0' | '1' | '99' | '100' | '101'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      description:
        'Deleting a user permanently removes the user and their data from Zoom. Users can create a new Zoom account using the same email address. An account owner or an account admin can transfer meetings, webinars and cloud recordings to another Zoom user account before deleting.<br><br>\n\nThis API disassociates (unlinks) a user from the associated Zoom account and provides the user their own basic free Zoom account, and the user can purchase their own licenses. You can transfer the user\'s data (meetings, webinars and cloud recordings) to another user before disassociation.<br> To permanently delete a user, specify "delete" as the value of the `action` query parameter.\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nUser deleted.' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br><br> **Error Code:** `300`<br>The transfer-to email address cannot be the same as the unlinked or deleted user’s email address.<br> Unable to unlink API user(s).<br><br>\n**Error Code:** `200`<br>Cannot delete a user out of your account. <br>Cannot delete a Zoom Rooms user. <br>Unable to delete this deactivated user. Please contact Zoom support team for more information. <br><br>\n**Error Code:** `1000`<br>\nThe user cannot be changed because they are a Call-queue manager or Auto-receptionist operator.<br><br>\n**Error Code:** `1107`<br>You can not disassociate a user with managed domain.<br><br>\n**Error Code:** `1117`<br>You can not disassociate an Admin user.<br><br>\n**Error Code:** `1120`<br>A valid invitation to join the Zoom account was not found for this user. <br>This error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'action?': "'disassociate' | 'delete'",
        'transfer_email?': 'string',
        'transfer_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'transfer_webinar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'transfer_recording?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    describeRoute({
      description:
        "Update information on a user's Zoom [profile](https://support.zoom.us/hc/en-us/articles/201363203-My-Profile).<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` <br> \nUser updated.' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>A Zoom Room user cannot be updated to a free user type: $userId<br><br>\n**Error Code:**`300`<br> Your request could not be completed because the name contains an invalid word: {name}<br>Invalid parameter: password<br>The value provided for plan_united_type parameter is invalid. Try again with a valid value.<br><br>\n**Error Code:** `1108`<br>Permission requirements to change the user type of this user were not met.<br><br>\n**Error Code:** `1109`<br>Host is not a paid user.\n**Error Code:** `1120`<br>A valid invitation to join the Zoom account was not found for this user. <br>This error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.<br>**Error Code:** `2034`<br>Your request to convert the plan type of this user to {0} was not approved at this time because your account has reached the permitted maximum number of {1} users. Please purchase additional licenses or contact the Zoom support team to provision additional users in your account.\n<br><br>**Error Code:** `2033`<br>Your request to convert the user type to basic was not approved because you have already reached the maximum basic user limit allowed in your account. For additional help regarding this issue, contact the Zoom Customer Support team.<br>\n**Error Code:** `3412`<br>Your request to convert the user type of this $userType user to a basic user was not approved at this time because your account has reached the permitted maximum number of $maxAllowedNumber basic users. Please remove existing basic user(s) from your Users list or the Pending Users list before attempting to convert a paying user to a basic user.\n<br>Your request to convert the user type of this basic user to a $userType user was not approved at this time because your account has reached the permitted maximum number of $maxAllowedNumber paying users. Please purchase additional licenses or remove existing paying user(s) from your Users list or the Pending Users list before attempting to convert a basic user to a paying user.<br><br>\n**Error Code:** `4100`<br>\nUser is already taken by a user from your account. Choose another Personal Link Name and try again.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'login_type?': "'0' | '1' | '99' | '100' | '101'" })),
    validator(
      'json',
      type({
        'cms_user_id?': type('string').describe('Kaltura user ID.'),
        'company?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("User's company."),
        'custom_attributes?': type({
          'key?': type('string').describe('Identifier for the custom attribute.'),
          'name?': type('string').describe('Name of the custom attribute.'),
          'value?': type('string').describe('Value of the custom attribute.'),
        }).describe('Custom attribute(s) of the user.'),
        'dept?': type('string').describe('Department for user profile: use for report.'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's first name. Cannot contain more than 5 Chinese characters."),
        'group_id?': type('string').describe(
          'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
        ),
        'host_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Host key. It should be a 6-10 digit number.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe("User's job title."),
        'language?': type('string').describe('language'),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's last name. Cannot contain more than 5 Chinese characters."),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("User's location."),
        'manager?': type('string.email').describe('The manager for the user.'),
        'phone_country?': type('string').describe(
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
        ),
        'phone_number?': type('string').describe(
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
        ),
        'phone_numbers?': type({
          'code?': type('string').describe(
            'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
          ),
          'country?': type('string').describe(
            '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
          ),
          'number?': type('string').describe('Phone number of the user.'),
        }),
        'pmi?': type('number.integer').describe('Personal meeting ID: length must be 10.'),
        'timezone?': type('string').describe(
          'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
        ),
        'type?': type('1 | 2 | 3 | 99').describe(
          'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
        ),
        'use_pmi?': type('boolean').describe('Use Personal Meeting ID for instant meetings.'),
        'vanity_name?': type('string').describe('Personal meeting room name.'),
      }).describe('The user update object represents a user on Zoom.'),
    ),
    validator(
      'form',
      type({
        'cms_user_id?': type('string').describe('Kaltura user ID.'),
        'company?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("User's company."),
        'custom_attributes?': type({
          'key?': type('string').describe('Identifier for the custom attribute.'),
          'name?': type('string').describe('Name of the custom attribute.'),
          'value?': type('string').describe('Value of the custom attribute.'),
        }).describe('Custom attribute(s) of the user.'),
        'dept?': type('string').describe('Department for user profile: use for report.'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's first name. Cannot contain more than 5 Chinese characters."),
        'group_id?': type('string').describe(
          'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
        ),
        'host_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Host key. It should be a 6-10 digit number.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe("User's job title."),
        'language?': type('string').describe('language'),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's last name. Cannot contain more than 5 Chinese characters."),
        'location?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("User's location."),
        'manager?': type('string.email').describe('The manager for the user.'),
        'phone_country?': type('string').describe(
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
        ),
        'phone_number?': type('string').describe(
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
        ),
        'phone_numbers?': type({
          'code?': type('string').describe(
            'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
          ),
          'country?': type('string').describe(
            '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
          ),
          'number?': type('string').describe('Phone number of the user.'),
        }),
        'pmi?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Personal meeting ID: length must be 10.'),
        'timezone?': type('string').describe(
          'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
        ),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 99')
          .describe(
            'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
          ),
        'use_pmi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use Personal Meeting ID for instant meetings.'),
        'vanity_name?': type('string').describe('Personal meeting room name.'),
      }).describe('The user update object represents a user on Zoom.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/assistants',
    describeRoute({
      description:
        "List a user's assistants.\n\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: <br>\n* Current user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userAssistants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { assistants: [{ email: 'sfhdfkjdf@hjdsf.fdjf', id: 'ddgdfgfdgfgg' }] },
                },
              },
              schema: resolver(
                type({
                  'assistants?': type(
                    type({
                      'email?': type('string').describe("Assistant's email address."),
                      'id?': type('string').describe("Assistant's user ID."),
                    }),
                  )
                    .array()
                    .describe("List of User's assistants."),
                }).describe("List of user's assistants."),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'assistants?': type(
                    type({
                      'email?': type('string').describe("Assistant's email address."),
                      'id?': type('string').describe("Assistant's user ID."),
                    }),
                  )
                    .array()
                    .describe("List of User's assistants."),
                }).describe("List of user's assistants."),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      summary: 'List user assistants',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/assistants',
    describeRoute({
      description:
        "Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>Use this API to assign assistants to a user. <br> In the request body, provide either the User ID or the email address of the user.<br><br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ",
      operationId: 'userAssistantCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { add_at: 'string [date-time]', ids: 'string' } } },
              schema: resolver(
                type({
                  'add_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'ids?': type('string').describe('User ID.'),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'add_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'ids?': type('string').describe('User ID.'),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nAssistant added.',
          headers: {
            'Content-Location': {
              description: 'Location of created assistant',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            "**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nCurrent account must be paid account: $userId <br>\nThe user must either be a Licensed user or an On-prem user : $userId. <br>\nCan't assign scheduling privilege to yourself.<br>\nCan't find user $email.<br>\nUser $email has already granted scheduling privilege.<br>\nThe user must either be a Licensed user or an On-prem user : $email.",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add assistants',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'assistants?': type(
          type({
            'email?': type('string').describe("Assistant's email address."),
            'id?': type('string').describe("Assistant's user ID."),
          }),
        )
          .array()
          .describe("List of User's assistants."),
      }).describe("List of user's assistants."),
    ),
    validator(
      'form',
      type({
        'assistants?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'email?': type('string').describe("Assistant's email address."),
                'id?': type('string').describe("Assistant's user ID."),
              }),
            ).array(),
          )
          .describe("List of User's assistants."),
      }).describe("List of user's assistants."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/assistants',
    describeRoute({
      description:
        "Delete all assistants of the current user.<br> Assistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br>\n**Prerequisite**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userAssistantsDelete',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `204` **No Content**<br>\nAssistants deleted.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>',
        },
      },
      summary: 'Delete user assistants',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/assistants/:assistantId',
    describeRoute({
      description:
        "Delete a specific assistant of a user.\nAssistants are the users to whom the current user has assigned [scheduling privilege](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-Privilege). These assistants can schedule meeting on behalf of the current user as well as manage and act as an alternative host for all meetings if the admin has enabled [Co-host option](https://zoom.us/account/setting) on the account.<br><br>\n**Prerequisites**: \n* The user as well as the assistant must have Licensed or an On-prem license.\n* Assistants must be under the current user's account.<br>\n**Scopes**: `user:write:admin` `user:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userAssistantDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **OK**<br>\nAssistant deleted.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      summary: 'Delete a user assistant',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string', assistantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/email',
    describeRoute({
      description:
        "Change a user's [email address](https://support.zoom.us/hc/en-us/articles/201362563-How-Do-I-Change-the-Email-on-My-Account-) on a Zoom account that has managed domain set up.<br>If the Zoom Account in which the user belongs, has multiple [managed domains](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-), the email to be updated must match one of the managed domains.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n>  Note: A user's email address can only be changed for a maximum of 3 times in a day(24 hours).\n**Prerequisite:**<br>\n* Managed domain must be enabled in the account.\n* The new email address should not already exist in Zoom.",
      operationId: 'userEmailUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **No Content**<br>\nEmail updated.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n<br>**Error Code:** `1001`<br>\nUser does not exist: $email.<br>',
        },
      },
      summary: "Update a user's email",
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        email: type('string.email').describe(
          'User’s email. The length should be less than 128 characters.',
        ),
      }),
    ),
    validator(
      'form',
      type({
        email: type('string.email').describe(
          'User’s email. The length should be less than 128 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/meeting_templates',
    describeRoute({
      description:
        'Use this API to list [meeting templates](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates) that are available to be used by a user.\n\n**Scope:** `meeting:read` or `meeting:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'listMeetingTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    templates: [
                      { id: 'AdxbhxCzKgSiWAw', name: 'My meeting template', type: 1 },
                      {
                        id: 'eYshgdftw4-5_MUSQ',
                        name: 'Zoom meeting template for daily sync',
                        type: 2,
                      },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                type({
                  'templates?': type(
                    type({
                      'id?': type('string').describe('Unique identifier of the template.'),
                      'name?': type('string').describe('Name of the template.'),
                      'type?': type('number.integer').describe(
                        'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
                      ),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'Total records found for this request.',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'templates?': type(
                    type({
                      'id?': type('string').describe('Unique identifier of the template.'),
                      'name?': type('string').describe('Name of the template.'),
                      'type?': type('number.integer').describe(
                        'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
                      ),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'Total records found for this request.',
                  ),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK** <br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `1001`<br> User not exist: {userId}.<br>\nUser {userId} does not exist or does not belong to this account.',
        },
      },
      summary: 'List meeting templates',
      tags: ['Meetings'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/meetings',
    describeRoute({
      description:
        'List all the meetings that were scheduled for a user (meeting host). This API only supports scheduled meetings and thus, details on instant meetings are not returned via this API.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    meetings: [
                      {
                        created_at: '2019-08-16T01:13:12Z',
                        duration: 30,
                        host_id: 'abckjdfhsdkjf',
                        id: 11111,
                        join_url: 'https://zoom.us/j/11111',
                        start_time: '2019-08-16T02:00:00Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'Zoom Meeting',
                        type: 2,
                        uuid: 'mlghmfghlBBB',
                      },
                      {
                        agenda: 'RegistrationDeniedTest',
                        created_at: '2019-08-16T18:30:46Z',
                        duration: 60,
                        host_id: 'abckjdfhsdkjf',
                        id: 2222,
                        join_url: 'https://zoom.us/j/2222',
                        start_time: '2019-08-16T19:00:00Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'TestMeeting',
                        type: 2,
                        uuid: 'J8H8eavweUcd321==',
                      },
                      {
                        created_at: '2019-08-16T21:15:56Z',
                        duration: 60,
                        host_id: 'abckjdfhsdkjf',
                        id: 33333,
                        join_url: 'https://zoom.us/j/33333',
                        start_time: '2019-08-16T22:00:00Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'My Meeting',
                        type: 2,
                        uuid: 'SGVTAcfSfCbbbb',
                      },
                      {
                        created_at: '2019-08-29T17:32:33Z',
                        duration: 60,
                        host_id: 'abckjdfhsdkjf',
                        id: 44444,
                        join_url: 'https://zoom.us/j/4444',
                        start_time: '2019-08-29T18:00:00Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'MyTestPollMeeting',
                        type: 2,
                        uuid: '64123avdfsMVA==',
                      },
                    ],
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    total_records: 4,
                  },
                },
              },
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_number?': type('number.integer').describe(
                      'The page number of the current results.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned with a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The total number of all the records available across pages.',
                    ),
                  }).describe('Pagination Object.'),
                )
                  .and(
                    type({
                      'meetings?': type(
                        type({
                          'agenda?': type('string').describe(
                            'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                          ),
                          'created_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Time of creation. '),
                          'duration?': type('number.integer').describe('Meeting duration.'),
                          'host_id?': type('string').describe(
                            'ID of the user who is set as the host of the meeting.',
                          ),
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe(
                              'Meeting ID - also known as the meeting number in long (int64) format.',
                            ),
                          'join_url?': type('string').describe(
                            'URL using which participants can join a meeting.',
                          ),
                          'pmi?': type('string').describe(
                            '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                          ),
                          'start_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Meeting start time.'),
                          'timezone?': type('string').describe(
                            'Timezone to format the meeting start time. ',
                          ),
                          'topic?': type('string').describe('Meeting topic.'),
                          'type?': type('1 | 2 | 3 | 8').describe(
                            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                          ),
                          'uuid?': type('string').describe(
                            'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of Meeting objects.'),
                    }),
                  )
                  .describe('List of meetings.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_number?': type('number.integer').describe(
                      'The page number of the current results.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned with a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The total number of all the records available across pages.',
                    ),
                  }).describe('Pagination Object.'),
                )
                  .and(
                    type({
                      'meetings?': type(
                        type({
                          'agenda?': type('string').describe(
                            'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                          ),
                          'created_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Time of creation. '),
                          'duration?': type('number.integer').describe('Meeting duration.'),
                          'host_id?': type('string').describe(
                            'ID of the user who is set as the host of the meeting.',
                          ),
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe(
                              'Meeting ID - also known as the meeting number in long (int64) format.',
                            ),
                          'join_url?': type('string').describe(
                            'URL using which participants can join a meeting.',
                          ),
                          'pmi?': type('string').describe(
                            '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                          ),
                          'start_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Meeting start time.'),
                          'timezone?': type('string').describe(
                            'Timezone to format the meeting start time. ',
                          ),
                          'topic?': type('string').describe('Meeting topic.'),
                          'type?': type('1 | 2 | 3 | 8').describe(
                            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                          ),
                          'uuid?': type('string').describe(
                            'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of Meeting objects.'),
                    }),
                  )
                  .describe('List of meetings.'),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of meeting objects returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nUser ID not found.<br>\n**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List meetings',
      tags: ['Meetings'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'type?': "'scheduled' | 'live' | 'upcoming'",
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'page_number?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/meetings',
    describeRoute({
      description:
        '[Create a meeting](https://support.zoom.us/hc/en-us/articles/201362413-Scheduling-meetings) for a user. <br>This API has a daily rate limit of 100 requests per day. Therefore, only 100 **Create a Meeting** API requests are permitted within a 24 hour window for a user.<br>\n\n<aside>The <code>start_url</code> of a meeting is a URL using which a host or an alternative host can start a meeting. The expiration time for the <code>start_url</code> field is two hours for all regular users. \n\t\nFor custCreate meeting hosts( i.e., users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API), the expiration time of the <code>start_url</code> field is 90 days from the generation of the <code>start_url</code>.\n\t\nFor security reasons, the recommended way to retrieve the updated value for the <code>start_url</code> field programmatically (after expiry) is by calling the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and referring to the value of the <code>start_url</code> field in the response.</aside><br><br>\nScopes: `meeting:write:admin` `meeting:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetingCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: '2019-09-05T16:54:14Z',
                    duration: 60,
                    host_id: 'AbcDefGHi',
                    id: 1100000,
                    join_url: 'https://zoom.us/j/1100000',
                    settings: {
                      alternative_hosts: '',
                      approval_type: 2,
                      audio: 'both',
                      auto_recording: 'local',
                      breakout_room: {
                        enable: false,
                        host_video: false,
                        in_meeting: false,
                        join_before_host: true,
                        mute_upon_entry: false,
                        participant_video: false,
                        registrants_confirmation_email: true,
                        registrants_email_notification: true,
                        rooms: [
                          {
                            name: 'room1',
                            participants: [
                              'james.user01@somemail1234.com',
                              'james.user02@somemail1234.com',
                            ],
                          },
                          { name: 'room2', participants: ['james.user03@somemail1234.com'] },
                        ],
                        use_pmi: false,
                        waiting_room: false,
                        watermark: false,
                      },
                      close_registration: false,
                      cn_meeting: false,
                      enforce_login: false,
                      enforce_login_domains: '',
                      global_dial_in_countries: ['US'],
                      global_dial_in_numbers: [
                        {
                          city: 'New York',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 1000200200',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 6699006833',
                          type: 'toll',
                        },
                        {
                          city: 'San Jose',
                          country: 'US',
                          country_name: 'US',
                          number: '+1 408000000',
                          type: 'toll',
                        },
                      ],
                      start_time: '2019-08-30T22:00:00Z',
                      start_url:
                        'https://zoom.us/s/1100000?iIifQ.wfY2ldlb82SWo3TsR77lBiJjR53TNeFUiKbLyCvZZjw',
                      status: 'waiting',
                      timezone: 'America/New_York',
                      topic: 'API Test',
                      type: 2,
                      uuid: 'ng1MzyWNQaObxcf3+Gfm6A==',
                    },
                  },
                },
              },
              schema: resolver(
                type(
                  type({
                    'assistant_id?': type('string').describe(
                      'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                    ),
                    'host_email?': type('string.email').describe(
                      'Email address of the meeting host.',
                    ),
                    'id?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      ),
                    'registration_url?': type('string').describe(
                      'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
                    ),
                  }),
                ).and(
                  type({
                    'agenda?': type('string').describe('Agenda'),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time at which this meeting was created.'),
                    'duration?': type('number.integer').describe('Meeting duration.'),
                    'h323_password?': type('string').describe('H.323/SIP room system password'),
                    'join_url?': type('string').describe(
                      'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                    ),
                    'occurrences?': type(
                      type({
                        'duration?': type('number.integer').describe('Duration.'),
                        'occurrence_id?': type('string').describe(
                          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                        ),
                        'start_time?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('Start time.'),
                        'status?': type('string').describe('Occurrence status.'),
                      }).describe(
                        'Occurence object. This object is only returned for Recurring Webinars.',
                      ),
                    )
                      .array()
                      .describe('Array of occurrence objects.'),
                    'password?': type('string').describe(
                      'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
                    ),
                    'pmi?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                      ),
                    'recurrence?': type({
                      'end_date_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                      'end_times?': type('number.integer <= 365').describe(
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                      'monthly_day?': type('number.integer').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                      'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                      'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                      'repeat_interval?': type('number.integer').describe(
                        'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                      ),
                      type: type('1 | 2 | 3').describe(
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                      'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                      ),
                    }).describe(
                      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                    ),
                    'settings?': type({
                      'allow_multiple_devices?': type('boolean').describe(
                        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      ),
                      'alternative_hosts?': type('string').describe(
                        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                      ),
                      'alternative_hosts_email_notification?': type('boolean').describe(
                        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                      ),
                      'approval_type?': type('0 | 1 | 2').describe(
                        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                      ),
                      'approved_or_denied_countries_or_regions?': type({
                        'approved_list?': type('string[]').describe(
                          'List of countries/regions from where participants can join this meeting. ',
                        ),
                        'denied_list?': type('string[]').describe(
                          'List of countries/regions from where participants can not join this meeting. ',
                        ),
                        'enable?': type('boolean').describe(
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        ),
                        'method?': type("'approve' | 'deny'").describe(
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        ),
                      }).describe(
                        'Approve or block users from specific regions/countries from joining this meeting. \n',
                      ),
                      'audio?': type("'both' | 'telephony' | 'voip'").describe(
                        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                      ),
                      'authentication_domains?': type('string').describe(
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      ),
                      'authentication_exception?': type(
                        type({
                          'email?': type('string.email').describe(
                            'Email address of the participant.',
                          ),
                          'name?': type('string').describe('Name of the participant.'),
                        }),
                      )
                        .array()
                        .describe(
                          'The participants added here will receive unique meeting invite links and bypass authentication.',
                        ),
                      'authentication_name?': type('string').describe(
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      ),
                      'authentication_option?': type('string').describe(
                        'Meeting authentication option id.',
                      ),
                      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                      ),
                      'breakout_room?': type({
                        'enable?': type('boolean').describe(
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        ),
                        'rooms?': type(
                          type({
                            'name?': type('string').describe('Name of the breakout room.'),
                            'participants?': type('string[]').describe(
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Create room(s).'),
                      }).describe(
                        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                      ),
                      'close_registration?': type('boolean').describe(
                        'Close registration after event date',
                      ),
                      'cn_meeting?': type('boolean').describe('Host meeting in China.'),
                      'contact_email?': type('string').describe('Contact email for registration'),
                      'contact_name?': type('string').describe('Contact name for registration'),
                      'custom_keys?': type(
                        type(
                          type({
                            'key?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                              )
                              .describe('Custom key associated with the user.'),
                            'value?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe('Value of the custom key associated with the user.'),
                          }),
                        ).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe('Custom keys and values assigned to the meeting.'),
                      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      ),
                      'enforce_login?': type('boolean').describe(
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      ),
                      'enforce_login_domains?': type('string').describe(
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      ),
                      'global_dial_in_countries?': type('string[]').describe(
                        'List of global dial-in countries',
                      ),
                      'global_dial_in_numbers?': type(
                        type({
                          'city?': type('string').describe(
                            'City of the number, if any. For example, Chicago.',
                          ),
                          'country?': type('string').describe('Country code. For example, BR.'),
                          'country_name?': type('string').describe(
                            'Full name of country. For example, Brazil.',
                          ),
                          'number?': type('string').describe(
                            'Phone number. For example, +1 2332357613.',
                          ),
                          'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
                        }),
                      )
                        .array()
                        .describe('Global Dial-in Countries/Regions'),
                      'host_video?': type('boolean').describe(
                        'Start video when the host joins the meeting.',
                      ),
                      'in_meeting?': type('boolean').describe('Host meeting in India.'),
                      'jbh_time?': type('0 | 5 | 10').describe(
                        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                      ),
                      'join_before_host?': type('boolean').describe(
                        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                      ),
                      'language_interpretation?': type({
                        'enable?': 'boolean',
                        'interpreters?': type(
                          type({
                            'email?': type('string.email').describe(
                              'Email address of the interpreter.',
                            ),
                            'languages?': type('string').describe(
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            ),
                          }),
                        )
                          .array()
                          .describe('Information associated with the interpreter.'),
                      }),
                      'meeting_authentication?': type('boolean').describe(
                        '`true`- Only authenticated users can join meetings.',
                      ),
                      'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
                      'participant_video?': type('boolean').describe(
                        'Start video when participants join the meeting.',
                      ),
                      'registrants_confirmation_email?': type('boolean').describe(
                        'Send confirmation email to registrants upon successful registration.',
                      ),
                      'registrants_email_notification?': type('boolean').describe(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                      'registration_type?': type('1 | 2 | 3').describe(
                        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                      ),
                      'show_share_button?': type('boolean').describe(
                        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      ),
                      'use_pmi?': type('boolean').describe(
                        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                      ),
                      'waiting_room?': type('boolean').describe('Enable waiting room'),
                      'watermark?': type('boolean').describe(
                        'Add watermark when viewing a shared screen.',
                      ),
                    }).describe('Meeting settings.'),
                    'start_time?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
                    ),
                    'start_url?': type('string').describe(
                      'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                    ),
                    'timezone?': type('string').describe('Timezone to format start_time'),
                    'topic?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe('Meeting topic'),
                    'tracking_fields?': type(
                      type({
                        'field?': type('string').describe('Label of the tracking field.'),
                        'value?': type('string').describe('Value for the field.'),
                        'visible?': type('boolean').describe(
                          'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                        ),
                      }),
                    )
                      .array()
                      .describe('Tracking fields'),
                    'type?': type('1 | 2 | 3 | 8').describe('Meeting Type'),
                  }).describe('Meeting object'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'assistant_id?': type('string').describe(
                      'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                    ),
                    'host_email?': type('string.email').describe(
                      'Email address of the meeting host.',
                    ),
                    'id?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      ),
                    'registration_url?': type('string').describe(
                      'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
                    ),
                  }),
                ).and(
                  type({
                    'agenda?': type('string').describe('Agenda'),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time at which this meeting was created.'),
                    'duration?': type('number.integer').describe('Meeting duration.'),
                    'h323_password?': type('string').describe('H.323/SIP room system password'),
                    'join_url?': type('string').describe(
                      'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                    ),
                    'occurrences?': type(
                      type({
                        'duration?': type('number.integer').describe('Duration.'),
                        'occurrence_id?': type('string').describe(
                          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                        ),
                        'start_time?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('Start time.'),
                        'status?': type('string').describe('Occurrence status.'),
                      }).describe(
                        'Occurence object. This object is only returned for Recurring Webinars.',
                      ),
                    )
                      .array()
                      .describe('Array of occurrence objects.'),
                    'password?': type('string').describe(
                      'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
                    ),
                    'pmi?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                      ),
                    'recurrence?': type({
                      'end_date_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                      'end_times?': type('number.integer <= 365').describe(
                        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                      'monthly_day?': type('number.integer').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                      'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                      'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                      'repeat_interval?': type('number.integer').describe(
                        'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                      ),
                      type: type('1 | 2 | 3').describe(
                        'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                      'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
                        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                      ),
                    }).describe(
                      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                    ),
                    'settings?': type({
                      'allow_multiple_devices?': type('boolean').describe(
                        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      ),
                      'alternative_hosts?': type('string').describe(
                        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                      ),
                      'alternative_hosts_email_notification?': type('boolean').describe(
                        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                      ),
                      'approval_type?': type('0 | 1 | 2').describe(
                        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                      ),
                      'approved_or_denied_countries_or_regions?': type({
                        'approved_list?': type('string[]').describe(
                          'List of countries/regions from where participants can join this meeting. ',
                        ),
                        'denied_list?': type('string[]').describe(
                          'List of countries/regions from where participants can not join this meeting. ',
                        ),
                        'enable?': type('boolean').describe(
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        ),
                        'method?': type("'approve' | 'deny'").describe(
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        ),
                      }).describe(
                        'Approve or block users from specific regions/countries from joining this meeting. \n',
                      ),
                      'audio?': type("'both' | 'telephony' | 'voip'").describe(
                        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                      ),
                      'authentication_domains?': type('string').describe(
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      ),
                      'authentication_exception?': type(
                        type({
                          'email?': type('string.email').describe(
                            'Email address of the participant.',
                          ),
                          'name?': type('string').describe('Name of the participant.'),
                        }),
                      )
                        .array()
                        .describe(
                          'The participants added here will receive unique meeting invite links and bypass authentication.',
                        ),
                      'authentication_name?': type('string').describe(
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      ),
                      'authentication_option?': type('string').describe(
                        'Meeting authentication option id.',
                      ),
                      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                      ),
                      'breakout_room?': type({
                        'enable?': type('boolean').describe(
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        ),
                        'rooms?': type(
                          type({
                            'name?': type('string').describe('Name of the breakout room.'),
                            'participants?': type('string[]').describe(
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Create room(s).'),
                      }).describe(
                        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                      ),
                      'close_registration?': type('boolean').describe(
                        'Close registration after event date',
                      ),
                      'cn_meeting?': type('boolean').describe('Host meeting in China.'),
                      'contact_email?': type('string').describe('Contact email for registration'),
                      'contact_name?': type('string').describe('Contact name for registration'),
                      'custom_keys?': type(
                        type(
                          type({
                            'key?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                              )
                              .describe('Custom key associated with the user.'),
                            'value?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe('Value of the custom key associated with the user.'),
                          }),
                        ).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe('Custom keys and values assigned to the meeting.'),
                      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      ),
                      'enforce_login?': type('boolean').describe(
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      ),
                      'enforce_login_domains?': type('string').describe(
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                      ),
                      'global_dial_in_countries?': type('string[]').describe(
                        'List of global dial-in countries',
                      ),
                      'global_dial_in_numbers?': type(
                        type({
                          'city?': type('string').describe(
                            'City of the number, if any. For example, Chicago.',
                          ),
                          'country?': type('string').describe('Country code. For example, BR.'),
                          'country_name?': type('string').describe(
                            'Full name of country. For example, Brazil.',
                          ),
                          'number?': type('string').describe(
                            'Phone number. For example, +1 2332357613.',
                          ),
                          'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
                        }),
                      )
                        .array()
                        .describe('Global Dial-in Countries/Regions'),
                      'host_video?': type('boolean').describe(
                        'Start video when the host joins the meeting.',
                      ),
                      'in_meeting?': type('boolean').describe('Host meeting in India.'),
                      'jbh_time?': type('0 | 5 | 10').describe(
                        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                      ),
                      'join_before_host?': type('boolean').describe(
                        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                      ),
                      'language_interpretation?': type({
                        'enable?': 'boolean',
                        'interpreters?': type(
                          type({
                            'email?': type('string.email').describe(
                              'Email address of the interpreter.',
                            ),
                            'languages?': type('string').describe(
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            ),
                          }),
                        )
                          .array()
                          .describe('Information associated with the interpreter.'),
                      }),
                      'meeting_authentication?': type('boolean').describe(
                        '`true`- Only authenticated users can join meetings.',
                      ),
                      'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
                      'participant_video?': type('boolean').describe(
                        'Start video when participants join the meeting.',
                      ),
                      'registrants_confirmation_email?': type('boolean').describe(
                        'Send confirmation email to registrants upon successful registration.',
                      ),
                      'registrants_email_notification?': type('boolean').describe(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                      'registration_type?': type('1 | 2 | 3').describe(
                        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                      ),
                      'show_share_button?': type('boolean').describe(
                        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                      ),
                      'use_pmi?': type('boolean').describe(
                        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                      ),
                      'waiting_room?': type('boolean').describe('Enable waiting room'),
                      'watermark?': type('boolean').describe(
                        'Add watermark when viewing a shared screen.',
                      ),
                    }).describe('Meeting settings.'),
                    'start_time?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
                    ),
                    'start_url?': type('string').describe(
                      'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                    ),
                    'timezone?': type('string').describe('Timezone to format start_time'),
                    'topic?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe('Meeting topic'),
                    'tracking_fields?': type(
                      type({
                        'field?': type('string').describe('Label of the tracking field.'),
                        'value?': type('string').describe('Value for the field.'),
                        'visible?': type('boolean').describe(
                          'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                        ),
                      }),
                    )
                      .array()
                      .describe('Tracking fields'),
                    'type?': type('1 | 2 | 3 | 8').describe('Meeting Type'),
                  }).describe('Meeting object'),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nMeeting created.',
          headers: {
            'Content-Location': {
              description: 'Location of created Meeting',
              schema: { type: 'string' },
            },
          },
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>\nInvalid enforce_login_domains, separate multiple domains by semicolon.<br>\nA maximum of {rateLimitNumber} meetings can be created/updated for a single user in one day.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\nUser not found.<br>\n\n**Error Code:** `1001`<br> User {userId} not exist or not belong to this account.\n',
        },
      },
      summary: 'Create a meeting',
      tags: ['Meetings'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'agenda?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Meeting description.'),
        'duration?': type('number.integer').describe(
          'Meeting duration (minutes). Used for scheduled meetings only.',
        ),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        'recurrence?': type({
          'end_date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
          'end_times?': type('number.integer <= 365').describe(
            'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          ),
          'monthly_day?': type('number.integer').describe(
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          ),
          'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          ),
          'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          ),
          'repeat_interval?': type('number.integer').describe(
            'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          ),
          type: type('1 | 2 | 3').describe(
            'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          ),
          'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
            'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          ),
        }).describe(
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        ),
        'schedule_for?': type('string').describe(
          'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
        ),
        'settings?': type({
          'additional_data_center_regions?': type('string[]').describe(
            'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
          ),
          'allow_multiple_devices?': type('boolean').describe(
            'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
          ),
          'alternative_hosts?': type('string').describe(
            "Alternative host's emails or IDs: multiple values separated by a comma.",
          ),
          'alternative_hosts_email_notification?': type('boolean').describe(
            'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          ),
          'approval_type?': type('0 | 1 | 2').describe(
            'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          ),
          'approved_or_denied_countries_or_regions?': type({
            'approved_list?': type('string[]').describe(
              'List of countries/regions from where participants can join this meeting. ',
            ),
            'denied_list?': type('string[]').describe(
              'List of countries/regions from where participants can not join this meeting. ',
            ),
            'enable?': type('boolean').describe(
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
            ),
            'method?': type("'approve' | 'deny'").describe(
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
            ),
          }).describe(
            'Approve or block users from specific regions/countries from joining this meeting. \n',
          ),
          'audio?': type("'both' | 'telephony' | 'voip'").describe(
            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          ),
          'authentication_domains?': type('string').describe(
            'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          ),
          'authentication_option?': type('string').describe(
            'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          ),
          'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          ),
          'breakout_room?': type({
            'enable?': type('boolean').describe(
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
            ),
            'rooms?': type(
              type({
                'name?': type('string').describe('Name of the breakout room.'),
                'participants?': type('string[]').describe(
                  'Email addresses of the participants who are to be assigned to the breakout room.',
                ),
              }),
            )
              .array()
              .describe('Create room(s).'),
          }).describe(
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          ),
          'close_registration?': type('boolean').describe('Close registration after event date'),
          'cn_meeting?': type('boolean').describe('Host meeting in China.'),
          'contact_email?': type('string').describe('Contact email for registration'),
          'contact_name?': type('string').describe('Contact name for registration'),
          'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          ),
          'global_dial_in_countries?': type('string[]').describe(
            'List of global dial-in countries',
          ),
          'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
          'in_meeting?': type('boolean').describe('Host meeting in India.'),
          'jbh_time?': type('0 | 5 | 10').describe(
            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          ),
          'join_before_host?': type('boolean').describe(
            'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
          ),
          'language_interpretation?': type({
            'enable?': type('boolean').describe(
              'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
            ),
            'interpreters?': type(
              type({
                'email?': type('string.email').describe('Email address of the interpreter.'),
                'languages?': type('string').describe(
                  'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                ),
              }),
            )
              .array()
              .describe('Information associated with the interpreter.'),
          }).describe(
            "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
          ),
          'meeting_authentication?': type('boolean').describe(
            'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
          ),
          'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
          'participant_video?': type('boolean').describe(
            'Start video when participants join the meeting.',
          ),
          'registrants_email_notification?': type('boolean').describe(
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          ),
          'registration_type?': type('1 | 2 | 3').describe(
            'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          ),
          'show_share_button?': type('boolean').describe(
            'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
          ),
          'use_pmi?': type('boolean').describe(
            'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
          ),
          'waiting_room?': type('boolean').describe(
            'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
          ),
          'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
        }).describe('Meeting settings.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        ),
        'template_id?': type('string').describe(
          'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
        ),
        'timezone?': type('string').describe(
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        ),
        'topic?': type('string').describe('Meeting topic.'),
        'tracking_fields?': type(
          type({
            field: type('string').describe('Label of the tracking field.'),
            'value?': type('string').describe('Tracking fields value'),
          }),
        )
          .array()
          .describe('Tracking fields'),
        'type?': type('1 | 2 | 3 | 8').describe(
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        ),
      }).describe('Base object for meeting.'),
    ),
    validator(
      'form',
      type({
        'agenda?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Meeting description.'),
        'duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Meeting duration (minutes). Used for scheduled meetings only.'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe(
            'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        'recurrence?': type({
          'end_date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
          'end_times?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer <= 365')
            .describe(
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
            ),
          'monthly_day?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            ),
          'monthly_week?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('-1 | 1 | 2 | 3 | 4')
            .describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
            ),
          'monthly_week_day?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5 | 6 | 7')
            .describe(
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
            ),
          'repeat_interval?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            ),
          type: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            ),
          'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
            'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          ),
        }).describe(
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        ),
        'schedule_for?': type('string').describe(
          'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
        ),
        'settings?': type({
          'additional_data_center_regions?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe(
              'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
            ),
          'allow_multiple_devices?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            ),
          'alternative_hosts?': type('string').describe(
            "Alternative host's emails or IDs: multiple values separated by a comma.",
          ),
          'alternative_hosts_email_notification?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
            ),
          'approval_type?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2')
            .describe(
              'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
            ),
          'approved_or_denied_countries_or_regions?': type({
            'approved_list?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                'List of countries/regions from where participants can join this meeting. ',
              ),
            'denied_list?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                'List of countries/regions from where participants can not join this meeting. ',
              ),
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              ),
            'method?': type("'approve' | 'deny'").describe(
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
            ),
          }).describe(
            'Approve or block users from specific regions/countries from joining this meeting. \n',
          ),
          'audio?': type("'both' | 'telephony' | 'voip'").describe(
            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          ),
          'authentication_domains?': type('string').describe(
            'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          ),
          'authentication_option?': type('string').describe(
            'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          ),
          'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          ),
          'breakout_room?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              ),
            'rooms?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'name?': type('string').describe('Name of the breakout room.'),
                    'participants?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]')
                      .describe(
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                      ),
                  }),
                ).array(),
              )
              .describe('Create room(s).'),
          }).describe(
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          ),
          'close_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Close registration after event date'),
          'cn_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Host meeting in China.'),
          'contact_email?': type('string').describe('Contact email for registration'),
          'contact_name?': type('string').describe('Contact name for registration'),
          'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          ),
          'global_dial_in_countries?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('List of global dial-in countries'),
          'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Start video when the host joins the meeting.'),
          'in_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Host meeting in India.'),
          'jbh_time?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 5 | 10')
            .describe(
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            ),
          'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
            ),
          'language_interpretation?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
              ),
            'interpreters?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'email?': type('string.email').describe('Email address of the interpreter.'),
                    'languages?': type('string').describe(
                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    ),
                  }),
                ).array(),
              )
              .describe('Information associated with the interpreter.'),
          }).describe(
            "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
          ),
          'meeting_authentication?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            ),
          'mute_upon_entry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Mute participants upon entry.'),
          'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Start video when participants join the meeting.'),
          'registrants_email_notification?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            ),
          'registration_type?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
            ),
          'show_share_button?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            ),
          'use_pmi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
            ),
          'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
            ),
          'watermark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Add watermark when viewing a shared screen.'),
        }).describe('Meeting settings.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        ),
        'template_id?': type('string').describe(
          'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
        ),
        'timezone?': type('string').describe(
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        ),
        'topic?': type('string').describe('Meeting topic.'),
        'tracking_fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                field: type('string').describe('Label of the tracking field.'),
                'value?': type('string').describe('Tracking fields value'),
              }),
            ).array(),
          )
          .describe('Tracking fields'),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 8')
          .describe(
            'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
          ),
      }).describe('Base object for meeting.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/pac',
    describeRoute({
      description:
        "[Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC) allows Pro or higher account holders to host meetings through PSTN (phone dial-in) only.<br>Use this API to list a user's PAC accounts.<br><br>\n**Scopes:** `pac:read:admin` `pac:read`<br>\n<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or higher plan with [Premium Audio Conferencing](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) add-on.\n* Personal Audio Conference must be enabled in the user's profile.",
      operationId: 'userPACs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    pac_accounts: [
                      {
                        conference_id: '111111',
                        dedicated_dial_in_number: [{ country: 'USA', number: '123343434' }],
                        global_dial_in_numbers: [{ country: 'USA', number: '434343434' }],
                        listen_only_password: 'hkgk',
                        participant_password: 'ghdf',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'pac_accounts?': type(
                    type({
                      'conference_id?': type('number.integer').describe('Conference ID.'),
                      'dedicated_dial_in_number?': type(
                        type({
                          'country?': type('string').describe('Country code.'),
                          'number?': type('string').describe(
                            'Dial-in number: length is less than 16.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of dedicated dial-in numbers.'),
                      'global_dial_in_numbers?': type(
                        type({
                          'country?': type('string').describe('Country code.'),
                          'number?': type('string').describe(
                            'Dial-in number: length is less than 16.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of global dial-in numbers.'),
                      'listen_only_password?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Listen-Only password: numeric value - length is less than 6.'),
                      'participant_password?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Participant password: numeric value - length is less than 6.'),
                    }),
                  ).array(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'pac_accounts?': type(
                    type({
                      'conference_id?': type('number.integer').describe('Conference ID.'),
                      'dedicated_dial_in_number?': type(
                        type({
                          'country?': type('string').describe('Country code.'),
                          'number?': type('string').describe(
                            'Dial-in number: length is less than 16.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of dedicated dial-in numbers.'),
                      'global_dial_in_numbers?': type(
                        type({
                          'country?': type('string').describe('Country code.'),
                          'number?': type('string').describe(
                            'Dial-in number: length is less than 16.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of global dial-in numbers.'),
                      'listen_only_password?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Listen-Only password: numeric value - length is less than 6.'),
                      'participant_password?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Participant password: numeric value - length is less than 6.'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nPAC account list returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `2024`<br>\nUser does not have PAC enabled.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.',
        },
      },
      summary: "List a user's PAC accounts",
      tags: ['PAC'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/password',
    describeRoute({
      description:
        'Update the [password](https://support.zoom.us/hc/en-us/articles/206344385-Change-a-User-s-Password) of a user using which the user can login to Zoom.<br> After this request is processed successfully, an email notification will be sent to the user stating that the password was changed.<br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Owner or admin of the Zoom account.',
      operationId: 'userPassword',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **OK**<br>\nPassword updated.' },
        '400': {
          description:
            "**HTTP Status Code:** `400` **Bad Request** <br><br> **Error Code:** `300` <br>Your new password can not match the old password.<br>This password cannot be changed because it has already been changed the maximum number of times over the past 24 hours.<br><br> **Error Code:** `1117` <br>Can not update Admin’s password<br><br> **Error Code:** `1123`<br>Can only update password of Zoom work email account<br><br> **Error Code:** `1124` <br>Minimum of 6 characters.<br> Have at least {lengthRule} characters<br><br> **Error Code:** `1125` <br>Have at least 1 letter (a, b, c…)<br><br> **Error Code:** `1126` <br>Have at least 1 number (1, 2, 3…)<br><br> **Error Code:** `1127` <br>Have at least 1 special character (!, @, #…)<br><br>\n**Error Code:** `1128` <br>Include both Upper case and Lower case characters<br><br>**Error Code:** `1129` Users cannot reuse any of the last $formerPwdCount passwords created.<br><br> **Error Code:** `1130`<br>Password can’t use the same character.<br><br>\n**Error Code:** `1131`<br>Password can’t use continuation character.Such as 'abcdef’,’123456’.<br><br>\n**Error Code:** `1136`<br>\nYour password is too easy to guess. Try another one.\n\n\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      summary: "Update a user's password",
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        password: type('string').describe(
          'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
        ),
      }),
    ),
    validator(
      'form',
      type({
        password: type('string').describe(
          'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/permissions',
    describeRoute({
      description:
        'Users can be assigned a set of permissions that allows them to access only the pages/information that a user needs to view or edit.<br>\n\nUse this API to get permissions that have been granted to the user.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    permissions: [
                      'IMGroups:Edit',
                      'Security:Edit',
                      'IMGroups:Read',
                      'BillingSubscription:Edit',
                      'SingleSignOn:Edit',
                      'WebinarSetting:Edit',
                      'Branding:Read',
                      'UsageReport:Read',
                      'BillingSubscription:Read',
                      'CrossHybrid:Read',
                      'UserActivitiesReport:Read',
                      'Branding:Edit',
                      'SingleSignOn:Read',
                      'Security:Read',
                      'Dashboard:Read',
                      'AccountProfile:Read',
                      'MarketPlace:Edit',
                      'ZoomRooms:Edit',
                      'PbxAdmin:Read',
                      'Meeting:Edit',
                      'IMChatHistory:Read',
                      'RoomConnector:Read',
                      'IMChatBot:Edit',
                      'CrossHybrid:Edit',
                      'AccountProfile:Edit',
                      'RoomConnector:Edit',
                      'Group:Edit',
                      'BillingInformation:Edit',
                      'LyncConnector:Edit',
                      'LyncConnector:Read',
                      'Integration:Read',
                      'User:Edit',
                      'BillingInformation:Read',
                      'AccountSetting:Edit',
                      'SubAccount:Read',
                      'IMSetting:Read',
                      'MeetingConnector:Read',
                      'ThirdPartyConference:Read',
                      'Meeting:Join',
                      'CallInContacts:Read',
                      'ZoomDevelopers:Read',
                      'Recording:Read',
                      'Role:Edit',
                      'Recording:Edit',
                      'DigitalSignage:Read',
                      'ScheduleTrackingFields:Read',
                      'ThirdPartyConference:Edit',
                      'Group:Read',
                      'AccountSetting:Read',
                      'MeetingConnector:Edit',
                      'Integration:Edit',
                      'CallInContacts:Edit',
                      'DigitalSignage:Edit',
                      'MarketPlace:Read',
                      'PbxAdmin:Edit',
                      'ZoomRooms:Read',
                      'MobileDeviceManagement:Read',
                      'RecordingContent:Read',
                      'User:Read',
                      'ScheduleTrackingFields:Edit',
                      'WebinarSetting:Read',
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'permissions?': type('string[]').describe('List of user permissions.'),
                }).describe(''),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'permissions?': type('string[]').describe('List of user permissions.'),
                }).describe(''),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser permissions returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      summary: 'Get user permissions',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/picture',
    describeRoute({
      description:
        "Upload a user's profile picture.<br><br>\n\nProvide `multipart/form-data` as the value of the `content-type` header for this request. This API supports JPEG and PNG file formats.\n\n**Scopes:** `user:write:admin` `user:write`<br>\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userPicture',
      responses: {
        '201': {
          description: '**HTTP Status Code:** `201`<br>Picture uploaded.',
          headers: {
            'Content-Location': {
              description: "Location of user's picture",
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `300`<br>\nYour request was not accepted because the profile picture contains invalid or explicit content.<br>\n**Error Code:** `120`<br>\nFile is empty.<br>\nFile size cannot exceed 2M.<br>\nOnly jpg/jpeg or png image file can be uploaded.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      summary: "Upload a user's profile picture",
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('form', type({ pic_file: type('File').describe("The file's path. ") })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/presence_status',
    describeRoute({
      description:
        'Users in the Zoom desktop client and mobile apps are assigned with a [presence status](https://support.zoom.us/hc/en-us/articles/360032554051-Status-Icons). The presence status informs users of their contact\'s availability. Users can also change their own presence status to be either "Away", "Do not disturb", or "Available".\n\nUse this API to update a user\'s presence status. A user\'s status can not be updated more than once per minute, i.e., you can only submit a maximum of 1 update request/minute for a single user.<br>Note that a user\'s presence status can not be updated using this API if the user is not logged in to the Zoom client.\n\n**Scopes:** `user:write`, `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n',
      operationId: 'updatePresenceStatus',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\n\nStatus updated succesfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `5301`<br>\nRequest to update the presence status of this user failed.<br>\n**Error Code:** `5411`<br>\nUnauthorized request. You do not have permission to update the presence status of this user.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.\n\n\n\n',
        },
        '429': {
          description:
            '**HTTP Status Code:** `429` **Too Many Requests**<br>\nToo many requests submitted to update the presence status of this user. Please wait for the request to be processed and try again later.',
        },
      },
      summary: "Update a user's presence status",
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'duration?': type('number.integer >= 20 & number.integer <= 1440').describe(
          "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
        ),
        'status?': type("'Do_No_Disturb' | 'Away' | 'Available'").describe(
          'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
        ),
      }),
    ),
    validator(
      'form',
      type({
        'duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20 & number.integer <= 1440')
          .describe(
            "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
          ),
        'status?': type("'Do_No_Disturb' | 'Away' | 'Available'").describe(
          'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/recordings',
    describeRoute({
      description:
        'When a user records a meeting or a webinar by choosing the **Record to the Cloud** option, the video, audio, and chat text are recorded in the Zoom cloud. \n\nUse this API to list all [Cloud recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a user.<br>\n> To access a user\'s password protected cloud recording, add an "access_token" parameter to the download URL and provide either the [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) or the user\'s OAuth access token as the value of the "access_token" parameter. \n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`  <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:** \n* Pro or a higher plan.\n* Cloud Recording must be enabled on the user\'s account.',
      operationId: 'recordingsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-15',
                    meetings: [
                      {
                        account_id: 'AbcjxkfhdEEE',
                        duration: 1,
                        host_id: 'z8dfkgABBBBBBBfp8uQ',
                        id: 1000000000000,
                        recording_count: 1,
                        recording_files: [
                          {
                            download_url:
                              'https://api.zoom.us/recording/download/pfA2AvvvvvAnAzOibbbbELxl',
                            file_size: 10098,
                            file_type: 'M4A',
                            id: '589ABBBBB-8718e',
                            meeting_id: 'gkABCDEnCkPuA==',
                            play_url: 'https://api.zoom.us/recording/play/pfA2AvvvvvAnAzOibbbbELxl',
                            recording_end: '2019-08-29T21:55:24Z',
                            recording_start: '2019-08-29T21:54:55Z',
                            recording_type: 'audio_only',
                            status: 'completed',
                          },
                          {
                            download_url:
                              'https://api.zoom.us/recording/download/cc33ekldfdjfhf3-aaaaa',
                            file_type: 'TIMELINE',
                            meeting_id: 'gkABCDEnCkPuA==',
                            recording_end: '2019-08-29T21:55:24Z',
                            recording_start: '2019-08-29T21:54:55Z',
                          },
                          {
                            download_url: 'https://api.zoom.us/recording/download/abcdkjfhdhfdhfj',
                            file_size: 37285,
                            file_type: 'MP4',
                            id: '96119b=kdfhf791',
                            meeting_id: 'gkABCDEnCkPuA==',
                            play_url: 'https://api.zoom.us/recording/play/abcdkjfhdhfdhfj',
                            recording_end: '2019-08-29T21:55:24Z',
                            recording_start: '2019-08-29T21:54:55Z',
                            recording_type: 'shared_screen_with_speaker_view',
                            status: 'completed',
                          },
                        ],
                        share_url:
                          'https://api.zoom.us/recording/share/IABCDJDKDJEEEEEk_GwfdggdgkTziMw',
                        start_time: '2019-08-29T21:54:49Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'MyTestPollMeeting',
                        total_size: 47383,
                        type: 2,
                        uuid: 'gkABCDEnCkPuA==',
                      },
                    ],
                    next_page_token: '',
                    page_count: 1,
                    page_size: 30,
                    to: '2019-09-15',
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                type(
                  type(
                    type({
                      'from?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('Start Date.'),
                      'to?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('End Date.'),
                    }).describe('DateTime Object.'),
                  ).and(
                    type({
                      'next_page_token?': type('string').describe(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                      'page_count?': type('number.integer').describe(
                        'The number of pages returned for the request made.',
                      ),
                      'page_size?': type('number.integer <= 300').describe(
                        'The number of records returned within a single API call.',
                      ),
                      'total_records?': type('number.integer').describe(
                        'The number of all records available across pages.',
                      ),
                    }).describe('Pagination object.'),
                  ),
                )
                  .and(
                    type({
                      'meetings?': type(
                        type(
                          type({
                            'account_id?': type('string').describe(
                              'Unique Identifier of the user account.',
                            ),
                            'duration?': type('number.integer').describe('Meeting duration.'),
                            'host_id?': type('string').describe(
                              'ID of the user set as host of meeting.',
                            ),
                            'id?': type('string').describe(
                              'Meeting ID - also known as the meeting number.',
                            ),
                            'recording_count?': type('string').describe(
                              'Number of recording files returned in the response of this API call.',
                            ),
                            'start_time?': type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('The time at which the meeting started.'),
                            'topic?': type('string').describe('Meeting topic.'),
                            'total_size?': type('string').describe('Total size of the recording.'),
                            'type?': type('string').describe(
                              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                            ),
                            'uuid?': type('string').describe(
                              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                            ),
                          }),
                        )
                          .and(
                            type({
                              'recording_files?': type(
                                type({
                                  'deleted_time?': type('string').describe(
                                    'The time at which recording was deleted. Returned in the response only for trash query.',
                                  ),
                                  'download_url?': type('string').describe(
                                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                  ),
                                  'file_size?': type('number').describe('The recording file size.'),
                                  'file_type?': type('string').describe(
                                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                  ),
                                  'id?': type('string').describe(
                                    'The recording file ID. Included in the response of general query.',
                                  ),
                                  'meeting_id?': type('string').describe('The meeting ID. '),
                                  'play_url?': type('string').describe(
                                    'The URL using which a recording file can be played.',
                                  ),
                                  'recording_end?': type('string').describe(
                                    'The recording end time. Response in general query.',
                                  ),
                                  'recording_start?': type('string').describe(
                                    'The recording start time.',
                                  ),
                                  'recording_type?': type('string').describe(
                                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                  ),
                                  'status?': type("'completed'").describe('The recording status.'),
                                }).describe('Recording file object.'),
                              )
                                .array()
                                .describe('List of recording file.'),
                            }).describe('List of recording file.'),
                          )
                          .describe('The recording meeting object.'),
                      )
                        .array()
                        .describe('List of recordings.'),
                    }),
                  )
                  .describe('List of recordings.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type(
                    type({
                      'from?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('Start Date.'),
                      'to?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('End Date.'),
                    }).describe('DateTime Object.'),
                  ).and(
                    type({
                      'next_page_token?': type('string').describe(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                      'page_count?': type('number.integer').describe(
                        'The number of pages returned for the request made.',
                      ),
                      'page_size?': type('number.integer <= 300').describe(
                        'The number of records returned within a single API call.',
                      ),
                      'total_records?': type('number.integer').describe(
                        'The number of all records available across pages.',
                      ),
                    }).describe('Pagination object.'),
                  ),
                )
                  .and(
                    type({
                      'meetings?': type(
                        type(
                          type({
                            'account_id?': type('string').describe(
                              'Unique Identifier of the user account.',
                            ),
                            'duration?': type('number.integer').describe('Meeting duration.'),
                            'host_id?': type('string').describe(
                              'ID of the user set as host of meeting.',
                            ),
                            'id?': type('string').describe(
                              'Meeting ID - also known as the meeting number.',
                            ),
                            'recording_count?': type('string').describe(
                              'Number of recording files returned in the response of this API call.',
                            ),
                            'start_time?': type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('The time at which the meeting started.'),
                            'topic?': type('string').describe('Meeting topic.'),
                            'total_size?': type('string').describe('Total size of the recording.'),
                            'type?': type('string').describe(
                              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                            ),
                            'uuid?': type('string').describe(
                              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                            ),
                          }),
                        )
                          .and(
                            type({
                              'recording_files?': type(
                                type({
                                  'deleted_time?': type('string').describe(
                                    'The time at which recording was deleted. Returned in the response only for trash query.',
                                  ),
                                  'download_url?': type('string').describe(
                                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                  ),
                                  'file_size?': type('number').describe('The recording file size.'),
                                  'file_type?': type('string').describe(
                                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                  ),
                                  'id?': type('string').describe(
                                    'The recording file ID. Included in the response of general query.',
                                  ),
                                  'meeting_id?': type('string').describe('The meeting ID. '),
                                  'play_url?': type('string').describe(
                                    'The URL using which a recording file can be played.',
                                  ),
                                  'recording_end?': type('string').describe(
                                    'The recording end time. Response in general query.',
                                  ),
                                  'recording_start?': type('string').describe(
                                    'The recording start time.',
                                  ),
                                  'recording_type?': type('string').describe(
                                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                  ),
                                  'status?': type("'completed'").describe('The recording status.'),
                                }).describe('Recording file object.'),
                              )
                                .array()
                                .describe('List of recording file.'),
                            }).describe('List of recording file.'),
                          )
                          .describe('The recording meeting object.'),
                      )
                        .array()
                        .describe('List of recordings.'),
                    }),
                  )
                  .describe('List of recordings.'),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of recording objects returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List all recordings',
      tags: ['Cloud Recording'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'mc?': 'string',
        'trash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'trash_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/schedulers',
    describeRoute({
      description:
        'List all the schedulers of a user. Schedulers in this context are the users for whom the current user can schedule meetings for.\n\nFor instance, if the current user (i.e., the user whose userId was passed in the path parameter of this API call) is user A, the response of this API will contain a list of user(s), for whom user A can schedule and manage meetings. User A is the assistant of these users and thus has scheduling privilege for these user(s). \n\n**Prerequisites**:\n* Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:read:admin` `user:read`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'userSchedulers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schedulers: [
                      { email: 'sjfgduyfghdfg@myemail.dshdgshfd', id: 'abXXXsfsidfhjdsfhd768944' },
                      { email: 'sdhfefghdfg@myemail.dshdgshfd', id: 'abXXbbbbioepur8944' },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'schedulers?': type(
                    type({
                      'email?': type('string').describe('Email address of the scheduler.'),
                      'id?': type('string').describe(
                        'Unique Identifier (User ID) of the Scheduler.',
                      ),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('PMI of the meeting host in long (int64) format.'),
                    }),
                  )
                    .array()
                    .describe('List of users for whom the current user can schedule meetings.'),
                }).describe("List of user's schedulers."),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'schedulers?': type(
                    type({
                      'email?': type('string').describe('Email address of the scheduler.'),
                      'id?': type('string').describe(
                        'Unique Identifier (User ID) of the Scheduler.',
                      ),
                      'pmi?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('PMI of the meeting host in long (int64) format.'),
                    }),
                  )
                    .array()
                    .describe('List of users for whom the current user can schedule meetings.'),
                }).describe("List of user's schedulers."),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>Successfully listed all schedulers of the user.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List user schedulers',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/schedulers',
    describeRoute({
      description:
        "Delete all of a user's schedulers. Schedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of any user. \n\n**Prerequisite**: Current user (assistant) must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userSchedulersDelete',
      responses: {
        '204': {
          content: { 'application/json': { examples: { response: { value: '' } } } },
          description: '**HTTP Status Code:** `204`<br> All schedulers deleted.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete user schedulers',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/schedulers/:schedulerId',
    describeRoute({
      description:
        'Delete a Scheduler.\n\nSchedulers are users on whose behalf the current user (assistant) can schedule meetings for. By calling this API, the current user will no longer be a scheduling assistant of this scheduler. \n\n**Prerequisite**: Current user must be under the same account as the scheduler.<br>\n**Scopes**: `user:write:admin` `user:write`\n \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'userSchedulerDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nScheduler deleted.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a scheduler',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string', schedulerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/settings',
    describeRoute({
      description:
        "Retrieve a user's settings.<br><br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email_notification: {
                      alternative_host_reminder: false,
                      cancel_meeting_reminder: false,
                      jbh_reminder: false,
                      schedule_for_reminder: false,
                    },
                    feature: {
                      cn_meeting: true,
                      in_meeting: false,
                      large_meeting: false,
                      meeting_capacity: 100,
                      webinar: false,
                      zoom_phone: false,
                    },
                    in_meeting: {
                      allow_live_streaming: false,
                      annotation: true,
                      attendee_on_hold: false,
                      auto_saving_chat: false,
                      breakout_room: false,
                      chat: true,
                      closed_caption: true,
                      co_host: false,
                      custom_data_center_regions: true,
                      data_center_regions: ['AU', 'CN', 'EU', 'HK', 'LA', 'TY', 'US'],
                      e2e_encryption: false,
                      entry_exit_chime: 'all',
                      far_end_camera_control: false,
                      feedback: true,
                      group_hd: false,
                      non_verbal_feedback: false,
                      polling: true,
                      private_chat: true,
                      record_play_voice: false,
                      remote_control: true,
                      remote_support: false,
                      show_meeting_control_toolbar: false,
                      virtual_background: true,
                      waiting_room: false,
                    },
                    recording: {
                      auto_delete_cmr: false,
                      auto_recording: 'none',
                      cloud_recording: true,
                      local_recording: true,
                      record_audio_file: true,
                      record_gallery_view: false,
                      record_speaker_view: true,
                      recording_audio_transcript: true,
                      recording_password_requirement: {
                        have_letter: true,
                        have_number: true,
                        have_special_character: true,
                        length: 8,
                        only_allow_numeric: false,
                      },
                      save_chat_text: true,
                      show_timestamp: false,
                    },
                    schedule_meeting: {
                      audio_type: 'both',
                      embed_password_in_join_link: false,
                      force_pmi_jbh_password: true,
                      host_video: true,
                      join_before_host: false,
                      meeting_password_requirement: {
                        have_letter: true,
                        have_number: false,
                        have_special_character: false,
                        length: 6,
                        only_allow_numeric: false,
                      },
                      not_store_meeting_topic: false,
                      participants_video: false,
                      pmi_password: '98654',
                      pstn_password_protected: false,
                      require_password_for_pmi_meetings: 'all',
                      require_password_for_scheduling_new_meetings: false,
                      use_pmi_for_instant_meetings: true,
                      use_pmi_for_scheduled_meetings: false,
                    },
                    telephony: {
                      audio_conference_info: '',
                      show_international_numbers_link: false,
                      third_party_audio: false,
                    },
                    tsp: {
                      call_out: true,
                      call_out_countries: ['USA'],
                      show_international_numbers_link: false,
                    },
                  },
                },
              },
              schema: resolver(
                type(
                  type(
                    type({
                      'email_notification?': type({
                        'alternative_host_reminder?': type('boolean').describe(
                          'When an alternative host is set or removed from a meeting.',
                        ),
                        'cancel_meeting_reminder?': type('boolean').describe(
                          'When a meeting is cancelled.',
                        ),
                        'jbh_reminder?': type('boolean').describe(
                          'When attendees join meeting before host.',
                        ),
                        'schedule_for_reminder?': type('boolean').describe(
                          'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                        ),
                      }).describe(''),
                      'feature?': type({
                        'cn_meeting?': type('boolean').describe('Host meeting in China.'),
                        'in_meeting?': type('boolean').describe('Host meeting in India.'),
                        'large_meeting?': type('boolean').describe('Large meeting feature.'),
                        'large_meeting_capacity?': type('number.integer').describe(
                          'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
                        ),
                        'meeting_capacity?': type('number.integer').describe(
                          'User’s meeting capacity.',
                        ),
                        'webinar?': type('boolean').describe('Webinar feature.'),
                        'webinar_capacity?': type('number.integer').describe(
                          'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
                        ),
                        'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
                      }).describe(''),
                      'in_meeting?': type({
                        'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
                        'annotation?': type('boolean').describe(
                          'Allow participants to use annotation tools.',
                        ),
                        'attendee_on_hold?': type('boolean').describe(
                          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        ),
                        'auto_saving_chat?': type('boolean').describe(
                          'Auto save all in-meeting chats.',
                        ),
                        'breakout_room?': type('boolean').describe(
                          'Allow host to split meeting participants into separate breakout rooms.',
                        ),
                        'chat?': type('boolean').describe(
                          'Enable chat during meeting for all participants.',
                        ),
                        'closed_caption?': type('boolean').describe('Enable closed captions.'),
                        'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
                        'custom_data_center_regions?': type('boolean').describe(
                          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                        ),
                        'custom_live_streaming_service?': type('boolean').describe(
                          'Allow custom live streaming.',
                        ),
                        'custom_service_instructions?': type('string').describe(
                          'Custom service instructions.',
                        ),
                        'data_center_regions?': type(
                          "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
                        ).describe(
                          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                        ),
                        'e2e_encryption?': type('boolean').describe(
                          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                        ),
                        'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                        ),
                        'far_end_camera_control?': type('boolean').describe(
                          'Allow another user to take control of the camera.',
                        ),
                        'feedback?': type('boolean').describe(
                          'Enable option to send feedback to Zoom at the end of the meeting.',
                        ),
                        'file_transfer?': type('boolean').describe(
                          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                        ),
                        'group_hd?': type('boolean').describe('Enable group HD video.'),
                        'non_verbal_feedback?': type('boolean').describe(
                          'Enable non-verbal feedback through screens.',
                        ),
                        'polling?': type('boolean').describe('Add polls to the meeting controls.'),
                        'private_chat?': type('boolean').describe(
                          'Enable 1:1 private chat between participants during meetings.',
                        ),
                        'record_play_voice?': type('boolean').describe(
                          'Record and play their own voice.',
                        ),
                        'remote_control?': type('boolean').describe(
                          'Enable remote control during screensharing.',
                        ),
                        'remote_support?': type('boolean').describe(
                          'Allow host to provide 1:1 remote support to a participant.',
                        ),
                        'request_permission_to_unmute?': type('boolean').describe(
                          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                        ),
                        'screen_sharing?': type('boolean').describe(
                          'Allow host and participants to share their screen or content during meetings\n',
                        ),
                        'share_dual_camera?': type('boolean').describe(
                          'Share dual camera (deprecated).',
                        ),
                        'show_meeting_control_toolbar?': type('boolean').describe(
                          'Always show meeting controls during a meeting.',
                        ),
                        'virtual_background?': type('boolean').describe(
                          'Enable virtual background.',
                        ),
                        'virtual_background_settings?': type({
                          'allow_upload_custom?': type('boolean').describe(
                            'Allow user to upload custom backgrounds.',
                          ),
                          'allow_videos?': type('boolean').describe(
                            'Allow use of videos for virtual backgrounds.',
                          ),
                          'enable?': type('boolean').describe('Enable virtual background.'),
                          'files?': type(
                            type({
                              'id?': type('string').describe('Unique identifier of the file.'),
                              'is_default?': type('boolean').describe(
                                'Indicates whether or not this file is the default virtual background file.',
                              ),
                              'name?': type('string').describe('File name.'),
                              'size?': type('string').describe('File size.'),
                              'type?': type('string').describe('File type.'),
                            }),
                          ).array(),
                        }).describe('Settings to manage virtual background.'),
                        'waiting_room?': type('boolean').describe(
                          'Enable Waiting room - if enabled, attendees can only join after host approves.',
                        ),
                        'who_can_share_screen?': type("'host' | 'all'").describe(
                          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                        ),
                        'who_can_share_screen_when_someone_is_sharing?': type(
                          "'host' | 'all'",
                        ).describe(
                          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                        ),
                        'workplace_by_facebook?': type('boolean').describe(
                          'Allow livestreaming by host through Workplace by Facebook.',
                        ),
                      }).describe(''),
                      'profile?': type({
                        'recording_storage_location?': type({
                          'allowed_values?': type('string[]').describe(
                            'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                          ),
                          'value?': type('string').describe('Abbreviated country code.'),
                        }),
                      }),
                      'recording?': type({
                        'ask_host_to_confirm_disclaimer?': type('boolean').describe(
                          'Ask host to confirm the disclaimer.',
                        ),
                        'ask_participants_to_consent_disclaimer?': type('boolean').describe(
                          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                        ),
                        'auto_delete_cmr?': type('boolean').describe(
                          'Auto delete cloud recordings.',
                        ),
                        'auto_delete_cmr_days?': type(
                          'number.integer >= 1 & number.integer <= 60',
                        ).describe('A specified number of days of auto delete cloud recordings.'),
                        'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                        ),
                        'cloud_recording?': type('boolean').describe('Cloud recording.'),
                        'host_pause_stop_recording?': type('boolean').describe(
                          'Host can pause/stop the auto recording in the cloud.',
                        ),
                        'ip_address_access_control?': type({
                          'enable?': type('boolean').describe(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                          'ip_addresses_or_ranges?': type('string').describe(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        }).describe(
                          'Setting to allow cloud recording access only from specific IP address ranges.\n',
                        ),
                        'local_recording?': type('boolean').describe('Local recording.'),
                        'record_audio_file?': type('boolean').describe(
                          'Record an audio only file.',
                        ),
                        'record_gallery_view?': type('boolean').describe(
                          'Record the gallery view.',
                        ),
                        'record_speaker_view?': type('boolean').describe(
                          'Record the active speaker view.',
                        ),
                        'recording_audio_transcript?':
                          type('boolean').describe('Audio transcript.'),
                        'recording_disclaimer?': type('boolean').describe(
                          'Show a disclaimer to participants before a recording starts\n',
                        ),
                        'recording_password_requirement?': type({
                          'have_letter?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                          ),
                          'have_number?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                          ),
                          'have_special_character?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                          ),
                          'length?': type('number.integer <= 10').describe(
                            'Minimum required length for the passcode.',
                          ),
                          'only_allow_numeric?': type('boolean').describe(
                            'Indicates whether or not passcode must contain only numeric characters.',
                          ),
                        }).describe(
                          'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                        ),
                        'save_chat_text?': type('boolean').describe(
                          'Save chat text from the meeting.',
                        ),
                        'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
                      }).describe(''),
                      'schedule_meeting?': type({
                        'audio_type?': type(
                          "'both' | 'telephony' | 'voip' | 'thirdParty'",
                        ).describe(
                          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                        ),
                        'default_password_for_scheduled_meetings?': type('string').describe(
                          'Passcode for already scheduled meetings\n',
                        ),
                        'embed_password_in_join_link?': type('boolean').describe(
                          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                        ),
                        'force_pmi_jbh_password?': type('boolean').describe(
                          'Require a passcode for personal meetings if attendees can join before host.',
                        ),
                        'host_video?': type('boolean').describe(
                          'Start meetings with host video on.',
                        ),
                        'join_before_host?': type('boolean').describe(
                          'Join the meeting before host arrives.',
                        ),
                        'meeting_password_requirement?': type({
                          'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                          'have_letter?': type('boolean').describe(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                          'have_number?': type('boolean').describe(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                          'have_special_character?': type('boolean').describe(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                          'have_upper_and_lower_characters?': type('boolean').describe(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                          'length?': type('number.integer').describe(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                          'only_allow_numeric?': type('boolean').describe(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                          'weak_enhance_detection?': type('boolean').describe(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        }).describe(
                          'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                        ),
                        'participants_video?': type('boolean').describe(
                          'Start meetings with participants video on.',
                        ),
                        'personal_meeting?': type('boolean').describe(
                          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                        ),
                        'pmi_password?': type('string').describe('PMI passcode\n'),
                        'pstn_password_protected?': type('boolean').describe(
                          'Generate and require passcode for participants joining by phone.',
                        ),
                        'require_password_for_instant_meetings?': type('boolean').describe(
                          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'require_password_for_pmi_meetings?': type(
                          "'jbh_only' | 'all' | 'none'",
                        ).describe(
                          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'require_password_for_scheduled_meetings?': type('boolean').describe(
                          'Require a passcode for meetings which have already been scheduled\n',
                        ),
                        'require_password_for_scheduling_new_meetings?': type('boolean').describe(
                          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'use_pmi_for_instant_meetings?': type('boolean').describe(
                          'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                        ),
                        'use_pmi_for_scheduled_meetings?': type('boolean').describe(
                          'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                        ),
                      }).describe(''),
                      'telephony?': type({
                        'audio_conference_info?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
                          )
                          .describe('Third party audio conference info.'),
                        'show_international_numbers_link?': type('boolean').describe(
                          'Show the international numbers link on the invitation email.',
                        ),
                        'telephony_regions?': type({
                          'allowed_values?': type('string[]').describe(
                            'Telephony region options provided by Zoom to select from.',
                          ),
                          'selection_values?': type('string[]').describe(
                            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                          ),
                        }).describe(
                          'Indicates where most of the participants call into or call from duriing a meeting.',
                        ),
                        'third_party_audio?': type('boolean').describe(
                          'Third party audio conference.',
                        ),
                      }),
                      'tsp?': type({
                        'call_out?': type('boolean').describe('Call Out'),
                        'call_out_countries?': type('unknown[]').describe(
                          'Call Out Countries/Regions',
                        ),
                        'show_international_numbers_link?': type('boolean').describe(
                          'Show international numbers link on the invitation email',
                        ),
                      }).describe('Account Settings: TSP.'),
                    }),
                  ).or(
                    type(
                      type({
                        'authentication_options?': type(
                          type({
                            'default_option?': type('boolean').describe(
                              'Authentication default option',
                            ),
                            'domains?': type('string').describe('Authentication domains'),
                            'id?': type('string').describe('Authentication id'),
                            'name?': type('string').describe('Authentication name'),
                            'type?': type(
                              "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                            ).describe(
                              ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                            ),
                            'visible?': type('boolean').describe('Authentication visible'),
                          }),
                        )
                          .array()
                          .describe('Meeting Authentication Options'),
                        'meeting_authentication?': type('boolean').describe(
                          'Only authenticated users can join meetings',
                        ),
                      }),
                    ).or(
                      type({
                        'authentication_options?': type(
                          type({
                            'default_option?': type('boolean').describe(
                              'Authentication default option',
                            ),
                            'domains?': type('string').describe('Authentication domians'),
                            'id?': type('string').describe('Authentication id'),
                            'name?': type('string').describe('Authentication name'),
                            'type?': type(
                              "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                            ).describe('Authentication type'),
                            'visible?': type('boolean').describe('Authentication visible'),
                          }),
                        )
                          .array()
                          .describe('Authentication Options'),
                        'recording_authentication?': type('boolean').describe(
                          'Only authenticated users can view cloud recordings',
                        ),
                      }),
                    ),
                  ),
                ).or(
                  type({
                    'meeting_security?': type({
                      'auto_security?': type('boolean').describe(
                        '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                      ),
                      'embed_password_in_join_link?': type('boolean').describe(
                        'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                      ),
                      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      ),
                      'end_to_end_encrypted_meetings?': type('boolean').describe(
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                      ),
                      'meeting_password?': type('boolean').describe(
                        'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                      ),
                      'meeting_password_requirement?': type({
                        'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                        'have_letter?': type('boolean').describe(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                        'have_number?': type('boolean').describe(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                        'have_special_character?': type('boolean').describe(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                        'have_upper_and_lower_characters?': type('boolean').describe(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                        'length?': type('number.integer').describe(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                        'only_allow_numeric?': type('boolean').describe(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                        'weak_enhance_detection?': type('boolean').describe(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      }).describe(
                        'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                      ),
                      'phone_password?': type('boolean').describe(
                        'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                      ),
                      'pmi_password?': type('boolean').describe(
                        'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                      ),
                      'require_password_for_scheduled_meeting?': type('boolean').describe(
                        'Require a passcode for meetings which have already been scheduled.\n',
                      ),
                      'require_password_for_scheduled_webinar?': type('boolean').describe(
                        'Require a passcode for webinars which have already been scheduled.\n',
                      ),
                      'waiting_room?': type('boolean').describe(
                        'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                      ),
                      'waiting_room_settings?': type({
                        'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                        'users_who_can_admit_participants_from_waiting_room?': type(
                          'number.integer',
                        ).describe(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                        'whitelisted_domains_for_waiting_room?': type('string').describe(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      }).describe('Specify the settings to be applied if waiting room is enabled.'),
                      'webinar_password?': type('boolean').describe(
                        'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                      ),
                    }),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type(
                    type({
                      'email_notification?': type({
                        'alternative_host_reminder?': type('boolean').describe(
                          'When an alternative host is set or removed from a meeting.',
                        ),
                        'cancel_meeting_reminder?': type('boolean').describe(
                          'When a meeting is cancelled.',
                        ),
                        'jbh_reminder?': type('boolean').describe(
                          'When attendees join meeting before host.',
                        ),
                        'schedule_for_reminder?': type('boolean').describe(
                          'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                        ),
                      }).describe(''),
                      'feature?': type({
                        'cn_meeting?': type('boolean').describe('Host meeting in China.'),
                        'in_meeting?': type('boolean').describe('Host meeting in India.'),
                        'large_meeting?': type('boolean').describe('Large meeting feature.'),
                        'large_meeting_capacity?': type('number.integer').describe(
                          'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
                        ),
                        'meeting_capacity?': type('number.integer').describe(
                          'User’s meeting capacity.',
                        ),
                        'webinar?': type('boolean').describe('Webinar feature.'),
                        'webinar_capacity?': type('number.integer').describe(
                          'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
                        ),
                        'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
                      }).describe(''),
                      'in_meeting?': type({
                        'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
                        'annotation?': type('boolean').describe(
                          'Allow participants to use annotation tools.',
                        ),
                        'attendee_on_hold?': type('boolean').describe(
                          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        ),
                        'auto_saving_chat?': type('boolean').describe(
                          'Auto save all in-meeting chats.',
                        ),
                        'breakout_room?': type('boolean').describe(
                          'Allow host to split meeting participants into separate breakout rooms.',
                        ),
                        'chat?': type('boolean').describe(
                          'Enable chat during meeting for all participants.',
                        ),
                        'closed_caption?': type('boolean').describe('Enable closed captions.'),
                        'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
                        'custom_data_center_regions?': type('boolean').describe(
                          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                        ),
                        'custom_live_streaming_service?': type('boolean').describe(
                          'Allow custom live streaming.',
                        ),
                        'custom_service_instructions?': type('string').describe(
                          'Custom service instructions.',
                        ),
                        'data_center_regions?': type(
                          "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
                        ).describe(
                          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                        ),
                        'e2e_encryption?': type('boolean').describe(
                          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                        ),
                        'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                        ),
                        'far_end_camera_control?': type('boolean').describe(
                          'Allow another user to take control of the camera.',
                        ),
                        'feedback?': type('boolean').describe(
                          'Enable option to send feedback to Zoom at the end of the meeting.',
                        ),
                        'file_transfer?': type('boolean').describe(
                          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                        ),
                        'group_hd?': type('boolean').describe('Enable group HD video.'),
                        'non_verbal_feedback?': type('boolean').describe(
                          'Enable non-verbal feedback through screens.',
                        ),
                        'polling?': type('boolean').describe('Add polls to the meeting controls.'),
                        'private_chat?': type('boolean').describe(
                          'Enable 1:1 private chat between participants during meetings.',
                        ),
                        'record_play_voice?': type('boolean').describe(
                          'Record and play their own voice.',
                        ),
                        'remote_control?': type('boolean').describe(
                          'Enable remote control during screensharing.',
                        ),
                        'remote_support?': type('boolean').describe(
                          'Allow host to provide 1:1 remote support to a participant.',
                        ),
                        'request_permission_to_unmute?': type('boolean').describe(
                          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                        ),
                        'screen_sharing?': type('boolean').describe(
                          'Allow host and participants to share their screen or content during meetings\n',
                        ),
                        'share_dual_camera?': type('boolean').describe(
                          'Share dual camera (deprecated).',
                        ),
                        'show_meeting_control_toolbar?': type('boolean').describe(
                          'Always show meeting controls during a meeting.',
                        ),
                        'virtual_background?': type('boolean').describe(
                          'Enable virtual background.',
                        ),
                        'virtual_background_settings?': type({
                          'allow_upload_custom?': type('boolean').describe(
                            'Allow user to upload custom backgrounds.',
                          ),
                          'allow_videos?': type('boolean').describe(
                            'Allow use of videos for virtual backgrounds.',
                          ),
                          'enable?': type('boolean').describe('Enable virtual background.'),
                          'files?': type(
                            type({
                              'id?': type('string').describe('Unique identifier of the file.'),
                              'is_default?': type('boolean').describe(
                                'Indicates whether or not this file is the default virtual background file.',
                              ),
                              'name?': type('string').describe('File name.'),
                              'size?': type('string').describe('File size.'),
                              'type?': type('string').describe('File type.'),
                            }),
                          ).array(),
                        }).describe('Settings to manage virtual background.'),
                        'waiting_room?': type('boolean').describe(
                          'Enable Waiting room - if enabled, attendees can only join after host approves.',
                        ),
                        'who_can_share_screen?': type("'host' | 'all'").describe(
                          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                        ),
                        'who_can_share_screen_when_someone_is_sharing?': type(
                          "'host' | 'all'",
                        ).describe(
                          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                        ),
                        'workplace_by_facebook?': type('boolean').describe(
                          'Allow livestreaming by host through Workplace by Facebook.',
                        ),
                      }).describe(''),
                      'profile?': type({
                        'recording_storage_location?': type({
                          'allowed_values?': type('string[]').describe(
                            'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                          ),
                          'value?': type('string').describe('Abbreviated country code.'),
                        }),
                      }),
                      'recording?': type({
                        'ask_host_to_confirm_disclaimer?': type('boolean').describe(
                          'Ask host to confirm the disclaimer.',
                        ),
                        'ask_participants_to_consent_disclaimer?': type('boolean').describe(
                          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                        ),
                        'auto_delete_cmr?': type('boolean').describe(
                          'Auto delete cloud recordings.',
                        ),
                        'auto_delete_cmr_days?': type(
                          'number.integer >= 1 & number.integer <= 60',
                        ).describe('A specified number of days of auto delete cloud recordings.'),
                        'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                        ),
                        'cloud_recording?': type('boolean').describe('Cloud recording.'),
                        'host_pause_stop_recording?': type('boolean').describe(
                          'Host can pause/stop the auto recording in the cloud.',
                        ),
                        'ip_address_access_control?': type({
                          'enable?': type('boolean').describe(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                          'ip_addresses_or_ranges?': type('string').describe(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        }).describe(
                          'Setting to allow cloud recording access only from specific IP address ranges.\n',
                        ),
                        'local_recording?': type('boolean').describe('Local recording.'),
                        'record_audio_file?': type('boolean').describe(
                          'Record an audio only file.',
                        ),
                        'record_gallery_view?': type('boolean').describe(
                          'Record the gallery view.',
                        ),
                        'record_speaker_view?': type('boolean').describe(
                          'Record the active speaker view.',
                        ),
                        'recording_audio_transcript?':
                          type('boolean').describe('Audio transcript.'),
                        'recording_disclaimer?': type('boolean').describe(
                          'Show a disclaimer to participants before a recording starts\n',
                        ),
                        'recording_password_requirement?': type({
                          'have_letter?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                          ),
                          'have_number?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                          ),
                          'have_special_character?': type('boolean').describe(
                            'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                          ),
                          'length?': type('number.integer <= 10').describe(
                            'Minimum required length for the passcode.',
                          ),
                          'only_allow_numeric?': type('boolean').describe(
                            'Indicates whether or not passcode must contain only numeric characters.',
                          ),
                        }).describe(
                          'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                        ),
                        'save_chat_text?': type('boolean').describe(
                          'Save chat text from the meeting.',
                        ),
                        'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
                      }).describe(''),
                      'schedule_meeting?': type({
                        'audio_type?': type(
                          "'both' | 'telephony' | 'voip' | 'thirdParty'",
                        ).describe(
                          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                        ),
                        'default_password_for_scheduled_meetings?': type('string').describe(
                          'Passcode for already scheduled meetings\n',
                        ),
                        'embed_password_in_join_link?': type('boolean').describe(
                          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                        ),
                        'force_pmi_jbh_password?': type('boolean').describe(
                          'Require a passcode for personal meetings if attendees can join before host.',
                        ),
                        'host_video?': type('boolean').describe(
                          'Start meetings with host video on.',
                        ),
                        'join_before_host?': type('boolean').describe(
                          'Join the meeting before host arrives.',
                        ),
                        'meeting_password_requirement?': type({
                          'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                          'have_letter?': type('boolean').describe(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                          'have_number?': type('boolean').describe(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                          'have_special_character?': type('boolean').describe(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                          'have_upper_and_lower_characters?': type('boolean').describe(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                          'length?': type('number.integer').describe(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                          'only_allow_numeric?': type('boolean').describe(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                          'weak_enhance_detection?': type('boolean').describe(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        }).describe(
                          'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                        ),
                        'participants_video?': type('boolean').describe(
                          'Start meetings with participants video on.',
                        ),
                        'personal_meeting?': type('boolean').describe(
                          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                        ),
                        'pmi_password?': type('string').describe('PMI passcode\n'),
                        'pstn_password_protected?': type('boolean').describe(
                          'Generate and require passcode for participants joining by phone.',
                        ),
                        'require_password_for_instant_meetings?': type('boolean').describe(
                          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'require_password_for_pmi_meetings?': type(
                          "'jbh_only' | 'all' | 'none'",
                        ).describe(
                          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'require_password_for_scheduled_meetings?': type('boolean').describe(
                          'Require a passcode for meetings which have already been scheduled\n',
                        ),
                        'require_password_for_scheduling_new_meetings?': type('boolean').describe(
                          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                        ),
                        'use_pmi_for_instant_meetings?': type('boolean').describe(
                          'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                        ),
                        'use_pmi_for_scheduled_meetings?': type('boolean').describe(
                          'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                        ),
                      }).describe(''),
                      'telephony?': type({
                        'audio_conference_info?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
                          )
                          .describe('Third party audio conference info.'),
                        'show_international_numbers_link?': type('boolean').describe(
                          'Show the international numbers link on the invitation email.',
                        ),
                        'telephony_regions?': type({
                          'allowed_values?': type('string[]').describe(
                            'Telephony region options provided by Zoom to select from.',
                          ),
                          'selection_values?': type('string[]').describe(
                            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                          ),
                        }).describe(
                          'Indicates where most of the participants call into or call from duriing a meeting.',
                        ),
                        'third_party_audio?': type('boolean').describe(
                          'Third party audio conference.',
                        ),
                      }),
                      'tsp?': type({
                        'call_out?': type('boolean').describe('Call Out'),
                        'call_out_countries?': type('unknown[]').describe(
                          'Call Out Countries/Regions',
                        ),
                        'show_international_numbers_link?': type('boolean').describe(
                          'Show international numbers link on the invitation email',
                        ),
                      }).describe('Account Settings: TSP.'),
                    }),
                  ).or(
                    type(
                      type({
                        'authentication_options?': type(
                          type({
                            'default_option?': type('boolean').describe(
                              'Authentication default option',
                            ),
                            'domains?': type('string').describe('Authentication domains'),
                            'id?': type('string').describe('Authentication id'),
                            'name?': type('string').describe('Authentication name'),
                            'type?': type(
                              "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                            ).describe(
                              ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                            ),
                            'visible?': type('boolean').describe('Authentication visible'),
                          }),
                        )
                          .array()
                          .describe('Meeting Authentication Options'),
                        'meeting_authentication?': type('boolean').describe(
                          'Only authenticated users can join meetings',
                        ),
                      }),
                    ).or(
                      type({
                        'authentication_options?': type(
                          type({
                            'default_option?': type('boolean').describe(
                              'Authentication default option',
                            ),
                            'domains?': type('string').describe('Authentication domians'),
                            'id?': type('string').describe('Authentication id'),
                            'name?': type('string').describe('Authentication name'),
                            'type?': type(
                              "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                            ).describe('Authentication type'),
                            'visible?': type('boolean').describe('Authentication visible'),
                          }),
                        )
                          .array()
                          .describe('Authentication Options'),
                        'recording_authentication?': type('boolean').describe(
                          'Only authenticated users can view cloud recordings',
                        ),
                      }),
                    ),
                  ),
                ).or(
                  type({
                    'meeting_security?': type({
                      'auto_security?': type('boolean').describe(
                        '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                      ),
                      'embed_password_in_join_link?': type('boolean').describe(
                        'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                      ),
                      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                      ),
                      'end_to_end_encrypted_meetings?': type('boolean').describe(
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                      ),
                      'meeting_password?': type('boolean').describe(
                        'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                      ),
                      'meeting_password_requirement?': type({
                        'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                        'have_letter?': type('boolean').describe(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                        'have_number?': type('boolean').describe(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                        'have_special_character?': type('boolean').describe(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                        'have_upper_and_lower_characters?': type('boolean').describe(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                        'length?': type('number.integer').describe(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                        'only_allow_numeric?': type('boolean').describe(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                        'weak_enhance_detection?': type('boolean').describe(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      }).describe(
                        'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                      ),
                      'phone_password?': type('boolean').describe(
                        'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                      ),
                      'pmi_password?': type('boolean').describe(
                        'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                      ),
                      'require_password_for_scheduled_meeting?': type('boolean').describe(
                        'Require a passcode for meetings which have already been scheduled.\n',
                      ),
                      'require_password_for_scheduled_webinar?': type('boolean').describe(
                        'Require a passcode for webinars which have already been scheduled.\n',
                      ),
                      'waiting_room?': type('boolean').describe(
                        'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                      ),
                      'waiting_room_settings?': type({
                        'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                        'users_who_can_admit_participants_from_waiting_room?': type(
                          'number.integer',
                        ).describe(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                        'whitelisted_domains_for_waiting_room?': type('string').describe(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      }).describe('Specify the settings to be applied if waiting room is enabled.'),
                      'webinar_password?': type('boolean').describe(
                        'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser settings returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `1120`<br>\nA valid invitation to join the Zoom account was not found for this user. <br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get user settings',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'login_type?': "'0' | '1' | '99' | '100' | '101'",
        'option?': "'meeting_authentication' | 'recording_authentication'",
        'custom_query_fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/settings',
    describeRoute({
      description:
        "Update a user's settings.<br><br>\n**Scopes:** `user:write:admin` `user:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'userSettingsUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `200`<br>\nUser settings updated' },
        '400': {
          description:
            "**HTTP Status Code:** `400` **Bad Request** <br><br>\n**Error Code:** `1108`<br> Only Licensed or On-prem users can enable the large meeting feature.<br><br>\n**Error Code:** `1120`<br> A valid invitation to join the Zoom account was not found for this user. <br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.<br><br>**Error Code:** `1122`<br>\nWebinar feature can only be enabled for Licensed or On-prem users.<br><br>\n**Error Code:** `200`<br>\nYou can't add paid users.<br>\nYou can add max $maxNumber paid users.<br>\nYou can add max $maxNumber free users.<br>\nYou can add max $maxNumber Webinar 100 users.<br>\nYou can add max $maxNumber Webinar 500 users.<br>\nYou can add max $maxNumber Webinar 1000 users.<br>\nYou can add max $maxNumber Webinar 3000 users.<br>\nYou can add max $maxNumber Webinar 5000 users.<br>\nYou can add max $maxNumber Webinar 10000 users.<br>\nYou can add max $maxNumber Large 100 users.<br>\nYou can add max $maxNumber Large 200 users.<br>\nYou can add max $maxNumber Large 300 users.<br>\nYou can add max $maxNumber Large 500 users.<br>\nYou can add max $maxNumber Large 1000 users.<br>\nYou can add max $maxNumber paid users.<br>\n\n\n\n\n\n\n\n\n\n\n\n\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update user settings',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'option?': "'meeting_authentication' | 'recording_authentication' | 'meeting_secuirty'",
      }),
    ),
    validator(
      'json',
      type(
        type(
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type('boolean').describe(
                'When an alternative host is set or removed from a meeting.',
              ),
              'cancel_meeting_reminder?': type('boolean').describe('When a meeting is cancelled.'),
              'jbh_reminder?': type('boolean').describe('When attendees join meeting before host.'),
              'schedule_for_reminder?': type('boolean').describe(
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              ),
            }).describe(''),
            'feature?': type({
              'large_meeting?': type('boolean').describe(
                'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
              ),
              'large_meeting_capacity?': type('number.integer').describe(
                'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
              ),
              'meeting_capacity?': type('number.integer').describe(
                "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
              ),
              'webinar?': type('boolean').describe('Enable Webinar feature for the user.'),
              'webinar_capacity?': type('number.integer').describe(
                'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
              ),
              'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
            }).describe(''),
            'in_meeting?': type({
              'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
              'annotation?': type('boolean').describe(
                'Allow participants to use annotation tools.',
              ),
              'attendee_on_hold?': type('boolean').describe(
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              ),
              'auto_saving_chat?': type('boolean').describe('Auto save all in-meeting chats.'),
              'breakout_room?': type('boolean').describe(
                'Allow host to split meeting participants into separate breakout rooms.',
              ),
              'chat?': type('boolean').describe('Enable chat during meeting for all participants.'),
              'closed_caption?': type('boolean').describe('Enable closed captions.'),
              'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
              'custom_data_center_regions?': type('boolean').describe(
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
              'custom_live_streaming_service?': type('boolean').describe(
                'Allow custom live streaming.',
              ),
              'custom_service_instructions?': type('string').describe(
                'Custom service instructions.',
              ),
              'data_center_regions?': type(
                "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'e2e_encryption?': type('boolean').describe(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
              'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              ),
              'far_end_camera_control?': type('boolean').describe(
                'Allow another user to take control of the camera.',
              ),
              'feedback?': type('boolean').describe(
                'Enable option to send feedback to Zoom at the end of the meeting.',
              ),
              'file_transfer?': type('boolean').describe(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
              ),
              'group_hd?': type('boolean').describe('Enable group HD video.'),
              'non_verbal_feedback?': type('boolean').describe(
                'Enable non-verbal feedback through screens.',
              ),
              'polling?': type('boolean').describe('Add polls to the meeting controls.'),
              'private_chat?': type('boolean').describe(
                'Enable 1:1 private chat between participants during meetings.',
              ),
              'record_play_voice?': type('boolean').describe('Record and play their own voice.'),
              'remote_control?': type('boolean').describe(
                'Enable remote control during screensharing.',
              ),
              'remote_support?': type('boolean').describe(
                'Allow host to provide 1:1 remote support to a participant.',
              ),
              'request_permission_to_unmute?': type('boolean').describe(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
              ),
              'screen_sharing?': type('boolean').describe(
                'Allow host and participants to share their screen or content during meetings\n',
              ),
              'share_dual_camera?': type('boolean').describe('Share dual camera (deprecated).'),
              'show_meeting_control_toolbar?': type('boolean').describe(
                'Always show meeting controls during a meeting.',
              ),
              'virtual_background?': type('boolean').describe('Enable virtual background.'),
              'virtual_background_settings?': type({
                'allow_upload_custom?': type('boolean').describe(
                  'Allow user to upload custom backgrounds.',
                ),
                'allow_videos?': type('boolean').describe(
                  'Allow use of videos for virtual backgrounds.',
                ),
                'enable?': type('boolean').describe('Enable virtual background.'),
                'files?': type(
                  type({
                    'id?': type('string').describe('Unique identifier of the file.'),
                    'is_default?': type('boolean').describe(
                      'Indicates whether or not this file is the default virtual background file.',
                    ),
                    'name?': type('string').describe('File name.'),
                    'size?': type('string').describe('File size.'),
                    'type?': type('string').describe('File type.'),
                  }),
                ).array(),
              }).describe('Settings to manage virtual background.'),
              'waiting_room?': type('boolean').describe(
                'Enable Waiting room - if enabled, attendees can only join after host approves.',
              ),
              'who_can_share_screen?': type("'host' | 'all'").describe(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'workplace_by_facebook?': type('boolean').describe(
                'Allow livestreaming by host through Workplace by Facebook.',
              ),
            }).describe(''),
            'profile?': type({
              'recording_storage_location?': type({
                'allowed_values?': type('string[]').describe(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
                'value?': type('string').describe('Abbreviated country code.'),
              }),
            }),
            'recording?': type({
              'ask_host_to_confirm_disclaimer?': type('boolean').describe(
                'Ask host to confirm the disclaimer.',
              ),
              'ask_participants_to_consent_disclaimer?': type('boolean').describe(
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
              ),
              'auto_delete_cmr?': type('boolean').describe('Auto delete cloud recordings.'),
              'auto_delete_cmr_days?': type('number.integer >= 1 & number.integer <= 60').describe(
                'A specified number of days of auto delete cloud recordings.',
              ),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              ),
              'cloud_recording?': type('boolean').describe('Cloud recording.'),
              'host_pause_stop_recording?': type('boolean').describe(
                'Host can pause/stop the auto recording in the cloud.',
              ),
              'ip_address_access_control?': type({
                'enable?': type('boolean').describe(
                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                ),
                'ip_addresses_or_ranges?': type('string').describe(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              }).describe(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
              'local_recording?': type('boolean').describe('Local recording.'),
              'record_audio_file?': type('boolean').describe('Record an audio only file.'),
              'record_gallery_view?': type('boolean').describe('Record the gallery view.'),
              'record_speaker_view?': type('boolean').describe('Record the active speaker view.'),
              'recording_audio_transcript?': type('boolean').describe('Audio transcript.'),
              'recording_disclaimer?': type('boolean').describe(
                'Show a disclaimer to participants before a recording starts\n',
              ),
              'recording_password_requirement?': type({
                'have_letter?': type('boolean').describe(
                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                ),
                'have_number?': type('boolean').describe(
                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                ),
                'have_special_character?': type('boolean').describe(
                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                ),
                'length?': type('number.integer <= 10').describe(
                  'Minimum required length for the passcode.',
                ),
                'only_allow_numeric?': type('boolean').describe(
                  'Indicates whether or not passcode must contain only numeric characters.',
                ),
              }).describe(
                'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              ),
              'save_chat_text?': type('boolean').describe('Save chat text from the meeting.'),
              'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
            }).describe(''),
            'schedule_meeting?': type({
              'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
                'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
              ),
              'default_password_for_scheduled_meetings?': type('string').describe(
                'Passcode for already scheduled meetings\n',
              ),
              'embed_password_in_join_link?': type('boolean').describe(
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
              ),
              'force_pmi_jbh_password?': type('boolean').describe(
                'Require a passcode for personal meetings if attendees can join before host.',
              ),
              'host_video?': type('boolean').describe('Start meetings with host video on.'),
              'join_before_host?': type('boolean').describe(
                'Join the meeting before host arrives.',
              ),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                'have_letter?': type('boolean').describe(
                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                ),
                'have_number?': type('boolean').describe(
                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                ),
                'have_special_character?': type('boolean').describe(
                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                ),
                'have_upper_and_lower_characters?': type('boolean').describe(
                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                ),
                'length?': type('number.integer').describe(
                  'The minimum length that the meeting/webinar passcode needs to have.',
                ),
                'only_allow_numeric?': type('boolean').describe(
                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                ),
                'weak_enhance_detection?': type('boolean').describe(
                  'If set to `true`, users will be informed if the provided passcode is weak.',
                ),
              }).describe(
                'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'participants_video?': type('boolean').describe(
                'Start meetings with participants video on.',
              ),
              'personal_meeting?': type('boolean').describe(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
              'pmi_password?': type('string').describe('PMI passcode\n'),
              'pstn_password_protected?': type('boolean').describe(
                'Generate and require passcode for participants joining by phone.',
              ),
              'require_password_for_instant_meetings?': type('boolean').describe(
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'require_password_for_scheduled_meetings?': type('boolean').describe(
                'Require a passcode for meetings which have already been scheduled\n',
              ),
              'require_password_for_scheduling_new_meetings?': type('boolean').describe(
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'use_pmi_for_instant_meetings?': type('boolean').describe(
                'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
              ),
              'use_pmi_for_scheduled_meetings?': type('boolean').describe(
                'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
              ),
            }).describe(''),
            'telephony?': type({
              'audio_conference_info?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
                )
                .describe('Third party audio conference info.'),
              'show_international_numbers_link?': type('boolean').describe(
                'Show the international numbers link on the invitation email.',
              ),
              'telephony_regions?': type({
                'selection_values?': type('string[]').describe(
                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                ),
              }).describe(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
              'third_party_audio?': type('boolean').describe('Third party audio conference.'),
            }),
            'tsp?': type({
              'call_out?': type('boolean').describe('Call Out'),
              'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
              'show_international_numbers_link?': type('boolean').describe(
                'Show international numbers link on the invitation email',
              ),
            }).describe('Account Settings: TSP.'),
          }),
        ).or(
          type(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                'default_option?': type('boolean').describe('Authentication default option'),
                'domains?': type('string').describe('Authentication domains'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                ).describe(
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                ),
              }).describe('Meeting Authentication Options'),
              'meeting_authentication?': type('boolean').describe(
                'Only authenticated users can join meetings',
              ),
            }),
          ).or(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                'default_option?': type('boolean').describe('Authentication default option'),
                'domians?': type('string').describe('Authentication domians'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                ).describe('Authentication type'),
              }).describe('Authentication Options'),
              'recording_authentication?': type('boolean').describe(
                'Only authenticated users can view cloud recordings',
              ),
            }),
          ),
        ),
      ).or(
        type({
          'meeting_security?': type({
            'auto_security?': type('boolean').describe(
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
            ),
            'embed_password_in_join_link?': type('boolean').describe(
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
            ),
            'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
            'end_to_end_encrypted_meetings?': type('boolean').describe(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
            'meeting_password?': type('boolean').describe(
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
            ),
            'meeting_password_requirement?': type({
              'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
              'have_letter?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
              ),
              'have_number?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
              ),
              'have_special_character?': type('boolean').describe(
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
              ),
              'have_upper_and_lower_characters?': type('boolean').describe(
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
              ),
              'length?': type('number.integer').describe(
                'The minimum length that the meeting/webinar passcode needs to have.',
              ),
              'only_allow_numeric?': type('boolean').describe(
                'If set to `true`, the passcode must only contain numbers and no other characters.',
              ),
              'weak_enhance_detection?': type('boolean').describe(
                'If set to `true`, users will be informed if the provided passcode is weak.',
              ),
            }).describe(
              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
            ),
            'phone_password?': type('boolean').describe(
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
            ),
            'pmi_password?': type('boolean').describe(
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
            ),
            'require_password_for_scheduled_meeting?': type('boolean').describe(
              'Require a passcode for meetings which have already been scheduled.\n',
            ),
            'require_password_for_scheduled_webinar?': type('boolean').describe(
              'Require a passcode for webinars which have already been scheduled.\n',
            ),
            'waiting_room?': type('boolean').describe(
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
            ),
            'waiting_room_settings?': type({
              'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
                '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
              ),
              'users_who_can_admit_participants_from_waiting_room?': type(
                'number.integer',
              ).describe(
                'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
              ),
              'whitelisted_domains_for_waiting_room?': type('string').describe(
                'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
              ),
            }).describe('Specify the settings to be applied if waiting room is enabled.'),
            'webinar_password?': type('boolean').describe(
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
            ),
          }),
        }),
      ),
    ),
    validator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('When an alternative host is set or removed from a meeting.'),
              'cancel_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('When a meeting is cancelled.'),
              'jbh_reminder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('When attendees join meeting before host.'),
              'schedule_for_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                ),
            }).describe(''),
            'feature?': type({
              'large_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                ),
              'large_meeting_capacity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                ),
              'meeting_capacity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                ),
              'webinar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable Webinar feature for the user.'),
              'webinar_capacity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                ),
              'zoom_phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Zoom phone feature.'),
            }).describe(''),
            'in_meeting?': type({
              'allow_live_streaming?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow live streaming.'),
              'annotation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to use annotation tools.'),
              'attendee_on_hold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              'auto_saving_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Auto save all in-meeting chats.'),
              'breakout_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow host to split meeting participants into separate breakout rooms.'),
              'chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable chat during meeting for all participants.'),
              'closed_caption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable closed captions.'),
              'co_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow the host to add co-hosts.'),
              'custom_data_center_regions?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                ),
              'custom_live_streaming_service?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow custom live streaming.'),
              'custom_service_instructions?': type('string').describe(
                'Custom service instructions.',
              ),
              'data_center_regions?': type(
                "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'e2e_encryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                ),
              'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              ),
              'far_end_camera_control?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow another user to take control of the camera.'),
              'feedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable option to send feedback to Zoom at the end of the meeting.'),
              'file_transfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                ),
              'group_hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable group HD video.'),
              'non_verbal_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable non-verbal feedback through screens.'),
              'polling?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add polls to the meeting controls.'),
              'private_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable 1:1 private chat between participants during meetings.'),
              'record_play_voice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record and play their own voice.'),
              'remote_control?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable remote control during screensharing.'),
              'remote_support?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow host to provide 1:1 remote support to a participant.'),
              'request_permission_to_unmute?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                ),
              'screen_sharing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host and participants to share their screen or content during meetings\n',
                ),
              'share_dual_camera?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Share dual camera (deprecated).'),
              'show_meeting_control_toolbar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Always show meeting controls during a meeting.'),
              'virtual_background?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable virtual background.'),
              'virtual_background_settings?': type({
                'allow_upload_custom?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Allow user to upload custom backgrounds.'),
                'allow_videos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Allow use of videos for virtual backgrounds.'),
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Enable virtual background.'),
                'files?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'id?': type('string').describe('Unique identifier of the file.'),
                      'is_default?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      )
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          'Indicates whether or not this file is the default virtual background file.',
                        ),
                      'name?': type('string').describe('File name.'),
                      'size?': type('string').describe('File size.'),
                      'type?': type('string').describe('File type.'),
                    }),
                  ).array(),
                ),
              }).describe('Settings to manage virtual background.'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable Waiting room - if enabled, attendees can only join after host approves.',
                ),
              'who_can_share_screen?': type("'host' | 'all'").describe(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'workplace_by_facebook?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow livestreaming by host through Workplace by Facebook.'),
            }).describe(''),
            'profile?': type({
              'recording_storage_location?': type({
                'allowed_values?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                  ),
                'value?': type('string').describe('Abbreviated country code.'),
              }),
            }),
            'recording?': type({
              'ask_host_to_confirm_disclaimer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Ask host to confirm the disclaimer.'),
              'ask_participants_to_consent_disclaimer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                ),
              'auto_delete_cmr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Auto delete cloud recordings.'),
              'auto_delete_cmr_days?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 60')
                .describe('A specified number of days of auto delete cloud recordings.'),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              ),
              'cloud_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Cloud recording.'),
              'host_pause_stop_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Host can pause/stop the auto recording in the cloud.'),
              'ip_address_access_control?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  ),
                'ip_addresses_or_ranges?': type('string').describe(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              }).describe(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
              'local_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Local recording.'),
              'record_audio_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record an audio only file.'),
              'record_gallery_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record the gallery view.'),
              'record_speaker_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record the active speaker view.'),
              'recording_audio_transcript?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Audio transcript.'),
              'recording_disclaimer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show a disclaimer to participants before a recording starts\n'),
              'recording_password_requirement?': type({
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer <= 10')
                  .describe('Minimum required length for the passcode.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not passcode must contain only numeric characters.',
                  ),
              }).describe(
                'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              ),
              'save_chat_text?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Save chat text from the meeting.'),
              'show_timestamp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show timestamp on video.'),
            }).describe(''),
            'schedule_meeting?': type({
              'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
                'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
              ),
              'default_password_for_scheduled_meetings?': type('string').describe(
                'Passcode for already scheduled meetings\n',
              ),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                ),
              'force_pmi_jbh_password?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require a passcode for personal meetings if attendees can join before host.',
                ),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with host video on.'),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Join the meeting before host arrives.'),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 4 | 5 | 6 | 7 | 8'),
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  ),
                'have_upper_and_lower_characters?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The minimum length that the meeting/webinar passcode needs to have.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                  ),
              }).describe(
                'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'participants_video?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with participants video on.'),
              'personal_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                ),
              'pmi_password?': type('string').describe('PMI passcode\n'),
              'pstn_password_protected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Generate and require passcode for participants joining by phone.'),
              'require_password_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                ),
              'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'require_password_for_scheduled_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for meetings which have already been scheduled\n'),
              'require_password_for_scheduling_new_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                ),
              'use_pmi_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
              'use_pmi_for_scheduled_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            }).describe(''),
            'telephony?': type({
              'audio_conference_info?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
                )
                .describe('Third party audio conference info.'),
              'show_international_numbers_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show the international numbers link on the invitation email.'),
              'telephony_regions?': type({
                'selection_values?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  ),
              }).describe(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
              'third_party_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Third party audio conference.'),
            }),
            'tsp?': type({
              'call_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Call Out'),
              'call_out_countries?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]')
                .describe('Call Out Countries/Regions'),
              'show_international_numbers_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show international numbers link on the invitation email'),
            }).describe('Account Settings: TSP.'),
          }),
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Authentication default option'),
                  'domains?': type('string').describe('Authentication domains'),
                  'id?': type('string').describe('Authentication id'),
                  'name?': type('string').describe('Authentication name'),
                  'type?': type(
                    "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                  ).describe(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  ),
                }).describe('Meeting Authentication Options'),
                'meeting_authentication?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Only authenticated users can join meetings'),
              }),
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Authentication default option'),
                  'domians?': type('string').describe('Authentication domians'),
                  'id?': type('string').describe('Authentication id'),
                  'name?': type('string').describe('Authentication name'),
                  'type?': type(
                    "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                  ).describe('Authentication type'),
                }).describe('Authentication Options'),
                'recording_authentication?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Only authenticated users can view cloud recordings'),
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          type({
            'meeting_security?': type({
              'auto_security?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                ),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                ),
              'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              ),
              'end_to_end_encrypted_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                ),
              'meeting_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                ),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 4 | 5 | 6 | 7 | 8'),
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  ),
                'have_upper_and_lower_characters?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The minimum length that the meeting/webinar passcode needs to have.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                  ),
              }).describe(
                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'phone_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                ),
              'pmi_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                ),
              'require_password_for_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for meetings which have already been scheduled.\n'),
              'require_password_for_scheduled_webinar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for webinars which have already been scheduled.\n'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                ),
              'waiting_room_settings?': type({
                'participants_to_place_in_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 1 | 2')
                  .describe(
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  ),
                'users_who_can_admit_participants_from_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                  ),
                'whitelisted_domains_for_waiting_room?': type('string').describe(
                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                ),
              }).describe('Specify the settings to be applied if waiting room is enabled.'),
              'webinar_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                ),
            }),
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background) for a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'uploadVBuser',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '_Tcj7354w6eHw',
                    is_default: false,
                    name: 'u=mdbhhfg3y7&fm=2fdjs0.jpg',
                    size: 53434,
                    type: 'image',
                  },
                },
              },
              schema: resolver(
                type({
                  'id?': type('string').describe('Unique identifier of the file.'),
                  'is_default?': type('boolean').describe(
                    'Indicate whether or not this file is the default virtual background file.',
                  ),
                  'name?': type('string').describe('File name.'),
                  'size?': type('string').describe('File size.'),
                  'type?': type('string').describe('File type.'),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'id?': type('string').describe('Unique identifier of the file.'),
                  'is_default?': type('boolean').describe(
                    'Indicate whether or not this file is the default virtual background file.',
                  ),
                  'name?': type('string').describe('File name.'),
                  'size?': type('string').describe('File size.'),
                  'type?': type('string').describe('File type.'),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created** <br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `120`<br>\nNo file uploaded, verify that a file has been uploaded.<br>\nFile size cannot exceed 15M.<br>\nA maximum of 10 files are allowed for a user.<br>\nOnly jpg/jpeg, gif or png image file can be uploaded.\n\n',
        },
        '404': { description: '**HTTP Status Code:** `404` **Not Found** <br>\nGroup not found.' },
      },
      summary: 'Upload virtual background files',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('form', type({ 'file?': type('string').describe("Provide the file's path here.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Delete existing virtual background file(s) of a user. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `user:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delUserVB',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **No Content** <br>\nDeleted.\n' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad request** <br>\n**Error Code:** `300`<br>\nInvalid parameter: file_ids. <br>\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `1001`<br>\nUser not exist.<br>\nUser {userId} does not exist or does not belong to this account.\n',
        },
      },
      summary: 'Delete virtual background files',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator('query', type({ 'file_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/status',
    describeRoute({
      description:
        'An account owner or admins can deactivate as well as activate a user in a Zoom account. Deactivating a user will remove all licenses associated with a user. It will prevent the deactivated user from logging into their Zoom account. A deactivated user can be reactivated. Reactivating a user grants the user access to login to their Zoom account.<br> Use this API to either [deactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_6a9bc1c3-d739-4945-b1f2-00b3b88fb5cc) an active user or to [reactivate](https://support.zoom.us/hc/en-us/articles/115005269946-Remove-User-from-your-Account#h_16319724-d120-4be6-af5d-31582d134ea0) a deactivated user .<br><br>**Scopes:** `user:write:admin` `user:write`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'userStatus',
      responses: {
        '200': { description: '' },
        '204': {
          content: { 'application/json': { examples: { response: { value: '' } } } },
          description: '**HTTP Status Code:** `204`<br>\nStatus updated.',
        },
        '400': {
          description:
            "**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room and Admin users' status can not be activated or deactivated.<br><br>\n**Error Code:** `3412`<br>Your request to activate the user was not approved at this time because your account has reached the permitted maximum number of $maxAllowedNumber basic users. Please remove existing basic user(s) from your Users list or the Pending Users list before attempting to activate this user.<br>\n**Error Code:** `2033`<br>Your request to activate the basic user was not approved because you have already reached the maximum basic user limit allowed in your account. For additional help regarding this issue, contact the Zoom Customer Support team.\n",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update user status',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        action: type("'activate' | 'deactivate'").describe(
          'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
        ),
      }).describe('The action.'),
    ),
    validator(
      'form',
      type({
        action: type("'activate' | 'deactivate'").describe(
          'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
        ),
      }).describe('The action.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/token',
    describeRoute({
      description:
        "Retrieve a user's token.<br><br> This token is used for starting meetings with the Client SDK.<br>\n**Scopes:** `user:read:admin` `user:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\nIf a user signed into Zoom using Google or Facebook, a null value will be returned for the token. To get the token with this API, ask the user to sign into Zoom using their email and password instead.",
      operationId: 'userToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { token: 'string' } } },
              schema: resolver(type({ 'token?': type('string').describe('User token.') })),
            },
            'application/xml': {
              schema: resolver(type({ 'token?': type('string').describe('User token.') })),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nToken returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a user token',
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'type?': "'token' | 'zak'",
        'ttl?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/token',
    describeRoute({
      description:
        "Revoke a user's SSO token.<br><br> After calling this API, the SSO user will be logged out of their current Zoom session.<br>\n**Scopes:** `user:write:admin` `user:write`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'userSSOTokenDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nToken deleted.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Revoke a user's SSO token",
      tags: ['Users'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/tsp',
    describeRoute({
      description:
        'A user can have a maximum of two TSP accounts. Use this API to list all TSP accounts of a user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'userTSPs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    tsp_accounts: [
                      {
                        conference_code: '0125',
                        dial_in_numbers: [{ code: '01', number: '000000000', type: 'toll' }],
                        id: 111222222,
                        leader_pin: '11189898',
                        tsp_bridge: 'string',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'tsp_accounts?': type(
                    type({
                      conference_code: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Conference code: numeric value, length is less than 16.'),
                      'dial_in_numbers?': type(
                        type({
                          'code?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                            )
                            .describe('Country code.'),
                          'country_label?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                            )
                            .describe('Country Label, if passed, will display in place of code.'),
                          'number?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                            )
                            .describe('Dial-in number: length is less than 16.'),
                          'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                            'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of dial in numbers.'),
                      'id?': type('1 | 2').describe('The ID of the TSP account.'),
                      leader_pin: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Leader PIN: numeric value, length is less than 16.'),
                      'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe(
                        'Telephony bridge\n',
                      ),
                    }).describe('List of TSP accounts.'),
                  ).array(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'tsp_accounts?': type(
                    type({
                      conference_code: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Conference code: numeric value, length is less than 16.'),
                      'dial_in_numbers?': type(
                        type({
                          'code?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                            )
                            .describe('Country code.'),
                          'country_label?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                            )
                            .describe('Country Label, if passed, will display in place of code.'),
                          'number?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                            )
                            .describe('Dial-in number: length is less than 16.'),
                          'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                            'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of dial in numbers.'),
                      'id?': type('1 | 2').describe('The ID of the TSP account.'),
                      leader_pin: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Leader PIN: numeric value, length is less than 16.'),
                      'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe(
                        'Telephony bridge\n',
                      ),
                    }).describe('List of TSP accounts.'),
                  ).array(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nTSP account list returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `2024`<br>\nAccount has not enabled TSP.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot Found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>\n**Error Code:**`1120`<br>\nA valid invitation to join the Zoom account was not found for this user.<br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      summary: "List user's TSP accounts",
      tags: ['TSP'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/tsp',
    describeRoute({
      description:
        "Add a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    conference_code: '0125',
                    dial_in_numbers: [{ code: '01', number: '000000000', type: 'toll' }],
                    leader_pin: '11189898',
                    tsp_bridge: 'string',
                  },
                },
              },
              schema: resolver(
                type({
                  conference_code: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Conference code: numeric value, length is less than 16.'),
                  'dial_in_numbers?': type(
                    type({
                      'code?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Country code.'),
                      'country_label?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                        )
                        .describe('Country Label, if passed, will display in place of code.'),
                      'number?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Dial-in number: length is less than 16.'),
                      'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of dial in numbers.'),
                  leader_pin: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Leader PIN: numeric value, length is less than 16.'),
                  'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
                }).describe('List of TSP accounts.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  conference_code: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Conference code: numeric value, length is less than 16.'),
                  'dial_in_numbers?': type(
                    type({
                      'code?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Country code.'),
                      'country_label?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                        )
                        .describe('Country Label, if passed, will display in place of code.'),
                      'number?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Dial-in number: length is less than 16.'),
                      'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of dial in numbers.'),
                  leader_pin: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Leader PIN: numeric value, length is less than 16.'),
                  'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
                }).describe('List of TSP accounts.'),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nTSP account added.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad Request.<br>\n**Error Code:**`2024`<br>\nAccount has not enabled TSP.<br>\n**Error Code:**`300`<br>\nMedia link is required for AT&T TSP accounts.<br>\n**Error Code:** `300`<br>\nYou can add a max of two tsp configs.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot Found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>\n**Error Code:**`1120`<br>\nA valid invitation to join the Zoom account was not found for this user.<br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      summary: "Add a user's TSP account",
      tags: ['TSP'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        conference_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Conference code: numeric value, length is less than 16.'),
        'dial_in_numbers?': type(
          type({
            'code?': type('string')
              .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
              .describe('Country code.'),
            'country_label?': type('string')
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
              .describe('Country Label, if passed, will display in place of code.'),
            'number?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
              .describe('Dial-in number: length is less than 16.'),
            'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
              'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
            ),
          }),
        )
          .array()
          .describe('List of dial in numbers.'),
        leader_pin: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Leader PIN: numeric value, length is less than 16.'),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
      }).describe('List of TSP accounts.'),
    ),
    validator(
      'form',
      type({
        conference_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Conference code: numeric value, length is less than 16.'),
        'dial_in_numbers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'code?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                  )
                  .describe('Country code.'),
                'country_label?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                  )
                  .describe('Country Label, if passed, will display in place of code.'),
                'number?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                  )
                  .describe('Dial-in number: length is less than 16.'),
                'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                ),
              }),
            ).array(),
          )
          .describe('List of dial in numbers.'),
        leader_pin: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Leader PIN: numeric value, length is less than 16.'),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
      }).describe('List of TSP accounts.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/tsp/settings',
    describeRoute({
      description:
        'A global dial-in page can provide a list of global access numbers using which audio conferencing can be conducted. By calling this API, you can set the url for the global dial-in page of a user whose Zoom account has TSP and special TSP with third-party audio conferencing options enabled. <p></p>\n**Scopes:**`tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'tspUrlUpdate',
      responses: {
        '204': { description: '**Status Code:** `204` **No Content** <br>\nURL set successfully.' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br><br>\n**Error Code**: `2000`<br>\nNot TSP special account.<br>\n\nThs error means that the account does not have special TSP privilege. Contact Zoom Developer Support for details.<br>\n**Error Code**: `2024`<br>\n Account not enable TSP',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nUser ID not found.<br>\n**Error Code**: `1001`<br>\nUser {userId} not exist or not belong to this account.\n**Error Code**: `1120`<br>\nInvite not exist.\n\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Set global dial-in URL for a TSP user',
      tags: ['TSP'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'audio_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
          ),
      }),
    ),
    validator(
      'form',
      type({
        'audio_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/tsp/:tspId',
    describeRoute({
      description:
        'Each user can have a maximum of two TSP accounts. Use this API to retrieve details of a specific TSP account enabled for a specific user.<br><br>\n**Scopes:** `tsp:read:admin` `tsp:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'userTSP',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    conference_code: '1275454',
                    dial_in_numbers: [{ code: '675', number: '00000000', type: 'toll' }],
                    id: '0123444444',
                    leader_pin: '111',
                    tsp_bridge: 'string',
                  },
                },
              },
              schema: resolver(
                type({
                  conference_code: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Conference code: numeric value, length is less than 16.'),
                  'dial_in_numbers?': type(
                    type({
                      'code?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Country code.'),
                      'country_label?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                        )
                        .describe('Country Label, if passed, will display in place of code.'),
                      'number?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Dial-in number: length is less than 16.'),
                      'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of dial in numbers.'),
                  'id?': type('number.integer').describe('The ID of the TSP account.'),
                  leader_pin: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Leader PIN: numeric value, length is less than 16.'),
                  'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
                }).describe('TSP account of the user.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  conference_code: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Conference code: numeric value, length is less than 16.'),
                  'dial_in_numbers?': type(
                    type({
                      'code?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                        )
                        .describe('Country code.'),
                      'country_label?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                        )
                        .describe('Country Label, if passed, will display in place of code.'),
                      'number?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                        )
                        .describe('Dial-in number: length is less than 16.'),
                      'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of dial in numbers.'),
                  'id?': type('number.integer').describe('The ID of the TSP account.'),
                  leader_pin: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                    )
                    .describe('Leader PIN: numeric value, length is less than 16.'),
                  'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
                }).describe('TSP account of the user.'),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nTSP account retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `300`<br>\nThe TSP id provided does not exist.<br>\n**Error Code:** `300`<br>\nTSP Config does not exist.<br>\n**Error Code:**`2024`<br>\nAccount has not enabled TSP.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot Found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>\n**Error Code:**`1120`<br>\nA valid invitation to join the Zoom account was not found for this user.<br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      summary: "Get a user's TSP account",
      tags: ['TSP'],
    }),
    validator(
      'param',
      type({
        userId: 'string',
        tspId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/tsp/:tspId',
    describeRoute({
      description:
        "Delete a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPDelete',
      responses: {
        '204': { description: '**Status Code:** `204` **No Content**<br>\nTSP account deleted.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:**`2024`<br>\nAccount not enable TSP.<br>\n**Error Code:** `300`<br>\nThe TSP id provided does not exist.<br>\n**Error Code:** `300`<br>\nTSP Config does not exist.<br>\n**Error Code:** `300`<br>\nAt least one tsp config must be available.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot Found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>\n**Error Code:**`1120`<br>\nA valid invitation to join the Zoom account was not found for this user.<br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      summary: "Delete a user's TSP account",
      tags: ['TSP'],
    }),
    validator(
      'param',
      type({
        userId: 'string',
        tspId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/tsp/:tspId',
    describeRoute({
      description:
        "Update a user's TSP account.<br><br>\n**Scopes:** `tsp:write:admin` `tsp:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'userTSPUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:**`204` **No Content**<br>\nTSP account updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:**`2024`<br>\nAccount has not enabled TSP.<br>\n**Error Code:**`300`<br>\nThe TSP id provided does not exist.<br>\n**Error Code:**`300`<br>\nTSP Config does not exist.<br>\n**Error Code:**`300`<br>\nAt least one tsp config must be available.<br>\n**Error Code:**`300`<br>\nMedia link is required for AT&T TSP accounts.\n**Error Code:**`300`<br>\nInvalid parameter: tsp_bridge.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot Found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: $userId.<br>\n**Error Code:**`1120`<br>\nA valid invitation to join the Zoom account was not found for this user.<br>\nThis error is thrown if you added a user in your account but the user did not accept the invitation on time and the invitation expired - thus making the userId invalid.',
        },
      },
      summary: 'Update a TSP account',
      tags: ['TSP'],
    }),
    validator(
      'param',
      type({
        userId: 'string',
        tspId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2'),
      }),
    ),
    validator(
      'json',
      type({
        conference_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Conference code: numeric value, length is less than 16.'),
        'dial_in_numbers?': type(
          type({
            'code?': type('string')
              .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
              .describe('Country code.'),
            'country_label?': type('string')
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
              .describe('Country Label, if passed, will display in place of code.'),
            'number?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
              .describe('Dial-in number: length is less than 16.'),
            'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
              'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
            ),
          }),
        )
          .array()
          .describe('List of dial in numbers.'),
        leader_pin: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Leader PIN: numeric value, length is less than 16.'),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
      }).describe('TSP account.'),
    ),
    validator(
      'form',
      type({
        conference_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Conference code: numeric value, length is less than 16.'),
        'dial_in_numbers?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'code?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                  )
                  .describe('Country code.'),
                'country_label?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                  )
                  .describe('Country Label, if passed, will display in place of code.'),
                'number?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
                  )
                  .describe('Dial-in number: length is less than 16.'),
                'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                ),
              }),
            ).array(),
          )
          .describe('List of dial in numbers.'),
        leader_pin: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
          .describe('Leader PIN: numeric value, length is less than 16.'),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
      }).describe('TSP account.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/webinar_templates',
    describeRoute({
      description:
        "When you schedule a webinar, you can save the settings for that webinar as a template for scheduling future webinars. <br><br>Use this API to list a user's existing [Webinar templates'](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates) information.\n\n**Prerequisites:**\n* Pro or a higher account with Webinar plan enabled.",
      operationId: 'listWebinarTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    templates: [{ id: 'ull6574eur', name: 'Weekly Meeting Template' }],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                type({
                  'templates?': type(
                    type({
                      'id?': type('string').describe(
                        'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
                      ),
                      'name?': type('string').describe('Name of the template.'),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'Total number of records returned.',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'templates?': type(
                    type({
                      'id?': type('string').describe(
                        'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
                      ),
                      'name?': type('string').describe('Name of the template.'),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'Total number of records returned.',
                  ),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK** <br>\nList of existing templates returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `200`<br> Cannot use webinar API, you need to subscribe webinar plan and then enable webinar for this user:{userId}.<br>\n**Error Code:** `1001`<br>\n* User not exist: {userId}.\n* User {userId} does not exist or does not belong to this account.',
        },
      },
      summary: 'List webinar templates',
      tags: ['Webinars'],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/webinars',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br> Use this API to list all the webinars that are scheduled by or on-behalf a user (Webinar host).<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "page_count": "1",\n  "page_number": "1",\n  "page_size": "30",\n  "total_records": "1",\n  "webinars": [\n    {\n      "uuid": "dsghfkhaewfds",\n      "id": 0001000,\n      "host_id": "24654130000000",\n      "topic": "My Webinar",\n      "agenda": "Learn more about Zoom APIs",\n      "type": "5",\n      "duration": "60",\n      "start_time": "2019-09-24T22:00:00Z",\n      "timezone": "America/Los_Angeles",\n      "created_at": "2019-08-30T22:00:00Z",\n      "join_url": "https://zoom.us/0001000/awesomewebinar"\n    }\n  ]\n}',
                },
              },
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_number?': type('number.integer').describe(
                      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned with a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The total number of all the records available across pages.',
                    ),
                  }).describe('Pagination Object.'),
                )
                  .and(
                    type({
                      'webinars?': type(
                        type({
                          'agenda?': type('string').describe(
                            'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                          ),
                          'created_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Time of webinar creation.'),
                          'duration?': type('number.integer').describe('Meeting duration.'),
                          'host_id?': type('string').describe('ID of the host of the webinar.'),
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe(
                              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                            ),
                          'join_url?': type('string').describe(
                            'Join URL of the webinar (using which others can join the webinar).',
                          ),
                          'start_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Scheduled start time of the Webinar.'),
                          'timezone?': type('string').describe(
                            '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                          ),
                          'topic?': type('string').describe('Meeting topic.'),
                          'type?': type('string').describe(
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                          ),
                          'uuid?': type('string').describe(
                            'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of webinar objects.'),
                    }),
                  )
                  .describe('List of webinars.'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_number?': type('number.integer').describe(
                      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned with a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The total number of all the records available across pages.',
                    ),
                  }).describe('Pagination Object.'),
                )
                  .and(
                    type({
                      'webinars?': type(
                        type({
                          'agenda?': type('string').describe(
                            'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                          ),
                          'created_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Time of webinar creation.'),
                          'duration?': type('number.integer').describe('Meeting duration.'),
                          'host_id?': type('string').describe('ID of the host of the webinar.'),
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe(
                              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                            ),
                          'join_url?': type('string').describe(
                            'Join URL of the webinar (using which others can join the webinar).',
                          ),
                          'start_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('Scheduled start time of the Webinar.'),
                          'timezone?': type('string').describe(
                            '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                          ),
                          'topic?': type('string').describe('Meeting topic.'),
                          'type?': type('string').describe(
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                          ),
                          'uuid?': type('string').describe(
                            'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                          ),
                        }),
                      )
                        .array()
                        .describe('List of webinar objects.'),
                    }),
                  )
                  .describe('List of webinars.'),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of webinar objects returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List webinars',
      tags: ['Webinars'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/webinars',
    describeRoute({
      description:
        'Zoom users with a [Webinar Plan](https://zoom.us/webinar) have access to creating and managing Webinars. Webinar allows a host to broadcast a Zoom meeting to up to 10,000 attendees.<br>Use this API to schedule a Webinar for a user (host).<br><br> \n**Scopes:** `webinar:write:admin` `webinar:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.',
      operationId: 'webinarCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    agenda: 'string',
                    created_at: 'string [date-time]',
                    duration: 'integer',
                    host_id: 'string',
                    id: 'integer',
                    join_url: 'string',
                    occurrences: [
                      {
                        duration: 'integer',
                        occurrence_id: 'integer',
                        start_time: 'string [date-time]',
                        status: 'string',
                      },
                    ],
                    settings: {
                      allow_multiple_devices: 'boolean',
                      alternative_hosts: 'string',
                      approval_type: 'integer',
                      attendees_and_panelists_reminder_email_notification: {
                        enable: 'boolean',
                        type: 'integer',
                      },
                      audio: 'string',
                      auto_recording: 'string',
                      close_registration: 'boolean',
                      email_language: 'string',
                      enforce_login: 'boolean',
                      enforce_login_domains: 'string',
                      follow_up_absentees_email_notification: {
                        enable: 'boolean',
                        type: 'integer',
                      },
                      follow_up_attendees_email_notification: {
                        enable: 'boolean',
                        type: 'integer',
                      },
                      hd_video: 'boolean',
                      host_video: 'boolean',
                      panelists_invitation_email_notification: 'boolean',
                      panelists_video: 'boolean',
                      practice_session: 'boolean',
                      registrants_confirmation_email: 'boolean',
                      registrants_email_notification: 'boolean',
                      registration_type: 'integer',
                      show_share_button: 'boolean',
                    },
                    start_time: 'string [date-time]',
                    start_url: 'string',
                    timezone: 'string',
                    topic: 'string',
                    type: 'integer',
                    uuid: 'string',
                  },
                },
              },
              schema: resolver(
                type(
                  type({
                    'host_email?': type('string.email').describe(
                      'Email address of the meeting host.',
                    ),
                    'host_id?': type('string').describe(
                      'ID of the user set as host of the webinar.',
                    ),
                    'id?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    'registrants_confirmation_email?': type('boolean').describe(
                      'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
                    ),
                    'template_id?': type('string').describe(
                      'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
                    ),
                    'uuid?': type('string').describe(
                      'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                    ),
                  }),
                ).and(
                  type({
                    'agenda?': type('string').describe('Webinar agenda.'),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Create time.'),
                    'duration?': type('number.integer').describe('Webinar duration.'),
                    'join_url?': type('string').describe(
                      'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                    ),
                    'occurrences?': type(
                      type({
                        'duration?': type('number.integer').describe('Duration.'),
                        'occurrence_id?': type('string').describe(
                          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                        ),
                        'start_time?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('Start time.'),
                        'status?': type('string').describe('Occurrence status.'),
                      }).describe(
                        'Occurence object. This object is only returned for Recurring Webinars.',
                      ),
                    )
                      .array()
                      .describe('Array of occurrence objects.'),
                    'password?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                      )
                      .describe(
                        'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                      ),
                    'recurrence?': type({
                      'end_date_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                      'end_times?': type('number.integer <= 365').describe(
                        'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                      'monthly_day?': type('number.integer').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                      'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                      'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                      'repeat_interval?': type('number.integer').describe(
                        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                      ),
                      type: type('1 | 2 | 3').describe(
                        'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                      'weekly_days?': type('string').describe(
                        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                      ),
                    }).describe(
                      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                    ),
                    'settings?': type({
                      'allow_multiple_devices?': type('boolean').describe(
                        'Allow attendees to join from multiple devices.',
                      ),
                      'alternative_hosts?': type('string').describe(
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                      ),
                      'approval_type?': type('0 | 1 | 2').describe(
                        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                      ),
                      'attendees_and_panelists_reminder_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        ),
                      }).describe('Send reminder email to attendees and panelists.'),
                      'audio?': type("'both' | 'telephony' | 'voip'").describe(
                        'Determine how participants can join the audio portion of the webinar.',
                      ),
                      'authentication_domains?': type('string').describe(
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      ),
                      'authentication_name?': type('string').describe(
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      ),
                      'authentication_option?': type('string').describe(
                        'Webinar authentication option id.',
                      ),
                      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                      ),
                      'close_registration?': type('boolean').describe(
                        'Close registration after event date.',
                      ),
                      'contact_email?': type('string').describe('Contact email for registration'),
                      'contact_name?': type('string').describe('Contact name for registration'),
                      'email_language?': type('string').describe(
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      ),
                      'enforce_login?': type('boolean').describe(
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                      'enforce_login_domains?': type('string').describe(
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                      'follow_up_absentees_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      }).describe('Send follow-up email to absentees.'),
                      'follow_up_attendees_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      }).describe('Send follow-up email to attendees.'),
                      'global_dial_in_countries?': type('string[]').describe(
                        'List of global dial-in countries',
                      ),
                      'hd_video?': type('boolean').describe('Default to HD video.'),
                      'host_video?': type('boolean').describe(
                        'Start video when host joins webinar.',
                      ),
                      'meeting_authentication?': type('boolean').describe(
                        '`true`- Only authenticated users can join Webinar.',
                      ),
                      'notify_registrants?': type('boolean').describe(
                        'Send notification email to registrants when the host updates a webinar.',
                      ),
                      'on_demand?': type('boolean').describe('Make the webinar on-demand'),
                      'panelists_invitation_email_notification?': type('boolean').describe(
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      ),
                      'panelists_video?': type('boolean').describe(
                        'Start video when panelists join webinar.',
                      ),
                      'post_webinar_survey?': type('boolean').describe(
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      ),
                      'practice_session?': type('boolean').describe('Enable practice session.'),
                      'question_and_answer?': type({
                        'allow_anonymous_questions?': type('boolean').describe(
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        ),
                        'answer_questions?': type("'only' | 'all'").describe(
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        ),
                        'attendees_can_comment?': type('boolean').describe(
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        ),
                        'attendees_can_upvote?': type('boolean').describe(
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        ),
                        'enable?': type('boolean').describe(
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        ),
                      }).describe(
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                      ),
                      'registrants_confirmation_email?': type('boolean').describe(
                        'Send confirmation email to registrants',
                      ),
                      'registrants_email_notification?': type('boolean').describe(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                      'registrants_restrict_number?': type(
                        'number.integer >= 0 & number.integer <= 20000',
                      ).describe(
                        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                      ),
                      'registration_type?': type('1 | 2 | 3').describe(
                        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                      ),
                      'show_share_button?': type('boolean').describe(
                        'Show social share buttons on the registration page.',
                      ),
                      'survey_url?': type('string').describe('Survey url for post webinar survey'),
                    }).describe('Webinar settings.'),
                    'start_time?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Webinar start time in GMT/UTC.'),
                    'start_url?': type('string').describe(
                      '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                    ),
                    'timezone?': type('string').describe('Time zone to format start_time.'),
                    'topic?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe('Webinar topic.'),
                    'tracking_fields?': type(
                      type({
                        'field?': type('string').describe('Tracking fields type'),
                        'value?': type('string').describe('Tracking fields value'),
                      }),
                    )
                      .array()
                      .describe('Tracking fields'),
                    'type?': type('5 | 6 | 9').describe(
                      'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                    ),
                  }).describe('Webinar object.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'host_email?': type('string.email').describe(
                      'Email address of the meeting host.',
                    ),
                    'host_id?': type('string').describe(
                      'ID of the user set as host of the webinar.',
                    ),
                    'id?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    'registrants_confirmation_email?': type('boolean').describe(
                      'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
                    ),
                    'template_id?': type('string').describe(
                      'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
                    ),
                    'uuid?': type('string').describe(
                      'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                    ),
                  }),
                ).and(
                  type({
                    'agenda?': type('string').describe('Webinar agenda.'),
                    'created_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Create time.'),
                    'duration?': type('number.integer').describe('Webinar duration.'),
                    'join_url?': type('string').describe(
                      'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                    ),
                    'occurrences?': type(
                      type({
                        'duration?': type('number.integer').describe('Duration.'),
                        'occurrence_id?': type('string').describe(
                          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                        ),
                        'start_time?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('Start time.'),
                        'status?': type('string').describe('Occurrence status.'),
                      }).describe(
                        'Occurence object. This object is only returned for Recurring Webinars.',
                      ),
                    )
                      .array()
                      .describe('Array of occurrence objects.'),
                    'password?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                      )
                      .describe(
                        'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                      ),
                    'recurrence?': type({
                      'end_date_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                      'end_times?': type('number.integer <= 365').describe(
                        'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                      ),
                      'monthly_day?': type('number.integer').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                      'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                      'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                      'repeat_interval?': type('number.integer').describe(
                        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                      ),
                      type: type('1 | 2 | 3').describe(
                        'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                      ),
                      'weekly_days?': type('string').describe(
                        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                      ),
                    }).describe(
                      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                    ),
                    'settings?': type({
                      'allow_multiple_devices?': type('boolean').describe(
                        'Allow attendees to join from multiple devices.',
                      ),
                      'alternative_hosts?': type('string').describe(
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                      ),
                      'approval_type?': type('0 | 1 | 2').describe(
                        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                      ),
                      'attendees_and_panelists_reminder_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        ),
                      }).describe('Send reminder email to attendees and panelists.'),
                      'audio?': type("'both' | 'telephony' | 'voip'").describe(
                        'Determine how participants can join the audio portion of the webinar.',
                      ),
                      'authentication_domains?': type('string').describe(
                        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                      ),
                      'authentication_name?': type('string').describe(
                        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                      ),
                      'authentication_option?': type('string').describe(
                        'Webinar authentication option id.',
                      ),
                      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                      ),
                      'close_registration?': type('boolean').describe(
                        'Close registration after event date.',
                      ),
                      'contact_email?': type('string').describe('Contact email for registration'),
                      'contact_name?': type('string').describe('Contact name for registration'),
                      'email_language?': type('string').describe(
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      ),
                      'enforce_login?': type('boolean').describe(
                        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                      'enforce_login_domains?': type('string').describe(
                        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                      ),
                      'follow_up_absentees_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      }).describe('Send follow-up email to absentees.'),
                      'follow_up_attendees_email_notification?': type({
                        'enable?': type('boolean').describe(
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        ),
                        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      }).describe('Send follow-up email to attendees.'),
                      'global_dial_in_countries?': type('string[]').describe(
                        'List of global dial-in countries',
                      ),
                      'hd_video?': type('boolean').describe('Default to HD video.'),
                      'host_video?': type('boolean').describe(
                        'Start video when host joins webinar.',
                      ),
                      'meeting_authentication?': type('boolean').describe(
                        '`true`- Only authenticated users can join Webinar.',
                      ),
                      'notify_registrants?': type('boolean').describe(
                        'Send notification email to registrants when the host updates a webinar.',
                      ),
                      'on_demand?': type('boolean').describe('Make the webinar on-demand'),
                      'panelists_invitation_email_notification?': type('boolean').describe(
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      ),
                      'panelists_video?': type('boolean').describe(
                        'Start video when panelists join webinar.',
                      ),
                      'post_webinar_survey?': type('boolean').describe(
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      ),
                      'practice_session?': type('boolean').describe('Enable practice session.'),
                      'question_and_answer?': type({
                        'allow_anonymous_questions?': type('boolean').describe(
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        ),
                        'answer_questions?': type("'only' | 'all'").describe(
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        ),
                        'attendees_can_comment?': type('boolean').describe(
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        ),
                        'attendees_can_upvote?': type('boolean').describe(
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        ),
                        'enable?': type('boolean').describe(
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        ),
                      }).describe(
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                      ),
                      'registrants_confirmation_email?': type('boolean').describe(
                        'Send confirmation email to registrants',
                      ),
                      'registrants_email_notification?': type('boolean').describe(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                      'registrants_restrict_number?': type(
                        'number.integer >= 0 & number.integer <= 20000',
                      ).describe(
                        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                      ),
                      'registration_type?': type('1 | 2 | 3').describe(
                        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                      ),
                      'show_share_button?': type('boolean').describe(
                        'Show social share buttons on the registration page.',
                      ),
                      'survey_url?': type('string').describe('Survey url for post webinar survey'),
                    }).describe('Webinar settings.'),
                    'start_time?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Webinar start time in GMT/UTC.'),
                    'start_url?': type('string').describe(
                      '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                    ),
                    'timezone?': type('string').describe('Time zone to format start_time.'),
                    'topic?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe('Webinar topic.'),
                    'tracking_fields?': type(
                      type({
                        'field?': type('string').describe('Tracking fields type'),
                        'value?': type('string').describe('Tracking fields value'),
                      }),
                    )
                      .array()
                      .describe('Tracking fields'),
                    'type?': type('5 | 6 | 9').describe(
                      'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                    ),
                  }).describe('Webinar object.'),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nWebinar created.',
          headers: {
            'Content-Location': {
              description: 'Location of created Webinar',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`\nSubscription plan for webinar is missing. Enable webinar for this user once the subscription plan is added:{userId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a webinar',
      tags: ['Webinars'],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'json',
      type({
        'agenda?': type('string').describe('Webinar description.'),
        'duration?': type('number.integer').describe(
          'Webinar duration (minutes). Used for scheduled webinars only.',
        ),
        'password?': type('string').describe(
          'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
        ),
        'recurrence?': type({
          'end_date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
          'end_times?': type('number.integer <= 365').describe(
            'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
          ),
          'monthly_day?': type('number.integer').describe(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          ),
          'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          ),
          'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          ),
          'repeat_interval?': type('number.integer').describe(
            'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          ),
          type: type('1 | 2 | 3').describe(
            'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          ),
          'weekly_days?': type('string').describe(
            'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          ),
        }).describe(
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        ),
        'settings?': type({
          'allow_multiple_devices?': type('boolean').describe(
            'Allow attendees to join from multiple devices.',
          ),
          'alternative_hosts?': type('string').describe(
            'Alternative host emails or IDs. Multiple values separated by comma.',
          ),
          'approval_type?': type('0 | 1 | 2').describe(
            'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          ),
          'attendees_and_panelists_reminder_email_notification?': type({
            'enable?': type('boolean').describe(
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            ),
            'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
            ),
          }).describe('Send reminder email to attendees and panelists.'),
          'audio?': type("'both' | 'telephony' | 'voip'").describe(
            'Determine how participants can join the audio portion of the meeting.',
          ),
          'authentication_domains?': type('string').describe(
            'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          ),
          'authentication_option?': type('string').describe(
            'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          ),
          'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          ),
          'close_registration?': type('boolean').describe('Close registration after event date.'),
          'contact_email?': type('string').describe('Contact email for registration'),
          'contact_name?': type('string').describe('Contact name for registration'),
          'email_language?': type('string').describe(
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          ),
          'enforce_login?': type('boolean').describe(
            'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
          ),
          'enforce_login_domains?': type('string').describe(
            'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
          ),
          'follow_up_absentees_email_notification?': type({
            'enable?': type('boolean').describe(
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            ),
            'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            ),
          }).describe('Send follow-up email to absentees.'),
          'follow_up_attendees_email_notification?': type({
            'enable?': type('boolean').describe(
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            ),
            'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            ),
          }).describe('Send follow-up email to attendees.'),
          'global_dial_in_countries?': type('string[]').describe(
            'List of global dial-in countries',
          ),
          'hd_video?': type('boolean').describe('Default to HD video.'),
          'host_video?': type('boolean').describe('Start video when host joins webinar.'),
          'meeting_authentication?': type('boolean').describe(
            'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
          ),
          'on_demand?': type('boolean').describe('Make the webinar on-demand'),
          'panelists_invitation_email_notification?': type('boolean').describe(
            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          ),
          'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
          'post_webinar_survey?': type('boolean').describe(
            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          ),
          'practice_session?': type('boolean').describe('Enable practice session.'),
          'question_and_answer?': type({
            'allow_anonymous_questions?': type('boolean').describe(
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            ),
            'answer_questions?': type("'only' | 'all'").describe(
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            ),
            'attendees_can_comment?': type('boolean').describe(
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            ),
            'attendees_can_upvote?': type('boolean').describe(
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            ),
            'enable?': type('boolean').describe(
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
            ),
          }).describe(
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          ),
          'registrants_email_notification?': type('boolean').describe(
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          ),
          'registrants_restrict_number?': type(
            'number.integer >= 0 & number.integer <= 20000',
          ).describe(
            'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
          ),
          'registration_type?': type('1 | 2 | 3').describe(
            'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
          ),
          'show_share_button?': type('boolean').describe(
            'Show social share buttons on the registration page.',
          ),
          'survey_url?': type('string').describe('Survey url for post webinar survey'),
        }).describe('Create Webinar settings.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        ),
        'timezone?': type('string').describe(
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        ),
        'topic?': type('string').describe('Webinar topic.'),
        'tracking_fields?': type(
          type({
            field: type('string').describe('Tracking fields type'),
            'value?': type('string').describe('Tracking fields value'),
          }),
        )
          .array()
          .describe('Tracking fields'),
        'type?': type('5 | 6 | 9').describe(
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        ),
      })
        .describe('Base webinar object for sessions.')
        .describe('Webinar object.'),
    ),
    validator(
      'form',
      type({
        'agenda?': type('string').describe('Webinar description.'),
        'duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Webinar duration (minutes). Used for scheduled webinars only.'),
        'password?': type('string').describe(
          'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
        ),
        'recurrence?': type({
          'end_date_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
          'end_times?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer <= 365')
            .describe(
              'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
            ),
          'monthly_day?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            ),
          'monthly_week?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('-1 | 1 | 2 | 3 | 4')
            .describe(
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
            ),
          'monthly_week_day?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5 | 6 | 7')
            .describe(
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
            ),
          'repeat_interval?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            ),
          type: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            ),
          'weekly_days?': type('string').describe(
            'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          ),
        }).describe(
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        ),
        'settings?': type({
          'allow_multiple_devices?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Allow attendees to join from multiple devices.'),
          'alternative_hosts?': type('string').describe(
            'Alternative host emails or IDs. Multiple values separated by comma.',
          ),
          'approval_type?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2')
            .describe(
              'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
            ),
          'attendees_and_panelists_reminder_email_notification?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
              ),
            'type?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')
              .describe(
                '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              ),
          }).describe('Send reminder email to attendees and panelists.'),
          'audio?': type("'both' | 'telephony' | 'voip'").describe(
            'Determine how participants can join the audio portion of the meeting.',
          ),
          'authentication_domains?': type('string').describe(
            'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          ),
          'authentication_option?': type('string').describe(
            'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          ),
          'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          ),
          'close_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Close registration after event date.'),
          'contact_email?': type('string').describe('Contact email for registration'),
          'contact_name?': type('string').describe('Contact name for registration'),
          'email_language?': type('string').describe(
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          ),
          'enforce_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
            ),
          'enforce_login_domains?': type('string').describe(
            'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
          ),
          'follow_up_absentees_email_notification?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
              ),
            'type?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')
              .describe(
                '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              ),
          }).describe('Send follow-up email to absentees.'),
          'follow_up_attendees_email_notification?': type({
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
              ),
            'type?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')
              .describe(
                '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              ),
          }).describe('Send follow-up email to attendees.'),
          'global_dial_in_countries?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('List of global dial-in countries'),
          'hd_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Default to HD video.'),
          'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Start video when host joins webinar.'),
          'meeting_authentication?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            ),
          'on_demand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Make the webinar on-demand'),
          'panelists_invitation_email_notification?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            ),
          'panelists_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Start video when panelists join webinar.'),
          'post_webinar_survey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            ),
          'practice_session?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable practice session.'),
          'question_and_answer?': type({
            'allow_anonymous_questions?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
              ),
            'answer_questions?': type("'only' | 'all'").describe(
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            ),
            'attendees_can_comment?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
              ),
            'attendees_can_upvote?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
              ),
            'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
              ),
          }).describe(
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          ),
          'registrants_email_notification?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            ),
          'registrants_restrict_number?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 20000')
            .describe(
              'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
            ),
          'registration_type?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
            ),
          'show_share_button?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Show social share buttons on the registration page.'),
          'survey_url?': type('string').describe('Survey url for post webinar survey'),
        }).describe('Create Webinar settings.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
        ),
        'timezone?': type('string').describe(
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
        ),
        'topic?': type('string').describe('Webinar topic.'),
        'tracking_fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                field: type('string').describe('Tracking fields type'),
                'value?': type('string').describe('Tracking fields value'),
              }),
            ).array(),
          )
          .describe('Tracking fields'),
        'type?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('5 | 6 | 9')
          .describe(
            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
          ),
      })
        .describe('Base webinar object for sessions.')
        .describe('Webinar object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
