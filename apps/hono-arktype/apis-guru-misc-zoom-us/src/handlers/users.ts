import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/users/email', sValidator('query', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/me/zak', (c) => { throw new Error('Not implemented') })
  .get('/users/vanity_name', sValidator('query', type({ vanity_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'login_type?': "'0' | '1' | '99' | '100' | '101'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'login_type?': "'0' | '1' | '99' | '100' | '101'" })),
    sValidator(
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
    sValidator(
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
  .get('/users/:userId/assistants', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/assistants',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator(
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
  .delete('/users/:userId/assistants', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/assistants/:assistantId',
    sValidator('param', type({ userId: 'string', assistantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/email',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        email: type('string.email').describe(
          'User’s email. The length should be less than 128 characters.',
        ),
      }),
    ),
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/meetings',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator(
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
  .get('/users/:userId/pac', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/password',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        password: type('string').describe(
          'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        password: type('string').describe(
          'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/permissions', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/picture',
    sValidator('param', type({ userId: 'string' })),
    sValidator('form', type({ pic_file: type('File').describe("The file's path. ") })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/presence_status',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator(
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
  .get('/users/:userId/schedulers', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId/schedulers', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:userId/schedulers/:schedulerId',
    sValidator('param', type({ userId: 'string', schedulerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/settings',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'option?': "'meeting_authentication' | 'recording_authentication' | 'meeting_secuirty'",
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator('form', type({ 'file?': type('string').describe("Provide the file's path here.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/settings/virtual_backgrounds',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'file_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/status',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        action: type("'activate' | 'deactivate'").describe(
          'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
        ),
      }).describe('The action.'),
    ),
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
  .delete('/users/:userId/token', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/tsp', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/tsp',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'audio_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
          ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/webinars',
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
    sValidator('param', type({ userId: 'string' })),
    sValidator(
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
    sValidator(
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
