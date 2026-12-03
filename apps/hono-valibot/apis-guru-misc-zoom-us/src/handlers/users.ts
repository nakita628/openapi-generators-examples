import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['active', 'inactive', 'pending']), 'active'),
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
        role_id: v.optional(v.string()),
        page_number: v.optional(v.string()),
        include_fields: v.optional(v.string()),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['create', 'autoCreate', 'custCreate', 'ssoCreate']),
          v.description(
            'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
          ),
        ),
        user_info: v.optional(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('User email address.'),
            ),
            first_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("User's first name: cannot contain more than 5 Chinese words."),
              ),
            ),
            last_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("User's last name: cannot contain more than 5 Chinese words."),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(32)),
                v.description(
                  "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
              v.description(
                'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              ),
            ),
          }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        action: v.pipe(
          v.picklist(['create', 'autoCreate', 'custCreate', 'ssoCreate']),
          v.description(
            'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
          ),
        ),
        user_info: v.optional(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('User email address.'),
            ),
            first_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("User's first name: cannot contain more than 5 Chinese words."),
              ),
            ),
            last_name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(64)),
                v.description("User's last name: cannot contain more than 5 Chinese words."),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(32)),
                v.description(
                  "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
                ),
              ),
            ),
            type: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 99] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
              ),
              v.description(
                'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/email', sValidator('query', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/me/zak', (c) => { throw new Error('Not implemented') })
  .get('/users/vanity_name', sValidator('query', v.object({ vanity_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ login_type: v.picklist(['0', '1', '99', '100', '101']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        action: v.optional(v.picklist(['disassociate', 'delete']), 'disassociate'),
        transfer_email: v.optional(v.string()),
        transfer_meeting: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        transfer_webinar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        transfer_recording: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ login_type: v.picklist(['0', '1', '99', '100', '101']) })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          cms_user_id: v.optional(v.pipe(v.string(), v.description('Kaltura user ID.'))),
          company: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description("User's company.")),
          ),
          custom_attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.description('Identifier for the custom attribute.')),
                  name: v.pipe(v.string(), v.description('Name of the custom attribute.')),
                  value: v.pipe(v.string(), v.description('Value of the custom attribute.')),
                }),
              ),
              v.description('Custom attribute(s) of the user.'),
            ),
          ),
          dept: v.optional(
            v.pipe(v.string(), v.description('Department for user profile: use for report.')),
          ),
          first_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("User's first name. Cannot contain more than 5 Chinese characters."),
            ),
          ),
          group_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
              ),
            ),
          ),
          host_key: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(10)),
              v.description('Host key. It should be a 6-10 digit number.'),
            ),
          ),
          job_title: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description("User's job title.")),
          ),
          language: v.optional(v.pipe(v.string(), v.description('language'))),
          last_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("User's last name. Cannot contain more than 5 Chinese characters."),
            ),
          ),
          location: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description("User's location.")),
          ),
          manager: v.optional(
            v.pipe(v.pipe(v.string(), v.email()), v.description('The manager for the user.')),
          ),
          phone_country: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
              ),
            ),
          ),
          phone_number: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
              ),
            ),
          ),
          phone_numbers: v.optional(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                  ),
                ),
                country: v.pipe(
                  v.string(),
                  v.description(
                    '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                  ),
                ),
                number: v.pipe(v.string(), v.description('Phone number of the user.')),
              }),
            ),
          ),
          pmi: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Personal meeting ID: length must be 10.'),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
              ),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
              v.description(
                'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              ),
            ),
          ),
          use_pmi: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Use Personal Meeting ID for instant meetings.'),
          ),
          vanity_name: v.optional(v.pipe(v.string(), v.description('Personal meeting room name.'))),
        }),
        v.description('The user update object represents a user on Zoom.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          cms_user_id: v.optional(v.pipe(v.string(), v.description('Kaltura user ID.'))),
          company: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description("User's company.")),
          ),
          custom_attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.description('Identifier for the custom attribute.')),
                  name: v.pipe(v.string(), v.description('Name of the custom attribute.')),
                  value: v.pipe(v.string(), v.description('Value of the custom attribute.')),
                }),
              ),
              v.description('Custom attribute(s) of the user.'),
            ),
          ),
          dept: v.optional(
            v.pipe(v.string(), v.description('Department for user profile: use for report.')),
          ),
          first_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("User's first name. Cannot contain more than 5 Chinese characters."),
            ),
          ),
          group_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
              ),
            ),
          ),
          host_key: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(10)),
              v.description('Host key. It should be a 6-10 digit number.'),
            ),
          ),
          job_title: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description("User's job title.")),
          ),
          language: v.optional(v.pipe(v.string(), v.description('language'))),
          last_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description("User's last name. Cannot contain more than 5 Chinese characters."),
            ),
          ),
          location: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description("User's location.")),
          ),
          manager: v.optional(
            v.pipe(v.pipe(v.string(), v.email()), v.description('The manager for the user.')),
          ),
          phone_country: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
              ),
            ),
          ),
          phone_number: v.optional(
            v.pipe(
              v.string(),
              v.description(
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
              ),
            ),
          ),
          phone_numbers: v.optional(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                  ),
                ),
                country: v.pipe(
                  v.string(),
                  v.description(
                    '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                  ),
                ),
                number: v.pipe(v.string(), v.description('Phone number of the user.')),
              }),
            ),
          ),
          pmi: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Personal meeting ID: length must be 10.'),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
              ),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 99] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
              ),
              v.description(
                'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              ),
            ),
          ),
          use_pmi: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Use Personal Meeting ID for instant meetings.'),
          ),
          vanity_name: v.optional(v.pipe(v.string(), v.description('Personal meeting room name.'))),
        }),
        v.description('The user update object represents a user on Zoom.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/assistants',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/assistants',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            assistants: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description("Assistant's email address.")),
                    id: v.pipe(v.string(), v.description("Assistant's user ID.")),
                  }),
                ),
              ),
              v.description("List of User's assistants."),
            ),
          }),
        ),
        v.description("List of user's assistants."),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            assistants: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(v.string(), v.description("Assistant's email address.")),
                      id: v.pipe(v.string(), v.description("Assistant's user ID.")),
                    }),
                  ),
                ),
              ),
              v.description("List of User's assistants."),
            ),
          }),
        ),
        v.description("List of user's assistants."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/assistants',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/assistants/:assistantId',
    sValidator('param', v.object({ userId: v.string(), assistantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/email',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('User’s email. The length should be less than 128 characters.'),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('User’s email. The length should be less than 128 characters.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/meeting_templates',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/meetings',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.optional(v.picklist(['scheduled', 'live', 'upcoming']), 'live'),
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
        page_number: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/meetings',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          agenda: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description('Meeting description.'),
            ),
          ),
          duration: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
            ),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10)),
              v.description(
                'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              ),
            ),
          ),
          recurrence: v.optional(
            v.pipe(
              v.object({
                end_date_time: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                    ),
                  ),
                ),
                end_times: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                  v.description(
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  ),
                ),
                monthly_day: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 1),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  ),
                ),
                monthly_week: v.optional(
                  v.pipe(
                    v.union([
                      v.literal(-1),
                      v.literal(1),
                      v.literal(2),
                      v.literal(3),
                      v.literal(4),
                    ]),
                    v.description(
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                    ),
                  ),
                ),
                monthly_week_day: v.optional(
                  v.pipe(
                    v.union([
                      v.literal(1),
                      v.literal(2),
                      v.literal(3),
                      v.literal(4),
                      v.literal(5),
                      v.literal(6),
                      v.literal(7),
                    ]),
                    v.description(
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                    ),
                  ),
                ),
                repeat_interval: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                    ),
                  ),
                ),
                type: v.pipe(
                  v.union([v.literal(1), v.literal(2), v.literal(3)]),
                  v.description(
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                  ),
                ),
                weekly_days: v.pipe(
                  v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                  v.description(
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  ),
                ),
              }),
              v.description(
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
              ),
            ),
          ),
          schedule_for: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
              ),
            ),
          ),
          settings: v.optional(
            v.pipe(
              v.object({
                additional_data_center_regions: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
                    ),
                  ),
                ),
                allow_multiple_devices: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                    ),
                  ),
                ),
                alternative_hosts: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Alternative host's emails or IDs: multiple values separated by a comma.",
                    ),
                  ),
                ),
                alternative_hosts_email_notification: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description(
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  ),
                ),
                approval_type: v.pipe(
                  v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                  v.description(
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  ),
                ),
                approved_or_denied_countries_or_regions: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        approved_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can join this meeting. ',
                          ),
                        ),
                        denied_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can not join this meeting. ',
                          ),
                        ),
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                          ),
                        ),
                        method: v.pipe(
                          v.picklist(['approve', 'deny']),
                          v.description(
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                    ),
                  ),
                ),
                audio: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  ),
                ),
                authentication_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                    ),
                  ),
                ),
                authentication_option: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                    ),
                  ),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                          ),
                        ),
                        rooms: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the breakout room.'),
                                ),
                                participants: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Email addresses of the participants who are to be assigned to the breakout room.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Create room(s).'),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                    ),
                  ),
                ),
                close_registration: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Close registration after event date'),
                ),
                cn_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in China.'),
                ),
                contact_email: v.optional(
                  v.pipe(v.string(), v.description('Contact email for registration')),
                ),
                contact_name: v.optional(
                  v.pipe(v.string(), v.description('Contact name for registration')),
                ),
                encryption_type: v.optional(
                  v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                ),
                global_dial_in_countries: v.optional(
                  v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                ),
                host_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when the host joins the meeting.'),
                  ),
                ),
                in_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in India.'),
                ),
                jbh_time: v.optional(
                  v.pipe(
                    v.union([v.literal(0), v.literal(5), v.literal(10)]),
                    v.description(
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    ),
                  ),
                ),
                join_before_host: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
                  ),
                ),
                language_interpretation: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                          ),
                        ),
                        interpreters: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                email: v.pipe(
                                  v.pipe(v.string(), v.email()),
                                  v.description('Email address of the interpreter.'),
                                ),
                                languages: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Information associated with the interpreter.'),
                        ),
                      }),
                    ),
                    v.description(
                      "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                    ),
                  ),
                ),
                meeting_authentication: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                    ),
                  ),
                ),
                mute_upon_entry: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Mute participants upon entry.'),
                ),
                participant_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when participants join the meeting.'),
                  ),
                ),
                registrants_email_notification: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    ),
                  ),
                ),
                registration_type: v.pipe(
                  v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                  v.description(
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  ),
                ),
                show_share_button: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                    ),
                  ),
                ),
                use_pmi: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
                  ),
                ),
                waiting_room: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
                    ),
                  ),
                ),
                watermark: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Add watermark when viewing a shared screen.'),
                ),
              }),
              v.description('Meeting settings.'),
            ),
          ),
          start_time: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
              ),
            ),
          ),
          template_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
              ),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
              ),
            ),
          ),
          topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
          tracking_fields: v.optional(
            v.pipe(
              v.array(
                v.object({
                  field: v.pipe(v.string(), v.description('Label of the tracking field.')),
                  value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
                }),
              ),
              v.description('Tracking fields'),
            ),
          ),
          type: v.pipe(
            v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
            v.description(
              'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            ),
          ),
        }),
        v.description('Base object for meeting.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          agenda: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2000)),
              v.description('Meeting description.'),
            ),
          ),
          duration: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
            ),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10)),
              v.description(
                'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
              ),
            ),
          ),
          recurrence: v.optional(
            v.pipe(
              v.object({
                end_date_time: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                    ),
                  ),
                ),
                end_times: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', maximum: 365 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.maxValue(365),
                    ),
                    '1',
                  ),
                  v.description(
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                  ),
                  v.metadata({ default: 1 }),
                ),
                monthly_day: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    '1',
                  ),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  ),
                  v.metadata({ default: 1 }),
                ),
                monthly_week: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', enum: [-1, 1, 2, 3, 4] }),
                      v.transform((input) => Number(input)),
                      v.union([
                        v.literal(-1),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                      ]),
                    ),
                    v.description(
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                    ),
                  ),
                ),
                monthly_week_day: v.optional(
                  v.pipe(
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
                    v.description(
                      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                    ),
                  ),
                ),
                repeat_interval: v.optional(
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
                      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                    ),
                  ),
                ),
                type: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                    v.transform((input) => Number(input)),
                    v.union([v.literal(1), v.literal(2), v.literal(3)]),
                  ),
                  v.description(
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                  ),
                ),
                weekly_days: v.pipe(
                  v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                  v.description(
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                  ),
                ),
              }),
              v.description(
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
              ),
            ),
          ),
          schedule_for: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
              ),
            ),
          ),
          settings: v.optional(
            v.pipe(
              v.object({
                additional_data_center_regions: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description(
                      'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
                    ),
                  ),
                ),
                allow_multiple_devices: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                    ),
                  ),
                ),
                alternative_hosts: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Alternative host's emails or IDs: multiple values separated by a comma.",
                    ),
                  ),
                ),
                alternative_hosts_email_notification: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'true',
                  ),
                  v.description(
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  ),
                ),
                approval_type: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                      v.transform((input) => Number(input)),
                      v.union([v.literal(0), v.literal(1), v.literal(2)]),
                    ),
                    '2',
                  ),
                  v.description(
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  ),
                  v.metadata({ default: 2 }),
                ),
                approved_or_denied_countries_or_regions: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        approved_list: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'List of countries/regions from where participants can join this meeting. ',
                          ),
                        ),
                        denied_list: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'List of countries/regions from where participants can not join this meeting. ',
                          ),
                        ),
                        enable: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                          ),
                        ),
                        method: v.pipe(
                          v.picklist(['approve', 'deny']),
                          v.description(
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                    ),
                  ),
                ),
                audio: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  ),
                ),
                authentication_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                    ),
                  ),
                ),
                authentication_option: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                    ),
                  ),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                          ),
                        ),
                        rooms: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Name of the breakout room.'),
                                  ),
                                  participants: v.pipe(
                                    v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(v.string()),
                                    ),
                                    v.description(
                                      'Email addresses of the participants who are to be assigned to the breakout room.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          ),
                          v.description('Create room(s).'),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                    ),
                  ),
                ),
                close_registration: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Close registration after event date'),
                ),
                cn_meeting: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Host meeting in China.'),
                ),
                contact_email: v.optional(
                  v.pipe(v.string(), v.description('Contact email for registration')),
                ),
                contact_name: v.optional(
                  v.pipe(v.string(), v.description('Contact name for registration')),
                ),
                encryption_type: v.optional(
                  v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                ),
                global_dial_in_countries: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('List of global dial-in countries'),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Start video when the host joins the meeting.'),
                  ),
                ),
                in_meeting: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Host meeting in India.'),
                ),
                jbh_time: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', enum: [0, 5, 10] }),
                      v.transform((input) => Number(input)),
                      v.union([v.literal(0), v.literal(5), v.literal(10)]),
                    ),
                    v.description(
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    ),
                  ),
                ),
                join_before_host: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
                  ),
                ),
                language_interpretation: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                          ),
                        ),
                        interpreters: v.pipe(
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
                                    v.description('Email address of the interpreter.'),
                                  ),
                                  languages: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          ),
                          v.description('Information associated with the interpreter.'),
                        ),
                      }),
                    ),
                    v.description(
                      "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                    ),
                  ),
                ),
                meeting_authentication: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                    ),
                  ),
                ),
                mute_upon_entry: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Mute participants upon entry.'),
                ),
                participant_video: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Start video when participants join the meeting.'),
                  ),
                ),
                registrants_email_notification: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    ),
                  ),
                ),
                registration_type: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                      v.transform((input) => Number(input)),
                      v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    ),
                    '1',
                  ),
                  v.description(
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  ),
                  v.metadata({ default: 1 }),
                ),
                show_share_button: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                    ),
                  ),
                ),
                use_pmi: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
                  ),
                ),
                waiting_room: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
                    ),
                  ),
                ),
                watermark: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Add watermark when viewing a shared screen.'),
                ),
              }),
              v.description('Meeting settings.'),
            ),
          ),
          start_time: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
              ),
            ),
          ),
          template_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
              ),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
              ),
            ),
          ),
          topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
          tracking_fields: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.object({
                    field: v.pipe(v.string(), v.description('Label of the tracking field.')),
                    value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
                  }),
                ),
              ),
              v.description('Tracking fields'),
            ),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [1, 2, 3, 8] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]),
              ),
              '2',
            ),
            v.description(
              'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            ),
            v.metadata({ default: 2 }),
          ),
        }),
        v.description('Base object for meeting.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/pac', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.object({
        password: v.pipe(
          v.string(),
          v.description(
            'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        password: v.pipe(
          v.string(),
          v.description(
            'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/permissions',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/picture',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'form',
      v.object({ pic_file: v.pipe(v.file(), v.description("The file's path. ")) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/presence_status',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          duration: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(1440)),
            v.description(
              "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
            ),
          ),
          status: v.pipe(
            v.picklist(['Do_No_Disturb', 'Away', 'Available']),
            v.description(
              'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          duration: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 20, maximum: 1440 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(20),
              v.maxValue(1440),
            ),
            v.description(
              "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
            ),
          ),
          status: v.pipe(
            v.picklist(['Do_No_Disturb', 'Away', 'Available']),
            v.description(
              'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/recordings',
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
        mc: v.optional(v.string(), 'false'),
        trash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
        trash_type: v.optional(v.string(), 'meeting_recordings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/schedulers',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/schedulers',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/schedulers/:schedulerId',
    sValidator('param', v.object({ userId: v.string(), schedulerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/settings',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          login_type: v.picklist(['0', '1', '99', '100', '101']),
          option: v.picklist(['meeting_authentication', 'recording_authentication']),
          custom_query_fields: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/settings',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          option: v.picklist([
            'meeting_authentication',
            'recording_authentication',
            'meeting_secuirty',
          ]),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            email_notification: v.pipe(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('When an alternative host is set or removed from a meeting.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('When a meeting is cancelled.'),
                ),
                jbh_reminder: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('When attendees join meeting before host.'),
                ),
                schedule_for_reminder: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
              v.description(''),
            ),
            feature: v.pipe(
              v.partial(
                v.object({
                  large_meeting: v.pipe(
                    v.boolean(),
                    v.description(
                      'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                    ),
                  ),
                  large_meeting_capacity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                    ),
                  ),
                  meeting_capacity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                    ),
                  ),
                  webinar: v.pipe(
                    v.boolean(),
                    v.description('Enable Webinar feature for the user.'),
                  ),
                  webinar_capacity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                    ),
                  ),
                  zoom_phone: v.pipe(v.boolean(), v.description('Zoom phone feature.')),
                }),
              ),
              v.description(''),
            ),
            in_meeting: v.pipe(
              v.object({
                allow_live_streaming: v.optional(
                  v.pipe(v.boolean(), v.description('Allow live streaming.')),
                ),
                annotation: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Allow participants to use annotation tools.'),
                ),
                attendee_on_hold: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  ),
                ),
                auto_saving_chat: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Auto save all in-meeting chats.'),
                ),
                breakout_room: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow host to split meeting participants into separate breakout rooms.',
                  ),
                ),
                chat: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable chat during meeting for all participants.'),
                ),
                closed_caption: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable closed captions.'),
                ),
                co_host: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Allow the host to add co-hosts.'),
                ),
                custom_data_center_regions: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                    ),
                  ),
                ),
                custom_live_streaming_service: v.optional(
                  v.pipe(v.boolean(), v.description('Allow custom live streaming.')),
                ),
                custom_service_instructions: v.optional(
                  v.pipe(v.string(), v.description('Custom service instructions.')),
                ),
                data_center_regions: v.optional(
                  v.pipe(
                    v.union([
                      v.literal('HK'),
                      v.literal('AU'),
                      v.literal('IN'),
                      v.literal('TY'),
                      v.literal('CN'),
                      v.literal('US'),
                      v.literal('CA'),
                      v.literal('DE'),
                      v.literal('NL'),
                      v.literal('LA'),
                    ]),
                    v.description(
                      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                    ),
                  ),
                ),
                e2e_encryption: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                    ),
                  ),
                ),
                entry_exit_chime: v.pipe(
                  v.optional(v.picklist(['host', 'all', 'none']), 'all'),
                  v.description(
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                  ),
                ),
                far_end_camera_control: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Allow another user to take control of the camera.'),
                ),
                feedback: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Enable option to send feedback to Zoom at the end of the meeting.',
                  ),
                ),
                file_transfer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                    ),
                  ),
                ),
                group_hd: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable group HD video.'),
                ),
                non_verbal_feedback: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable non-verbal feedback through screens.'),
                ),
                polling: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Add polls to the meeting controls.'),
                ),
                private_chat: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable 1:1 private chat between participants during meetings.'),
                ),
                record_play_voice: v.optional(
                  v.pipe(v.boolean(), v.description('Record and play their own voice.')),
                ),
                remote_control: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable remote control during screensharing.'),
                ),
                remote_support: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Allow host to provide 1:1 remote support to a participant.'),
                ),
                request_permission_to_unmute: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                    ),
                  ),
                ),
                screen_sharing: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow host and participants to share their screen or content during meetings\n',
                    ),
                  ),
                ),
                share_dual_camera: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Share dual camera (deprecated).'),
                ),
                show_meeting_control_toolbar: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Always show meeting controls during a meeting.'),
                  ),
                ),
                virtual_background: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable virtual background.'),
                ),
                virtual_background_settings: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        allow_upload_custom: v.pipe(
                          v.boolean(),
                          v.description('Allow user to upload custom backgrounds.'),
                        ),
                        allow_videos: v.pipe(
                          v.boolean(),
                          v.description('Allow use of videos for virtual backgrounds.'),
                        ),
                        enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        files: v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Unique identifier of the file.'),
                              ),
                              is_default: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Indicates whether or not this file is the default virtual background file.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('File name.')),
                              size: v.pipe(v.string(), v.description('File size.')),
                              type: v.pipe(v.string(), v.description('File type.')),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('Settings to manage virtual background.'),
                  ),
                ),
                waiting_room: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                  ),
                ),
                who_can_share_screen: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                who_can_share_screen_when_someone_is_sharing: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                workplace_by_facebook: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow livestreaming by host through Workplace by Facebook.'),
                  ),
                ),
              }),
              v.description(''),
            ),
            profile: v.partial(
              v.object({
                recording_storage_location: v.partial(
                  v.object({
                    allowed_values: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                  }),
                ),
              }),
            ),
            recording: v.pipe(
              v.object({
                ask_host_to_confirm_disclaimer: v.optional(
                  v.pipe(v.boolean(), v.description('Ask host to confirm the disclaimer.')),
                ),
                ask_participants_to_consent_disclaimer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                    ),
                  ),
                ),
                auto_delete_cmr: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Auto delete cloud recordings.'),
                ),
                auto_delete_cmr_days: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60)),
                    v.description('A specified number of days of auto delete cloud recordings.'),
                  ),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'local'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                cloud_recording: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Cloud recording.'),
                ),
                host_pause_stop_recording: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host can pause/stop the auto recording in the cloud.'),
                ),
                ip_address_access_control: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                        ),
                        ip_addresses_or_ranges: v.pipe(
                          v.string(),
                          v.description(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                    ),
                  ),
                ),
                local_recording: v.optional(v.pipe(v.boolean(), v.description('Local recording.'))),
                record_audio_file: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Record an audio only file.'),
                ),
                record_gallery_view: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Record the gallery view.'),
                ),
                record_speaker_view: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Record the active speaker view.'),
                ),
                recording_audio_transcript: v.optional(
                  v.pipe(v.boolean(), v.description('Audio transcript.')),
                ),
                recording_disclaimer: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Show a disclaimer to participants before a recording starts\n'),
                  ),
                ),
                recording_password_requirement: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer(), v.maxValue(10)),
                          v.description('Minimum required length for the passcode.'),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not passcode must contain only numeric characters.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                    ),
                  ),
                ),
                save_chat_text: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Save chat text from the meeting.'),
                ),
                show_timestamp: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Show timestamp on video.'),
                ),
              }),
              v.description(''),
            ),
            schedule_meeting: v.pipe(
              v.object({
                audio_type: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'voip'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                  ),
                ),
                default_password_for_scheduled_meetings: v.optional(
                  v.pipe(v.string(), v.description('Passcode for already scheduled meetings\n')),
                ),
                embed_password_in_join_link: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                    ),
                  ),
                ),
                force_pmi_jbh_password: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for personal meetings if attendees can join before host.',
                    ),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(v.boolean(), v.description('Start meetings with host video on.')),
                ),
                join_before_host: v.optional(
                  v.pipe(v.boolean(), v.description('Join the meeting before host arrives.')),
                ),
                meeting_password_requirement: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                        have_letter: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                        ),
                        have_number: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                        ),
                        have_upper_and_lower_characters: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                        ),
                        only_allow_numeric: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.boolean(),
                          v.description(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                    ),
                  ),
                ),
                participants_video: v.optional(
                  v.pipe(v.boolean(), v.description('Start meetings with participants video on.')),
                ),
                personal_meeting: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                    ),
                  ),
                ),
                pmi_password: v.optional(v.pipe(v.string(), v.description('PMI passcode\n'))),
                pstn_password_protected: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Generate and require passcode for participants joining by phone.',
                    ),
                  ),
                ),
                require_password_for_instant_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_pmi_meetings: v.optional(
                  v.pipe(
                    v.picklist(['jbh_only', 'all', 'none']),
                    v.description(
                      'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode for meetings which have already been scheduled\n',
                    ),
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                use_pmi_for_instant_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                    ),
                  ),
                ),
                use_pmi_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
                  ),
                ),
              }),
              v.description(''),
            ),
            telephony: v.object({
              audio_conference_info: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
                v.description('Third party audio conference info.'),
              ),
              show_international_numbers_link: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Show the international numbers link on the invitation email.'),
                ),
              ),
              telephony_regions: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      selection_values: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Indicates where most of the participants call into or call from duriing a meeting.',
                  ),
                ),
              ),
              third_party_audio: v.optional(
                v.pipe(v.boolean(), v.description('Third party audio conference.')),
              ),
            }),
            tsp: v.pipe(
              v.partial(
                v.object({
                  call_out: v.pipe(v.boolean(), v.description('Call Out')),
                  call_out_countries: v.pipe(
                    v.array(v.any()),
                    v.description('Call Out Countries/Regions'),
                  ),
                  show_international_numbers_link: v.pipe(
                    v.boolean(),
                    v.description('Show international numbers link on the invitation email'),
                  ),
                }),
              ),
              v.description('Account Settings: TSP.'),
            ),
          }),
        ),
        v.union([
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.boolean(),
                      v.description('Authentication default option'),
                    ),
                    domains: v.pipe(v.string(), v.description('Authentication domains')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist([
                        'enforce_login',
                        'enforce_login_with_same_account',
                        'enforce_login_with_domains',
                      ]),
                      v.description(
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                      ),
                    ),
                  }),
                ),
                v.description('Meeting Authentication Options'),
              ),
              meeting_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can join meetings'),
              ),
            }),
          ),
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.boolean(),
                      v.description('Authentication default option'),
                    ),
                    domians: v.pipe(v.string(), v.description('Authentication domians')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                      v.description('Authentication type'),
                    ),
                  }),
                ),
                v.description('Authentication Options'),
              ),
              recording_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can view cloud recordings'),
              ),
            }),
          ),
        ]),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.boolean(),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
                meeting_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.union([
                        v.literal(0),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                        v.literal(8),
                      ]),
                      have_letter: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.partial(
          v.object({
            email_notification: v.pipe(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('When an alternative host is set or removed from a meeting.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('When a meeting is cancelled.'),
                ),
                jbh_reminder: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('When attendees join meeting before host.'),
                ),
                schedule_for_reminder: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
              v.description(''),
            ),
            feature: v.pipe(
              v.partial(
                v.object({
                  large_meeting: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                    ),
                  ),
                  large_meeting_capacity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                    ),
                  ),
                  meeting_capacity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                    ),
                  ),
                  webinar: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Enable Webinar feature for the user.'),
                  ),
                  webinar_capacity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                    ),
                  ),
                  zoom_phone: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Zoom phone feature.'),
                  ),
                }),
              ),
              v.description(''),
            ),
            in_meeting: v.pipe(
              v.object({
                allow_live_streaming: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow live streaming.'),
                  ),
                ),
                annotation: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Allow participants to use annotation tools.'),
                ),
                attendee_on_hold: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                  ),
                ),
                auto_saving_chat: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Auto save all in-meeting chats.'),
                ),
                breakout_room: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Allow host to split meeting participants into separate breakout rooms.',
                  ),
                ),
                chat: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable chat during meeting for all participants.'),
                ),
                closed_caption: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable closed captions.'),
                ),
                co_host: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Allow the host to add co-hosts.'),
                ),
                custom_data_center_regions: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                    ),
                  ),
                ),
                custom_live_streaming_service: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow custom live streaming.'),
                  ),
                ),
                custom_service_instructions: v.optional(
                  v.pipe(v.string(), v.description('Custom service instructions.')),
                ),
                data_center_regions: v.optional(
                  v.pipe(
                    v.union([
                      v.literal('HK'),
                      v.literal('AU'),
                      v.literal('IN'),
                      v.literal('TY'),
                      v.literal('CN'),
                      v.literal('US'),
                      v.literal('CA'),
                      v.literal('DE'),
                      v.literal('NL'),
                      v.literal('LA'),
                    ]),
                    v.description(
                      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                    ),
                  ),
                ),
                e2e_encryption: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                    ),
                  ),
                ),
                entry_exit_chime: v.pipe(
                  v.optional(v.picklist(['host', 'all', 'none']), 'all'),
                  v.description(
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                  ),
                ),
                far_end_camera_control: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Allow another user to take control of the camera.'),
                ),
                feedback: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Enable option to send feedback to Zoom at the end of the meeting.',
                  ),
                ),
                file_transfer: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                    ),
                  ),
                ),
                group_hd: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable group HD video.'),
                ),
                non_verbal_feedback: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable non-verbal feedback through screens.'),
                ),
                polling: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Add polls to the meeting controls.'),
                ),
                private_chat: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable 1:1 private chat between participants during meetings.'),
                ),
                record_play_voice: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Record and play their own voice.'),
                  ),
                ),
                remote_control: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable remote control during screensharing.'),
                ),
                remote_support: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Allow host to provide 1:1 remote support to a participant.'),
                ),
                request_permission_to_unmute: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                    ),
                  ),
                ),
                screen_sharing: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Allow host and participants to share their screen or content during meetings\n',
                    ),
                  ),
                ),
                share_dual_camera: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Share dual camera (deprecated).'),
                ),
                show_meeting_control_toolbar: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Always show meeting controls during a meeting.'),
                  ),
                ),
                virtual_background: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Enable virtual background.'),
                ),
                virtual_background_settings: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        allow_upload_custom: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Allow user to upload custom backgrounds.'),
                        ),
                        allow_videos: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Allow use of videos for virtual backgrounds.'),
                        ),
                        enable: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Enable virtual background.'),
                        ),
                        files: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('Unique identifier of the file.'),
                                ),
                                is_default: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.description(
                                    'Indicates whether or not this file is the default virtual background file.',
                                  ),
                                ),
                                name: v.pipe(v.string(), v.description('File name.')),
                                size: v.pipe(v.string(), v.description('File size.')),
                                type: v.pipe(v.string(), v.description('File type.')),
                              }),
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description('Settings to manage virtual background.'),
                  ),
                ),
                waiting_room: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                  ),
                ),
                who_can_share_screen: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                who_can_share_screen_when_someone_is_sharing: v.optional(
                  v.pipe(
                    v.picklist(['host', 'all']),
                    v.description(
                      'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                    ),
                  ),
                ),
                workplace_by_facebook: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Allow livestreaming by host through Workplace by Facebook.'),
                  ),
                ),
              }),
              v.description(''),
            ),
            profile: v.partial(
              v.object({
                recording_storage_location: v.partial(
                  v.object({
                    allowed_values: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description(
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                  }),
                ),
              }),
            ),
            recording: v.pipe(
              v.object({
                ask_host_to_confirm_disclaimer: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Ask host to confirm the disclaimer.'),
                  ),
                ),
                ask_participants_to_consent_disclaimer: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                    ),
                  ),
                ),
                auto_delete_cmr: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Auto delete cloud recordings.'),
                ),
                auto_delete_cmr_days: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 60 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(60),
                    ),
                    v.description('A specified number of days of auto delete cloud recordings.'),
                  ),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'local'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                cloud_recording: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Cloud recording.'),
                ),
                host_pause_stop_recording: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Host can pause/stop the auto recording in the cloud.'),
                ),
                ip_address_access_control: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                          ),
                        ),
                        ip_addresses_or_ranges: v.pipe(
                          v.string(),
                          v.description(
                            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                    ),
                  ),
                ),
                local_recording: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Local recording.'),
                  ),
                ),
                record_audio_file: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Record an audio only file.'),
                ),
                record_gallery_view: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Record the gallery view.'),
                ),
                record_speaker_view: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Record the active speaker view.'),
                ),
                recording_audio_transcript: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Audio transcript.'),
                  ),
                ),
                recording_disclaimer: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Show a disclaimer to participants before a recording starts\n'),
                  ),
                ),
                recording_password_requirement: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        have_letter: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                          ),
                        ),
                        have_number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', maximum: 10 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.maxValue(10),
                          ),
                          v.description('Minimum required length for the passcode.'),
                        ),
                        only_allow_numeric: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Indicates whether or not passcode must contain only numeric characters.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                    ),
                  ),
                ),
                save_chat_text: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Save chat text from the meeting.'),
                ),
                show_timestamp: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Show timestamp on video.'),
                ),
              }),
              v.description(''),
            ),
            schedule_meeting: v.pipe(
              v.object({
                audio_type: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'voip'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                  ),
                ),
                default_password_for_scheduled_meetings: v.optional(
                  v.pipe(v.string(), v.description('Passcode for already scheduled meetings\n')),
                ),
                embed_password_in_join_link: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                    ),
                  ),
                ),
                force_pmi_jbh_password: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Require a passcode for personal meetings if attendees can join before host.',
                    ),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Start meetings with host video on.'),
                  ),
                ),
                join_before_host: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Join the meeting before host arrives.'),
                  ),
                ),
                meeting_password_requirement: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        consecutive_characters_length: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 4, 5, 6, 7, 8] }),
                          v.transform((input) => Number(input)),
                          v.union([
                            v.literal(0),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                            v.literal(8),
                          ]),
                        ),
                        have_letter: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                          ),
                        ),
                        have_number: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                          ),
                        ),
                        have_special_character: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                          ),
                        ),
                        have_upper_and_lower_characters: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                          ),
                        ),
                        length: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.description(
                            'The minimum length that the meeting/webinar passcode needs to have.',
                          ),
                        ),
                        only_allow_numeric: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                          ),
                        ),
                        weak_enhance_detection: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                    ),
                  ),
                ),
                participants_video: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Start meetings with participants video on.'),
                  ),
                ),
                personal_meeting: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                    ),
                  ),
                ),
                pmi_password: v.optional(v.pipe(v.string(), v.description('PMI passcode\n'))),
                pstn_password_protected: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Generate and require passcode for participants joining by phone.',
                    ),
                  ),
                ),
                require_password_for_instant_meetings: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_pmi_meetings: v.optional(
                  v.pipe(
                    v.picklist(['jbh_only', 'all', 'none']),
                    v.description(
                      'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                require_password_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Require a passcode for meetings which have already been scheduled\n',
                    ),
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                    ),
                  ),
                ),
                use_pmi_for_instant_meetings: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                    ),
                  ),
                ),
                use_pmi_for_scheduled_meetings: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
                  ),
                ),
              }),
              v.description(''),
            ),
            telephony: v.object({
              audio_conference_info: v.pipe(
                v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
                v.description('Third party audio conference info.'),
              ),
              show_international_numbers_link: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Show the international numbers link on the invitation email.'),
                ),
              ),
              telephony_regions: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      selection_values: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Indicates where most of the participants call into or call from duriing a meeting.',
                  ),
                ),
              ),
              third_party_audio: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Third party audio conference.'),
                ),
              ),
            }),
            tsp: v.pipe(
              v.partial(
                v.object({
                  call_out: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Call Out'),
                  ),
                  call_out_countries: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.any()),
                    ),
                    v.description('Call Out Countries/Regions'),
                  ),
                  show_international_numbers_link: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Show international numbers link on the invitation email'),
                  ),
                }),
              ),
              v.description('Account Settings: TSP.'),
            ),
          }),
        ),
        v.union([
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Authentication default option'),
                    ),
                    domains: v.pipe(v.string(), v.description('Authentication domains')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist([
                        'enforce_login',
                        'enforce_login_with_same_account',
                        'enforce_login_with_domains',
                      ]),
                      v.description(
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                      ),
                    ),
                  }),
                ),
                v.description('Meeting Authentication Options'),
              ),
              meeting_authentication: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Only authenticated users can join meetings'),
              ),
            }),
          ),
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Authentication default option'),
                    ),
                    domians: v.pipe(v.string(), v.description('Authentication domians')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                      v.description('Authentication type'),
                    ),
                  }),
                ),
                v.description('Authentication Options'),
              ),
              recording_authentication: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Only authenticated users can view cloud recordings'),
              ),
            }),
          ),
        ]),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
                meeting_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [0, 4, 5, 6, 7, 8] }),
                        v.transform((input) => Number(input)),
                        v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                      ),
                      have_letter: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        ),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/settings/virtual_backgrounds',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({ file: v.pipe(v.string(), v.description("Provide the file's path here.")) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/settings/virtual_backgrounds',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.partial(v.object({ file_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/status',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(
            v.picklist(['activate', 'deactivate']),
            v.description(
              'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
            ),
          ),
        }),
        v.description('The action.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          action: v.pipe(
            v.picklist(['activate', 'deactivate']),
            v.description(
              'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
            ),
          ),
        }),
        v.description('The action.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/token',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.picklist(['token', 'zak']),
          ttl: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:userId/token', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/tsp', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/tsp',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          conference_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Conference code: numeric value, length is less than 16.'),
          ),
          dial_in_numbers: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(6)),
                      v.description('Country code.'),
                    ),
                    country_label: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10)),
                      v.description('Country Label, if passed, will display in place of code.'),
                    ),
                    number: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                      v.description('Dial-in number: length is less than 16.'),
                    ),
                    type: v.pipe(
                      v.picklist(['toll', 'tollfree', 'media_link']),
                      v.description(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('List of dial in numbers.'),
            ),
          ),
          leader_pin: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Leader PIN: numeric value, length is less than 16.'),
          ),
          tsp_bridge: v.optional(
            v.pipe(v.picklist(['US_TSP_TB', 'EU_TSP_TB']), v.description('Telephony bridge')),
          ),
        }),
        v.description('List of TSP accounts.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          conference_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Conference code: numeric value, length is less than 16.'),
          ),
          dial_in_numbers: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      code: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(6)),
                        v.description('Country code.'),
                      ),
                      country_label: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(10)),
                        v.description('Country Label, if passed, will display in place of code.'),
                      ),
                      number: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                        v.description('Dial-in number: length is less than 16.'),
                      ),
                      type: v.pipe(
                        v.picklist(['toll', 'tollfree', 'media_link']),
                        v.description(
                          'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('List of dial in numbers.'),
            ),
          ),
          leader_pin: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Leader PIN: numeric value, length is less than 16.'),
          ),
          tsp_bridge: v.optional(
            v.pipe(v.picklist(['US_TSP_TB', 'EU_TSP_TB']), v.description('Telephony bridge')),
          ),
        }),
        v.description('List of TSP accounts.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/tsp/settings',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          audio_url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(512)),
            v.description(
              'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          audio_url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(512)),
            v.description(
              'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/tsp/:tspId',
    sValidator(
      'param',
      v.object({
        userId: v.string(),
        tspId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId/tsp/:tspId',
    sValidator(
      'param',
      v.object({
        userId: v.string(),
        tspId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId/tsp/:tspId',
    sValidator(
      'param',
      v.object({
        userId: v.string(),
        tspId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          conference_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Conference code: numeric value, length is less than 16.'),
          ),
          dial_in_numbers: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(6)),
                      v.description('Country code.'),
                    ),
                    country_label: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10)),
                      v.description('Country Label, if passed, will display in place of code.'),
                    ),
                    number: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                      v.description('Dial-in number: length is less than 16.'),
                    ),
                    type: v.pipe(
                      v.picklist(['toll', 'tollfree', 'media_link']),
                      v.description(
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('List of dial in numbers.'),
            ),
          ),
          leader_pin: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Leader PIN: numeric value, length is less than 16.'),
          ),
          tsp_bridge: v.optional(
            v.pipe(v.picklist(['US_TSP_TB', 'EU_TSP_TB']), v.description('Telephony bridge')),
          ),
        }),
        v.description('TSP account.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.object({
          conference_code: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Conference code: numeric value, length is less than 16.'),
          ),
          dial_in_numbers: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      code: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(6)),
                        v.description('Country code.'),
                      ),
                      country_label: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(10)),
                        v.description('Country Label, if passed, will display in place of code.'),
                      ),
                      number: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                        v.description('Dial-in number: length is less than 16.'),
                      ),
                      type: v.pipe(
                        v.picklist(['toll', 'tollfree', 'media_link']),
                        v.description(
                          'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description('List of dial in numbers.'),
            ),
          ),
          leader_pin: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
            v.description('Leader PIN: numeric value, length is less than 16.'),
          ),
          tsp_bridge: v.optional(
            v.pipe(v.picklist(['US_TSP_TB', 'EU_TSP_TB']), v.description('Telephony bridge')),
          ),
        }),
        v.description('TSP account.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/webinar_templates',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/webinars',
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
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/webinars',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.pipe(
          v.object({
            agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
            duration: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Webinar duration (minutes). Used for scheduled webinars only.'),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
                ),
              ),
            ),
            recurrence: v.optional(
              v.pipe(
                v.object({
                  end_date_time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                    ),
                  ),
                  end_times: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                    v.description(
                      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                    ),
                  ),
                  monthly_day: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                    ),
                  ),
                  monthly_week: v.optional(
                    v.pipe(
                      v.union([
                        v.literal(-1),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                      ]),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                    ),
                  ),
                  monthly_week_day: v.optional(
                    v.pipe(
                      v.union([
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                    ),
                  ),
                  repeat_interval: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    v.description(
                      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                    ),
                  ),
                  weekly_days: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                ),
              ),
            ),
            settings: v.optional(
              v.pipe(
                v.object({
                  allow_multiple_devices: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Allow attendees to join from multiple devices.'),
                    ),
                  ),
                  alternative_hosts: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                      ),
                    ),
                  ),
                  approval_type: v.pipe(
                    v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                    v.description(
                      'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    ),
                  ),
                  attendees_and_panelists_reminder_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send reminder email to attendees and panelists.'),
                    ),
                  ),
                  audio: v.pipe(
                    v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                    v.description(
                      'Determine how participants can join the audio portion of the meeting.',
                    ),
                  ),
                  authentication_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                      ),
                    ),
                  ),
                  authentication_option: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                      ),
                    ),
                  ),
                  auto_recording: v.pipe(
                    v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                    v.description(
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    ),
                  ),
                  close_registration: v.optional(
                    v.pipe(v.boolean(), v.description('Close registration after event date.')),
                  ),
                  contact_email: v.optional(
                    v.pipe(v.string(), v.description('Contact email for registration')),
                  ),
                  contact_name: v.optional(
                    v.pipe(v.string(), v.description('Contact name for registration')),
                  ),
                  email_language: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      ),
                    ),
                  ),
                  enforce_login: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
                      ),
                    ),
                  ),
                  enforce_login_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
                      ),
                    ),
                  ),
                  follow_up_absentees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to absentees.'),
                    ),
                  ),
                  follow_up_attendees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                            ),
                          ),
                          type: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(1),
                              v.literal(2),
                              v.literal(3),
                              v.literal(4),
                              v.literal(5),
                              v.literal(6),
                              v.literal(7),
                            ]),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to attendees.'),
                    ),
                  ),
                  global_dial_in_countries: v.optional(
                    v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                  ),
                  hd_video: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Default to HD video.'),
                  ),
                  host_video: v.optional(
                    v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
                  ),
                  meeting_authentication: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                      ),
                    ),
                  ),
                  on_demand: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Make the webinar on-demand'),
                  ),
                  panelists_invitation_email_notification: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      ),
                    ),
                  ),
                  panelists_video: v.optional(
                    v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
                  ),
                  post_webinar_survey: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      ),
                    ),
                  ),
                  practice_session: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description('Enable practice session.'),
                  ),
                  question_and_answer: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          allow_anonymous_questions: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                            ),
                          ),
                          answer_questions: v.pipe(
                            v.picklist(['only', 'all']),
                            v.description(
                              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                            ),
                          ),
                          attendees_can_comment: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                            ),
                          ),
                          attendees_can_upvote: v.pipe(
                            v.boolean(),
                            v.description(
                              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                            ),
                          ),
                          enable: v.pipe(
                            v.boolean(),
                            v.description(
                              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                      ),
                    ),
                  ),
                  registrants_email_notification: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                    ),
                  ),
                  registrants_restrict_number: v.pipe(
                    v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)),
                      0,
                    ),
                    v.description(
                      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                    ),
                  ),
                  registration_type: v.pipe(
                    v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                    v.description(
                      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                    ),
                  ),
                  show_share_button: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Show social share buttons on the registration page.'),
                    ),
                  ),
                  survey_url: v.optional(
                    v.pipe(v.string(), v.description('Survey url for post webinar survey')),
                  ),
                }),
                v.description('Create Webinar settings.'),
              ),
            ),
            start_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
                ),
              ),
            ),
            timezone: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
                ),
              ),
            ),
            topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
            tracking_fields: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    field: v.pipe(v.string(), v.description('Tracking fields type')),
                    value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
                  }),
                ),
                v.description('Tracking fields'),
              ),
            ),
            type: v.pipe(
              v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
              v.description(
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              ),
            ),
          }),
          v.description('Base webinar object for sessions.'),
        ),
        v.description('Webinar object.'),
      ),
    ),
    sValidator(
      'form',
      v.pipe(
        v.pipe(
          v.object({
            agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
            duration: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Webinar duration (minutes). Used for scheduled webinars only.'),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
                ),
              ),
            ),
            recurrence: v.optional(
              v.pipe(
                v.object({
                  end_date_time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                      ),
                    ),
                  ),
                  end_times: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', maximum: 365 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.maxValue(365),
                      ),
                      '1',
                    ),
                    v.description(
                      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                    ),
                    v.metadata({ default: 1 }),
                  ),
                  monthly_day: v.optional(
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
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                      ),
                    ),
                  ),
                  monthly_week: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [-1, 1, 2, 3, 4] }),
                        v.transform((input) => Number(input)),
                        v.union([
                          v.literal(-1),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                        ]),
                      ),
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                      ),
                    ),
                  ),
                  monthly_week_day: v.optional(
                    v.pipe(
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
                      v.description(
                        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                      ),
                    ),
                  ),
                  repeat_interval: v.optional(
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
                        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                      v.transform((input) => Number(input)),
                      v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    ),
                    v.description(
                      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                    ),
                  ),
                  weekly_days: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                ),
              ),
            ),
            settings: v.optional(
              v.pipe(
                v.object({
                  allow_multiple_devices: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Allow attendees to join from multiple devices.'),
                    ),
                  ),
                  alternative_hosts: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Alternative host emails or IDs. Multiple values separated by comma.',
                      ),
                    ),
                  ),
                  approval_type: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                        v.transform((input) => Number(input)),
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                      ),
                      '2',
                    ),
                    v.description(
                      'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                    ),
                    v.metadata({ default: 2 }),
                  ),
                  attendees_and_panelists_reminder_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                            ),
                          ),
                          type: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
                              v.transform((input) => Number(input)),
                              v.union([
                                v.literal(0),
                                v.literal(1),
                                v.literal(2),
                                v.literal(3),
                                v.literal(4),
                                v.literal(5),
                                v.literal(6),
                                v.literal(7),
                              ]),
                            ),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send reminder email to attendees and panelists.'),
                    ),
                  ),
                  audio: v.pipe(
                    v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                    v.description(
                      'Determine how participants can join the audio portion of the meeting.',
                    ),
                  ),
                  authentication_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                      ),
                    ),
                  ),
                  authentication_option: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                      ),
                    ),
                  ),
                  auto_recording: v.pipe(
                    v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                    v.description(
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                    ),
                  ),
                  close_registration: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Close registration after event date.'),
                    ),
                  ),
                  contact_email: v.optional(
                    v.pipe(v.string(), v.description('Contact email for registration')),
                  ),
                  contact_name: v.optional(
                    v.pipe(v.string(), v.description('Contact name for registration')),
                  ),
                  email_language: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                      ),
                    ),
                  ),
                  enforce_login: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
                      ),
                    ),
                  ),
                  enforce_login_domains: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
                      ),
                    ),
                  ),
                  follow_up_absentees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                            ),
                          ),
                          type: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
                              v.transform((input) => Number(input)),
                              v.union([
                                v.literal(0),
                                v.literal(1),
                                v.literal(2),
                                v.literal(3),
                                v.literal(4),
                                v.literal(5),
                                v.literal(6),
                                v.literal(7),
                              ]),
                            ),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to absentees.'),
                    ),
                  ),
                  follow_up_attendees_email_notification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          enable: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                            ),
                          ),
                          type: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
                              v.transform((input) => Number(input)),
                              v.union([
                                v.literal(0),
                                v.literal(1),
                                v.literal(2),
                                v.literal(3),
                                v.literal(4),
                                v.literal(5),
                                v.literal(6),
                                v.literal(7),
                              ]),
                            ),
                            v.description(
                              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Send follow-up email to attendees.'),
                    ),
                  ),
                  global_dial_in_countries: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description('List of global dial-in countries'),
                    ),
                  ),
                  hd_video: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description('Default to HD video.'),
                  ),
                  host_video: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Start video when host joins webinar.'),
                    ),
                  ),
                  meeting_authentication: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                      ),
                    ),
                  ),
                  on_demand: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description('Make the webinar on-demand'),
                  ),
                  panelists_invitation_email_notification: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                      ),
                    ),
                  ),
                  panelists_video: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Start video when panelists join webinar.'),
                    ),
                  ),
                  post_webinar_survey: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                      ),
                    ),
                  ),
                  practice_session: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description('Enable practice session.'),
                  ),
                  question_and_answer: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          allow_anonymous_questions: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                            ),
                          ),
                          answer_questions: v.pipe(
                            v.picklist(['only', 'all']),
                            v.description(
                              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                            ),
                          ),
                          attendees_can_comment: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                            ),
                          ),
                          attendees_can_upvote: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                            ),
                          ),
                          enable: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                      ),
                    ),
                  ),
                  registrants_email_notification: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                      ),
                    ),
                  ),
                  registrants_restrict_number: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                        v.maxValue(20000),
                      ),
                      '0',
                    ),
                    v.description(
                      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                    ),
                    v.metadata({ default: 0 }),
                  ),
                  registration_type: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                        v.transform((input) => Number(input)),
                        v.union([v.literal(1), v.literal(2), v.literal(3)]),
                      ),
                      '1',
                    ),
                    v.description(
                      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                    ),
                    v.metadata({ default: 1 }),
                  ),
                  show_share_button: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Show social share buttons on the registration page.'),
                    ),
                  ),
                  survey_url: v.optional(
                    v.pipe(v.string(), v.description('Survey url for post webinar survey')),
                  ),
                }),
                v.description('Create Webinar settings.'),
              ),
            ),
            start_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
                ),
              ),
            ),
            timezone: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
                ),
              ),
            ),
            topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
            tracking_fields: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field: v.pipe(v.string(), v.description('Tracking fields type')),
                      value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
                    }),
                  ),
                ),
                v.description('Tracking fields'),
              ),
            ),
            type: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [5, 6, 9] }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(5), v.literal(6), v.literal(9)]),
                ),
                '5',
              ),
              v.description(
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              ),
              v.metadata({ default: 5 }),
            ),
          }),
          v.description('Base webinar object for sessions.'),
        ),
        v.description('Webinar object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
