import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned for the request made.' })
                    .exactOptional(),
                  page_number: z
                    .int()
                    .default(1)
                    .meta({ description: 'The page number of the current results.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(300)
                    .default(30)
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of all the records available across pages.',
                    })
                    .exactOptional(),
                  users: z
                    .array(
                      z.object({
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: "The time when user's account was created." })
                          .exactOptional(),
                        custom_attributes: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ description: 'Unique identifier of the custom attribute.' })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ description: 'Name of the custom attribute.' })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ description: 'Value of the custom attribute.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
                          })
                          .exactOptional(),
                        dept: z
                          .string()
                          .meta({ description: 'Department, if provided by the user.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .default('john.doe@gmail.com')
                          .meta({ description: "User's email address." }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's first name." })
                          .exactOptional(),
                        group_ids: z
                          .array(z.string())
                          .meta({ description: 'IDs of groups where the user is a member.' })
                          .exactOptional(),
                        host_key: z
                          .string()
                          .meta({
                            description:
                              'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                        im_group_ids: z
                          .array(z.string())
                          .meta({
                            description: 'IDs of IM directory groups where the user is a member.',
                          })
                          .exactOptional(),
                        last_client_version: z
                          .string()
                          .meta({ description: 'The last client version that user used to login.' })
                          .exactOptional(),
                        last_login_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
                          })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's last name." })
                          .exactOptional(),
                        plan_united_type: z
                          .string()
                          .meta({
                            description:
                              'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                          })
                          .exactOptional(),
                        pmi: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Personal meeting ID of the user.' })
                          .exactOptional(),
                        role_id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                          })
                          .exactOptional(),
                        status: z
                          .string()
                          .meta({ description: "User's status", examples: ['active'] })
                          .exactOptional(),
                        timezone: z
                          .string()
                          .meta({ description: 'The time zone of the user.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
                            examples: [1],
                          }),
                        verified: z
                          .int()
                          .meta({
                            description:
                              "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of user objects.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned for the request made.' })
                    .exactOptional(),
                  page_number: z
                    .int()
                    .default(1)
                    .meta({ description: 'The page number of the current results.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(300)
                    .default(30)
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of all the records available across pages.',
                    })
                    .exactOptional(),
                  users: z
                    .array(
                      z.object({
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: "The time when user's account was created." })
                          .exactOptional(),
                        custom_attributes: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ description: 'Unique identifier of the custom attribute.' })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ description: 'Name of the custom attribute.' })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ description: 'Value of the custom attribute.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'Custom attributes. This field is only returned if users have been assigned custom attributes and if you provided `custom_attributes` as the value of `include_fields` query parameter in the API request.',
                          })
                          .exactOptional(),
                        dept: z
                          .string()
                          .meta({ description: 'Department, if provided by the user.' })
                          .exactOptional(),
                        email: z
                          .string()
                          .default('john.doe@gmail.com')
                          .meta({ description: "User's email address." }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's first name." })
                          .exactOptional(),
                        group_ids: z
                          .array(z.string())
                          .meta({ description: 'IDs of groups where the user is a member.' })
                          .exactOptional(),
                        host_key: z
                          .string()
                          .meta({
                            description:
                              'The [host key](https://support.zoom.us/hc/en-us/articles/205172555-Using-your-host-key) of the user. This field is only returned if users have been assigned a host key and if you provided `host_key` as the value of `include_fields` query parameter in the API request.',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                        im_group_ids: z
                          .array(z.string())
                          .meta({
                            description: 'IDs of IM directory groups where the user is a member.',
                          })
                          .exactOptional(),
                        last_client_version: z
                          .string()
                          .meta({ description: 'The last client version that user used to login.' })
                          .exactOptional(),
                        last_login_time: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              "User's last login time. There is a three-days buffer period for this field. For example, if user first logged in on 2020-01-01 and then logged out and logged in on 2020-01-02, the value of this field will still reflect the login time of 2020-01-01. However, if the user logs in on 2020-01-04, the value of this field will reflect the corresponding login time since it exceeds the three-day buffer period.",
                          })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's last name." })
                          .exactOptional(),
                        plan_united_type: z
                          .string()
                          .meta({
                            description:
                              'This field is returned if the user is enrolled in the [Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                          })
                          .exactOptional(),
                        pmi: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Personal meeting ID of the user.' })
                          .exactOptional(),
                        role_id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                          })
                          .exactOptional(),
                        status: z
                          .string()
                          .meta({ description: "User's status", examples: ['active'] })
                          .exactOptional(),
                        timezone: z
                          .string()
                          .meta({ description: 'The time zone of the user.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              "User's plan type.<br>\n`1` - Basic.<br>\n`2` - Licensed.<br>\n`3` - On-prem.<br>\n`99` - None (this can only be set with `ssoCreate`).\n",
                            examples: [1],
                          }),
                        verified: z
                          .int()
                          .meta({
                            description:
                              "Display whether the user's email address for the Zoom account is verified or not. <br>\n`1` - Verified user email.<br>\n`0` - User's email not verified.",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of user objects.' })
                    .exactOptional(),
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
      z.object({
        status: z.enum(['active', 'inactive', 'pending']).default('active').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        role_id: z.string().exactOptional(),
        page_number: z.string().exactOptional(),
        include_fields: z.string().exactOptional(),
        next_page_token: z.string().exactOptional(),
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
                z.object({
                  email: z.string().meta({ description: 'User email address.' }).exactOptional(),
                  first_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's first name." })
                    .exactOptional(),
                  id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's last name." })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
                    .meta({
                      description:
                        'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  email: z.string().meta({ description: 'User email address.' }).exactOptional(),
                  first_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's first name." })
                    .exactOptional(),
                  id: z.string().meta({ description: 'User ID.' }).exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's last name." })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
                    .meta({
                      description:
                        'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).\n',
                    })
                    .exactOptional(),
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
      z.object({
        action: z
          .enum(['create', 'autoCreate', 'custCreate', 'ssoCreate'])
          .meta({
            description:
              'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
          }),
        user_info: z
          .object({
            email: z.string().max(128).meta({ description: 'User email address.' }),
            first_name: z
              .string()
              .max(64)
              .meta({ description: "User's first name: cannot contain more than 5 Chinese words." })
              .exactOptional(),
            last_name: z
              .string()
              .max(64)
              .meta({ description: "User's last name: cannot contain more than 5 Chinese words." })
              .exactOptional(),
            password: z
              .string()
              .min(8)
              .max(32)
              .meta({
                description:
                  "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
              })
              .exactOptional(),
            type: z
              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
              .meta({
                description:
                  'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              }),
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        action: z
          .enum(['create', 'autoCreate', 'custCreate', 'ssoCreate'])
          .meta({
            description:
              'Specify how to create the new user: <br>`create` - User will get an email sent from Zoom. There is a confirmation link in this email. The user will then need to use the link to activate their Zoom account. The user can then set or change their password.<br>`autoCreate` - This action is provided for the enterprise customer who has a managed domain. This feature is disabled by default because of the security risk involved in creating a user who does not belong to your domain.<br>`custCreate` - Users created via this option do not have passwords and will not have the ability to log into the Zoom Web Portal or the Zoom Client. These users can still host and join meetings using the `start_url` and `join_url` respectively. To use this option, you must contact the ISV Platform Sales team at isv@zoom.us.<br>`ssoCreate` - This action is provided for the enabled “Pre-provisioning SSO User” option. A user created in this way has no password. If not a basic user, a personal vanity URL using the user name (no domain) of the provisioning email will be generated. If the user name or PMI is invalid or occupied, it will use a random number or random personal vanity URL.',
          }),
        user_info: z
          .object({
            email: z.string().max(128).meta({ description: 'User email address.' }),
            first_name: z
              .string()
              .max(64)
              .meta({ description: "User's first name: cannot contain more than 5 Chinese words." })
              .exactOptional(),
            last_name: z
              .string()
              .max(64)
              .meta({ description: "User's last name: cannot contain more than 5 Chinese words." })
              .exactOptional(),
            password: z
              .string()
              .min(8)
              .max(32)
              .meta({
                description:
                  "User password. Only used for the \"autoCreate\" function. The password has to have a minimum of 8 characters and maximum of 32 characters. By default (basic requirement), password must have at least one letter (a, b, c..), at least one number (1, 2, 3...) and include both uppercase and lowercase letters. It should not contain only one identical character repeatedly ('11111111' or 'aaaaaaaa') and it cannot contain consecutive characters ('12345678' or 'abcdefgh').\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
              })
              .exactOptional(),
            type: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)]),
              )
              .meta({
                description:
                  'User type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
              }),
          })
          .exactOptional(),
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
                z.object({
                  existed_email: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not the email already exists in Zoom.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  existed_email: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether or not the email already exists in Zoom.',
                    })
                    .exactOptional(),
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
    validator('query', z.object({ email: z.string() })),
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
              schema: resolver(
                z.object({
                  token: z.string().meta({ description: "The user's ZAK." }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  token: z.string().meta({ description: "The user's ZAK." }).exactOptional(),
                }),
              ),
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
                z.object({
                  existed: z
                    .boolean()
                    .meta({
                      description:
                        'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  existed: z
                    .boolean()
                    .meta({
                      description:
                        'If `true`, it indicates that the personal meeting room with the given name exists.<br> `false` - The room name does not exist.',
                    })
                    .exactOptional(),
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
    validator('query', z.object({ vanity_name: z.string() })),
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
                z.intersection(
                  z.intersection(
                    z.object({ id: z.string().meta({ description: 'User ID.' }).exactOptional() }),
                    z
                      .object({
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'User create time.' })
                          .exactOptional(),
                        dept: z.string().meta({ description: 'Department.' }).exactOptional(),
                        email: z
                          .string()
                          .default('john.doe@email.com')
                          .meta({ description: "User's email address." }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's first name." })
                          .exactOptional(),
                        last_client_version: z
                          .string()
                          .meta({ description: 'User last login client version.' })
                          .exactOptional(),
                        last_login_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'User last login time.' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's last name." })
                          .exactOptional(),
                        pmi: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Personal meeting ID.' })
                          .exactOptional(),
                        role_name: z
                          .string()
                          .meta({
                            description:
                              "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                          })
                          .exactOptional(),
                        timezone: z
                          .string()
                          .meta({ description: 'The time zone of the user.' })
                          .exactOptional(),
                        type: z
                          .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
                          .meta({
                            description:
                              "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                          }),
                        use_pmi: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The user object represents a specific user on Zoom.' }),
                  ),
                  z.object({
                    account_id: z
                      .string()
                      .meta({ description: "User's account ID." })
                      .exactOptional(),
                    cms_user_id: z
                      .string()
                      .meta({
                        description: 'CMS ID of user, only enabled for Kaltura integration.',
                      })
                      .exactOptional(),
                    company: z.string().meta({ description: "User's company." }).exactOptional(),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time at which this user was created.' })
                      .exactOptional(),
                    custom_attributes: z
                      .object({
                        key: z
                          .string()
                          .meta({ description: 'Identifier for the custom attribute.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the custom attribute.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'Value of the custom attribute.' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Custom attribute(s) that have been assigned to the user.',
                      })
                      .exactOptional(),
                    group_ids: z
                      .array(z.string())
                      .meta({ description: 'IDs of the web groups user belongs to. ' })
                      .exactOptional(),
                    host_key: z.string().meta({ description: "User's host key." }).exactOptional(),
                    im_group_ids: z
                      .array(z.string())
                      .meta({ description: 'IM IDs of the groups user belongs to.' })
                      .exactOptional(),
                    jid: z.string().exactOptional(),
                    job_title: z
                      .string()
                      .meta({ description: "User's job title." })
                      .exactOptional(),
                    language: z
                      .string()
                      .meta({ description: 'Default language for the Zoom Web Portal.' })
                      .exactOptional(),
                    location: z.string().meta({ description: "User's location." }).exactOptional(),
                    login_type: z
                      .union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(99),
                        z.literal(100),
                        z.literal(101),
                      ])
                      .meta({
                        description:
                          'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
                      })
                      .exactOptional(),
                    manager: z
                      .email()
                      .meta({ description: 'The manager for the user.' })
                      .exactOptional(),
                    personal_meeting_url: z
                      .string()
                      .meta({ description: "User's personal meeting url." })
                      .exactOptional(),
                    phone_country: z
                      .string()
                      .meta({
                        description:
                          "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
                      })
                      .exactOptional(),
                    phone_number: z
                      .string()
                      .meta({
                        description:
                          "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
                      })
                      .exactOptional(),
                    phone_numbers: z
                      .object({
                        code: z
                          .string()
                          .meta({
                            description:
                              'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                          })
                          .exactOptional(),
                        number: z
                          .string()
                          .meta({ description: 'Phone number of the user.' })
                          .exactOptional(),
                        verified: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the phone number has been verified by Zoom or not.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    pic_url: z
                      .string()
                      .meta({ description: "The URL for user's profile picture." })
                      .exactOptional(),
                    plan_united_type: z
                      .string()
                      .meta({
                        description:
                          'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
                      })
                      .exactOptional(),
                    role_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                      })
                      .exactOptional(),
                    status: z
                      .enum(['pending', 'active', 'inactive'])
                      .meta({ description: "Status of user's account." })
                      .exactOptional(),
                    use_pmi: z
                      .boolean()
                      .default(false)
                      .meta({
                        description:
                          'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
                      })
                      .exactOptional(),
                    vanity_url: z
                      .string()
                      .meta({ description: 'Personal meeting room URL, if the user has one.' })
                      .exactOptional(),
                    verified: z
                      .int()
                      .meta({
                        description:
                          'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({ id: z.string().meta({ description: 'User ID.' }).exactOptional() }),
                    z
                      .object({
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'User create time.' })
                          .exactOptional(),
                        dept: z.string().meta({ description: 'Department.' }).exactOptional(),
                        email: z
                          .string()
                          .default('john.doe@email.com')
                          .meta({ description: "User's email address." }),
                        first_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's first name." })
                          .exactOptional(),
                        last_client_version: z
                          .string()
                          .meta({ description: 'User last login client version.' })
                          .exactOptional(),
                        last_login_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'User last login time.' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .max(64)
                          .meta({ description: "User's last name." })
                          .exactOptional(),
                        pmi: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Personal meeting ID.' })
                          .exactOptional(),
                        role_name: z
                          .string()
                          .meta({
                            description:
                              "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                          })
                          .exactOptional(),
                        timezone: z
                          .string()
                          .meta({ description: 'The time zone of the user.' })
                          .exactOptional(),
                        type: z
                          .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
                          .meta({
                            description:
                              "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                          }),
                        use_pmi: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The user object represents a specific user on Zoom.' }),
                  ),
                  z.object({
                    account_id: z
                      .string()
                      .meta({ description: "User's account ID." })
                      .exactOptional(),
                    cms_user_id: z
                      .string()
                      .meta({
                        description: 'CMS ID of user, only enabled for Kaltura integration.',
                      })
                      .exactOptional(),
                    company: z.string().meta({ description: "User's company." }).exactOptional(),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time at which this user was created.' })
                      .exactOptional(),
                    custom_attributes: z
                      .object({
                        key: z
                          .string()
                          .meta({ description: 'Identifier for the custom attribute.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the custom attribute.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'Value of the custom attribute.' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Custom attribute(s) that have been assigned to the user.',
                      })
                      .exactOptional(),
                    group_ids: z
                      .array(z.string())
                      .meta({ description: 'IDs of the web groups user belongs to. ' })
                      .exactOptional(),
                    host_key: z.string().meta({ description: "User's host key." }).exactOptional(),
                    im_group_ids: z
                      .array(z.string())
                      .meta({ description: 'IM IDs of the groups user belongs to.' })
                      .exactOptional(),
                    jid: z.string().exactOptional(),
                    job_title: z
                      .string()
                      .meta({ description: "User's job title." })
                      .exactOptional(),
                    language: z
                      .string()
                      .meta({ description: 'Default language for the Zoom Web Portal.' })
                      .exactOptional(),
                    location: z.string().meta({ description: "User's location." }).exactOptional(),
                    login_type: z
                      .union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(99),
                        z.literal(100),
                        z.literal(101),
                      ])
                      .meta({
                        description:
                          'Login type. \n\n`0` : Facebook\n\n`1` : Google\n\n`99` : API\n\n`100` : ZOOM\n\n`101` : SSO',
                      })
                      .exactOptional(),
                    manager: z
                      .email()
                      .meta({ description: 'The manager for the user.' })
                      .exactOptional(),
                    personal_meeting_url: z
                      .string()
                      .meta({ description: "User's personal meeting url." })
                      .exactOptional(),
                    phone_country: z
                      .string()
                      .meta({
                        description:
                          "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's country for Company Phone Number.",
                      })
                      .exactOptional(),
                    phone_number: z
                      .string()
                      .meta({
                        description:
                          "**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead of this field. <br> User's phone number.",
                      })
                      .exactOptional(),
                    phone_numbers: z
                      .object({
                        code: z
                          .string()
                          .meta({
                            description:
                              'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                          })
                          .exactOptional(),
                        number: z
                          .string()
                          .meta({ description: 'Phone number of the user.' })
                          .exactOptional(),
                        verified: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the phone number has been verified by Zoom or not.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    pic_url: z
                      .string()
                      .meta({ description: "The URL for user's profile picture." })
                      .exactOptional(),
                    plan_united_type: z
                      .string()
                      .meta({
                        description:
                          'United plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans). Only returned if user is enrolled in the Zoom United plan.',
                      })
                      .exactOptional(),
                    role_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the [role](https://marketplace.zoom.us/docs/api-reference/zoom-api/roles/roles) assigned to the user.',
                      })
                      .exactOptional(),
                    status: z
                      .enum(['pending', 'active', 'inactive'])
                      .meta({ description: "Status of user's account." })
                      .exactOptional(),
                    use_pmi: z
                      .boolean()
                      .default(false)
                      .meta({
                        description:
                          'Displays `true` if user has enabled PMI for instant meetinsgs, `false` otherwise.',
                      })
                      .exactOptional(),
                    vanity_url: z
                      .string()
                      .meta({ description: 'Personal meeting room URL, if the user has one.' })
                      .exactOptional(),
                    verified: z
                      .int()
                      .meta({
                        description:
                          'Displays whether user is verified or not. <br>\n`1` - Account verified.<br>\n`0` - Account not verified.',
                      })
                      .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({ login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional() }),
    ),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        action: z.enum(['disassociate', 'delete']).default('disassociate').exactOptional(),
        transfer_email: z.string().exactOptional(),
        transfer_meeting: z.stringbool().exactOptional(),
        transfer_webinar: z.stringbool().exactOptional(),
        transfer_recording: z.stringbool().exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({ login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional() }),
    ),
    validator(
      'json',
      z
        .object({
          cms_user_id: z.string().meta({ description: 'Kaltura user ID.' }).exactOptional(),
          company: z.string().max(255).meta({ description: "User's company." }).exactOptional(),
          custom_attributes: z
            .object({
              key: z
                .string()
                .meta({ description: 'Identifier for the custom attribute.' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the custom attribute.' })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value of the custom attribute.' })
                .exactOptional(),
            })
            .meta({ description: 'Custom attribute(s) of the user.' })
            .exactOptional(),
          dept: z
            .string()
            .meta({ description: 'Department for user profile: use for report.' })
            .exactOptional(),
          first_name: z
            .string()
            .max(64)
            .meta({
              description: "User's first name. Cannot contain more than 5 Chinese characters.",
            })
            .exactOptional(),
          group_id: z
            .string()
            .meta({
              description:
                'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
            })
            .exactOptional(),
          host_key: z
            .string()
            .min(6)
            .max(10)
            .meta({ description: 'Host key. It should be a 6-10 digit number.' })
            .exactOptional(),
          job_title: z.string().max(128).meta({ description: "User's job title." }).exactOptional(),
          language: z.string().meta({ description: 'language' }).exactOptional(),
          last_name: z
            .string()
            .max(64)
            .meta({
              description: "User's last name. Cannot contain more than 5 Chinese characters.",
            })
            .exactOptional(),
          location: z.string().max(256).meta({ description: "User's location." }).exactOptional(),
          manager: z.email().meta({ description: 'The manager for the user.' }).exactOptional(),
          phone_country: z
            .string()
            .meta({
              description:
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
            })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description:
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
            })
            .exactOptional(),
          phone_numbers: z
            .object({
              code: z
                .string()
                .meta({
                  description:
                    'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                })
                .exactOptional(),
              country: z
                .string()
                .meta({
                  description:
                    '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                })
                .exactOptional(),
              number: z.string().meta({ description: 'Phone number of the user.' }).exactOptional(),
            })
            .exactOptional(),
          pmi: z
            .int()
            .meta({ description: 'Personal meeting ID: length must be 10.' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
            })
            .exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
            .meta({
              description:
                'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
            })
            .exactOptional(),
          use_pmi: z
            .boolean()
            .default(false)
            .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
            .exactOptional(),
          vanity_name: z
            .string()
            .meta({ description: 'Personal meeting room name.' })
            .exactOptional(),
        })
        .meta({ description: 'The user update object represents a user on Zoom.' }),
    ),
    validator(
      'form',
      z
        .object({
          cms_user_id: z.string().meta({ description: 'Kaltura user ID.' }).exactOptional(),
          company: z.string().max(255).meta({ description: "User's company." }).exactOptional(),
          custom_attributes: z
            .object({
              key: z
                .string()
                .meta({ description: 'Identifier for the custom attribute.' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the custom attribute.' })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value of the custom attribute.' })
                .exactOptional(),
            })
            .meta({ description: 'Custom attribute(s) of the user.' })
            .exactOptional(),
          dept: z
            .string()
            .meta({ description: 'Department for user profile: use for report.' })
            .exactOptional(),
          first_name: z
            .string()
            .max(64)
            .meta({
              description: "User's first name. Cannot contain more than 5 Chinese characters.",
            })
            .exactOptional(),
          group_id: z
            .string()
            .meta({
              description:
                'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
            })
            .exactOptional(),
          host_key: z
            .string()
            .min(6)
            .max(10)
            .meta({ description: 'Host key. It should be a 6-10 digit number.' })
            .exactOptional(),
          job_title: z.string().max(128).meta({ description: "User's job title." }).exactOptional(),
          language: z.string().meta({ description: 'language' }).exactOptional(),
          last_name: z
            .string()
            .max(64)
            .meta({
              description: "User's last name. Cannot contain more than 5 Chinese characters.",
            })
            .exactOptional(),
          location: z.string().max(256).meta({ description: "User's location." }).exactOptional(),
          manager: z.email().meta({ description: 'The manager for the user.' }).exactOptional(),
          phone_country: z
            .string()
            .meta({
              description:
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
            })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({
              description:
                '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
            })
            .exactOptional(),
          phone_numbers: z
            .object({
              code: z
                .string()
                .meta({
                  description:
                    'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
                })
                .exactOptional(),
              country: z
                .string()
                .meta({
                  description:
                    '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
                })
                .exactOptional(),
              number: z.string().meta({ description: 'Phone number of the user.' }).exactOptional(),
            })
            .exactOptional(),
          pmi: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Personal meeting ID: length must be 10.' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
            })
            .exactOptional(),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)]),
            )
            .meta({
              description:
                'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
            })
            .exactOptional(),
          use_pmi: z
            .stringbool()
            .default(false)
            .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
            .exactOptional(),
          vanity_name: z
            .string()
            .meta({ description: 'Personal meeting room name.' })
            .exactOptional(),
        })
        .meta({ description: 'The user update object represents a user on Zoom.' }),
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
                z
                  .object({
                    assistants: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: "Assistant's email address." })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: "Assistant's user ID." })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "List of User's assistants." })
                      .exactOptional(),
                  })
                  .meta({ description: "List of user's assistants." }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    assistants: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: "Assistant's email address." })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: "Assistant's user ID." })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "List of User's assistants." })
                      .exactOptional(),
                  })
                  .meta({ description: "List of user's assistants." }),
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
    validator('param', z.object({ userId: z.string() })),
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
                z.object({
                  add_at: z.iso.datetime({ offset: true }).exactOptional(),
                  ids: z.string().meta({ description: 'User ID.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  add_at: z.iso.datetime({ offset: true }).exactOptional(),
                  ids: z.string().meta({ description: 'User ID.' }).exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z
        .object({
          assistants: z
            .array(
              z.object({
                email: z
                  .string()
                  .meta({ description: "Assistant's email address." })
                  .exactOptional(),
                id: z.string().meta({ description: "Assistant's user ID." }).exactOptional(),
              }),
            )
            .meta({ description: "List of User's assistants." })
            .exactOptional(),
        })
        .meta({ description: "List of user's assistants." }),
    ),
    validator(
      'form',
      z
        .object({
          assistants: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  email: z
                    .string()
                    .meta({ description: "Assistant's email address." })
                    .exactOptional(),
                  id: z.string().meta({ description: "Assistant's user ID." }).exactOptional(),
                }),
              ),
            )
            .meta({ description: "List of User's assistants." })
            .exactOptional(),
        })
        .meta({ description: "List of user's assistants." }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string(), assistantId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        email: z
          .email()
          .meta({ description: 'User’s email. The length should be less than 128 characters.' }),
      }),
    ),
    validator(
      'form',
      z.object({
        email: z
          .email()
          .meta({ description: 'User’s email. The length should be less than 128 characters.' }),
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
                z.object({
                  templates: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the template.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the template.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total records found for this request.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  templates: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the template.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the template.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'Type of the template. The value of this field can be one of the following:<br>\n`1`: meeting template <br>\n`2`: admin meeting template',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total records found for this request.' })
                    .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({ description: 'The page number of the current results.' })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      meetings: z
                        .array(
                          z.object({
                            agenda: z
                              .string()
                              .meta({
                                description:
                                  'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                              })
                              .exactOptional(),
                            created_at: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Time of creation. ' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({ description: 'Meeting duration.' })
                              .exactOptional(),
                            host_id: z
                              .string()
                              .meta({
                                description:
                                  'ID of the user who is set as the host of the meeting.',
                              })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Meeting ID - also known as the meeting number in long (int64) format.',
                              })
                              .exactOptional(),
                            join_url: z
                              .string()
                              .meta({
                                description: 'URL using which participants can join a meeting.',
                              })
                              .exactOptional(),
                            pmi: z
                              .string()
                              .meta({
                                description:
                                  '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                              })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting start time.' })
                              .exactOptional(),
                            timezone: z
                              .string()
                              .meta({ description: 'Timezone to format the meeting start time. ' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                              .meta({
                                description:
                                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                              })
                              .exactOptional(),
                            uuid: z
                              .string()
                              .meta({
                                description:
                                  'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of Meeting objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of meetings.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({ description: 'The page number of the current results.' })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      meetings: z
                        .array(
                          z.object({
                            agenda: z
                              .string()
                              .meta({
                                description:
                                  'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                              })
                              .exactOptional(),
                            created_at: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Time of creation. ' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({ description: 'Meeting duration.' })
                              .exactOptional(),
                            host_id: z
                              .string()
                              .meta({
                                description:
                                  'ID of the user who is set as the host of the meeting.',
                              })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Meeting ID - also known as the meeting number in long (int64) format.',
                              })
                              .exactOptional(),
                            join_url: z
                              .string()
                              .meta({
                                description: 'URL using which participants can join a meeting.',
                              })
                              .exactOptional(),
                            pmi: z
                              .string()
                              .meta({
                                description:
                                  '[Personal meeting ID](https://support.zoom.us/hc/en-us/articles/201362843-What-is-Personal-Meeting-ID-PMI-and-Personal-Link-). This field is only returned if PMI was used to schedule the meeting.',
                              })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Meeting start time.' })
                              .exactOptional(),
                            timezone: z
                              .string()
                              .meta({ description: 'Timezone to format the meeting start time. ' })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                              .meta({
                                description:
                                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                              })
                              .exactOptional(),
                            uuid: z
                              .string()
                              .meta({
                                description:
                                  'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of Meeting objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of meetings.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['scheduled', 'live', 'upcoming']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_number: z.string().exactOptional(),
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
                z.intersection(
                  z.object({
                    assistant_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                      })
                      .exactOptional(),
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      })
                      .exactOptional(),
                    registration_url: z
                      .string()
                      .meta({
                        description:
                          'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Agenda' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'The date and time at which this meeting was created.',
                        })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                      h323_password: z
                        .string()
                        .meta({ description: 'H.323/SIP room system password' })
                        .exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
                        })
                        .exactOptional(),
                      pmi: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .default(1)
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .enum(['1', '2', '3', '4', '5', '6', '7'])
                            .default('1')
                            .meta({
                              description:
                                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({
                              description:
                                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                            })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                            })
                            .exactOptional(),
                          alternative_hosts_email_notification: z
                            .boolean()
                            .default(true)
                            .meta({
                              description:
                                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          approved_or_denied_countries_or_regions: z
                            .object({
                              approved_list: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'List of countries/regions from where participants can join this meeting. ',
                                })
                                .exactOptional(),
                              denied_list: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'List of countries/regions from where participants can not join this meeting. ',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                                })
                                .exactOptional(),
                              method: z
                                .enum(['approve', 'deny'])
                                .meta({
                                  description:
                                    'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Approve or block users from specific regions/countries from joining this meeting. \n',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_exception: z
                            .array(
                              z.object({
                                email: z
                                  .email()
                                  .meta({ description: 'Email address of the participant.' })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ description: 'Name of the participant.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'The participants added here will receive unique meeting invite links and bypass authentication.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Meeting authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          breakout_room: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                                })
                                .exactOptional(),
                              rooms: z
                                .array(
                                  z.object({
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the breakout room.' })
                                      .exactOptional(),
                                    participants: z
                                      .array(z.string())
                                      .meta({
                                        description:
                                          'Email addresses of the participants who are to be assigned to the breakout room.',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Create room(s).' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Close registration after event date' })
                            .exactOptional(),
                          cn_meeting: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Host meeting in China.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          custom_keys: z
                            .array(
                              z.object({
                                key: z
                                  .string()
                                  .max(64)
                                  .meta({ description: 'Custom key associated with the user.' })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .max(256)
                                  .meta({
                                    description:
                                      'Value of the custom key associated with the user.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .max(10)
                            .meta({
                              description: 'Custom keys and values assigned to the meeting.',
                            })
                            .exactOptional(),
                          encryption_type: z
                            .enum(['enhanced_encryption', 'e2ee'])
                            .meta({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                            })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          global_dial_in_numbers: z
                            .array(
                              z.object({
                                city: z
                                  .string()
                                  .meta({
                                    description:
                                      'City of the number, if any. For example, Chicago.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({ description: 'Country code. For example, BR.' })
                                  .exactOptional(),
                                country_name: z
                                  .string()
                                  .meta({
                                    description: 'Full name of country. For example, Brazil.',
                                  })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description: 'Phone number. For example, +1 2332357613.',
                                  })
                                  .exactOptional(),
                                type: z
                                  .enum(['toll', 'tollfree'])
                                  .meta({ description: 'Type of number. ' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Global Dial-in Countries/Regions' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when the host joins the meeting.' })
                            .exactOptional(),
                          in_meeting: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Host meeting in India.' })
                            .exactOptional(),
                          jbh_time: z
                            .union([z.literal(0), z.literal(5), z.literal(10)])
                            .meta({
                              description:
                                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                            })
                            .exactOptional(),
                          join_before_host: z
                            .boolean()
                            .default(false)
                            .meta({
                              description:
                                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                            })
                            .exactOptional(),
                          language_interpretation: z
                            .object({
                              enable: z.boolean().exactOptional(),
                              interpreters: z
                                .array(
                                  z.object({
                                    email: z
                                      .email()
                                      .meta({ description: 'Email address of the interpreter.' })
                                      .exactOptional(),
                                    languages: z
                                      .string()
                                      .meta({
                                        description:
                                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({
                                  description: 'Information associated with the interpreter.',
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join meetings.',
                            })
                            .exactOptional(),
                          mute_upon_entry: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Mute participants upon entry.' })
                            .exactOptional(),
                          participant_video: z
                            .boolean()
                            .meta({
                              description: 'Start video when participants join the meeting.',
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({
                              description:
                                'Send confirmation email to registrants upon successful registration.',
                            })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description:
                                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                            })
                            .exactOptional(),
                          use_pmi: z
                            .boolean()
                            .default(false)
                            .meta({
                              description:
                                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                            })
                            .exactOptional(),
                          waiting_room: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable waiting room' })
                            .exactOptional(),
                          watermark: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Add watermark when viewing a shared screen.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Meeting settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
                        })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Timezone to format start_time' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Meeting topic' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Label of the tracking field.' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Value for the field.' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                        .default(2)
                        .meta({ description: 'Meeting Type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Meeting object' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    assistant_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the scheduler who scheduled this meeting on behalf of the host. This field is only returned if you used "schedule_for" option in the [Create a Meeting API request](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate).',
                      })
                      .exactOptional(),
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      })
                      .exactOptional(),
                    registration_url: z
                      .string()
                      .meta({
                        description:
                          'URL using which registrants can register for a meeting. This field is only returned for meetings that have enabled registration.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Agenda' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'The date and time at which this meeting was created.',
                        })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                      h323_password: z
                        .string()
                        .meta({ description: 'H.323/SIP room system password' })
                        .exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
                        })
                        .exactOptional(),
                      pmi: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .default(1)
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .enum(['1', '2', '3', '4', '5', '6', '7'])
                            .default('1')
                            .meta({
                              description:
                                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({
                              description:
                                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                            })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                            })
                            .exactOptional(),
                          alternative_hosts_email_notification: z
                            .boolean()
                            .default(true)
                            .meta({
                              description:
                                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          approved_or_denied_countries_or_regions: z
                            .object({
                              approved_list: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'List of countries/regions from where participants can join this meeting. ',
                                })
                                .exactOptional(),
                              denied_list: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'List of countries/regions from where participants can not join this meeting. ',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                                })
                                .exactOptional(),
                              method: z
                                .enum(['approve', 'deny'])
                                .meta({
                                  description:
                                    'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Approve or block users from specific regions/countries from joining this meeting. \n',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_exception: z
                            .array(
                              z.object({
                                email: z
                                  .email()
                                  .meta({ description: 'Email address of the participant.' })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ description: 'Name of the participant.' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'The participants added here will receive unique meeting invite links and bypass authentication.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Meeting authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          breakout_room: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                                })
                                .exactOptional(),
                              rooms: z
                                .array(
                                  z.object({
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the breakout room.' })
                                      .exactOptional(),
                                    participants: z
                                      .array(z.string())
                                      .meta({
                                        description:
                                          'Email addresses of the participants who are to be assigned to the breakout room.',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Create room(s).' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Close registration after event date' })
                            .exactOptional(),
                          cn_meeting: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Host meeting in China.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          custom_keys: z
                            .array(
                              z.object({
                                key: z
                                  .string()
                                  .max(64)
                                  .meta({ description: 'Custom key associated with the user.' })
                                  .exactOptional(),
                                value: z
                                  .string()
                                  .max(256)
                                  .meta({
                                    description:
                                      'Value of the custom key associated with the user.',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .max(10)
                            .meta({
                              description: 'Custom keys and values assigned to the meeting.',
                            })
                            .exactOptional(),
                          encryption_type: z
                            .enum(['enhanced_encryption', 'e2ee'])
                            .meta({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                            })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          global_dial_in_numbers: z
                            .array(
                              z.object({
                                city: z
                                  .string()
                                  .meta({
                                    description:
                                      'City of the number, if any. For example, Chicago.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({ description: 'Country code. For example, BR.' })
                                  .exactOptional(),
                                country_name: z
                                  .string()
                                  .meta({
                                    description: 'Full name of country. For example, Brazil.',
                                  })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description: 'Phone number. For example, +1 2332357613.',
                                  })
                                  .exactOptional(),
                                type: z
                                  .enum(['toll', 'tollfree'])
                                  .meta({ description: 'Type of number. ' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'Global Dial-in Countries/Regions' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when the host joins the meeting.' })
                            .exactOptional(),
                          in_meeting: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Host meeting in India.' })
                            .exactOptional(),
                          jbh_time: z
                            .union([z.literal(0), z.literal(5), z.literal(10)])
                            .meta({
                              description:
                                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                            })
                            .exactOptional(),
                          join_before_host: z
                            .boolean()
                            .default(false)
                            .meta({
                              description:
                                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                            })
                            .exactOptional(),
                          language_interpretation: z
                            .object({
                              enable: z.boolean().exactOptional(),
                              interpreters: z
                                .array(
                                  z.object({
                                    email: z
                                      .email()
                                      .meta({ description: 'Email address of the interpreter.' })
                                      .exactOptional(),
                                    languages: z
                                      .string()
                                      .meta({
                                        description:
                                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                      })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({
                                  description: 'Information associated with the interpreter.',
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join meetings.',
                            })
                            .exactOptional(),
                          mute_upon_entry: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Mute participants upon entry.' })
                            .exactOptional(),
                          participant_video: z
                            .boolean()
                            .meta({
                              description: 'Start video when participants join the meeting.',
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({
                              description:
                                'Send confirmation email to registrants upon successful registration.',
                            })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description:
                                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                            })
                            .exactOptional(),
                          use_pmi: z
                            .boolean()
                            .default(false)
                            .meta({
                              description:
                                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                            })
                            .exactOptional(),
                          waiting_room: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable waiting room' })
                            .exactOptional(),
                          watermark: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Add watermark when viewing a shared screen.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Meeting settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
                        })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Timezone to format start_time' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Meeting topic' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Label of the tracking field.' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Value for the field.' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
                        .default(2)
                        .meta({ description: 'Meeting Type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Meeting object' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z
        .object({
          agenda: z
            .string()
            .max(2000)
            .meta({ description: 'Meeting description.' })
            .exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
            .exactOptional(),
          password: z
            .string()
            .max(10)
            .meta({
              description:
                'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .int()
                .max(365)
                .default(1)
                .meta({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .int()
                .default(1)
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .int()
                .meta({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .meta({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .enum(['1', '2', '3', '4', '5', '6', '7'])
                .default('1')
                .meta({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            })
            .exactOptional(),
          schedule_for: z
            .string()
            .meta({
              description:
                'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
            })
            .exactOptional(),
          settings: z
            .object({
              additional_data_center_regions: z
                .array(z.string())
                .meta({
                  description:
                    'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
                })
                .exactOptional(),
              allow_multiple_devices: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    "Alternative host's emails or IDs: multiple values separated by a comma.",
                })
                .exactOptional(),
              alternative_hosts_email_notification: z
                .boolean()
                .default(true)
                .meta({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                })
                .exactOptional(),
              approval_type: z
                .union([z.literal(0), z.literal(1), z.literal(2)])
                .default(2)
                .meta({
                  description:
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              approved_or_denied_countries_or_regions: z
                .object({
                  approved_list: z
                    .array(z.string())
                    .meta({
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    })
                    .exactOptional(),
                  denied_list: z
                    .array(z.string())
                    .meta({
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    })
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    })
                    .exactOptional(),
                  method: z
                    .enum(['approve', 'deny'])
                    .meta({
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({
                  description:
                    'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              breakout_room: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    })
                    .exactOptional(),
                  rooms: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Name of the breakout room.' })
                          .exactOptional(),
                        participants: z
                          .array(z.string())
                          .meta({
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Create room(s).' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                })
                .exactOptional(),
              close_registration: z
                .boolean()
                .default(false)
                .meta({ description: 'Close registration after event date' })
                .exactOptional(),
              cn_meeting: z
                .boolean()
                .default(false)
                .meta({ description: 'Host meeting in China.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              global_dial_in_countries: z
                .array(z.string())
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start video when the host joins the meeting.' })
                .exactOptional(),
              in_meeting: z
                .boolean()
                .default(false)
                .meta({ description: 'Host meeting in India.' })
                .exactOptional(),
              jbh_time: z
                .union([z.literal(0), z.literal(5), z.literal(10)])
                .meta({
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
                })
                .exactOptional(),
              language_interpretation: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                    })
                    .exactOptional(),
                  interpreters: z
                    .array(
                      z.object({
                        email: z
                          .email()
                          .meta({ description: 'Email address of the interpreter.' })
                          .exactOptional(),
                        languages: z
                          .string()
                          .meta({
                            description:
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information associated with the interpreter.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({
                  description:
                    'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                })
                .exactOptional(),
              mute_upon_entry: z
                .boolean()
                .default(false)
                .meta({ description: 'Mute participants upon entry.' })
                .exactOptional(),
              participant_video: z
                .boolean()
                .meta({ description: 'Start video when participants join the meeting.' })
                .exactOptional(),
              registrants_email_notification: z
                .boolean()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registration_type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .default(1)
                .meta({
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                })
                .exactOptional(),
              use_pmi: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
                })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
                })
                .exactOptional(),
              watermark: z
                .boolean()
                .default(false)
                .meta({ description: 'Add watermark when viewing a shared screen.' })
                .exactOptional(),
            })
            .meta({ description: 'Meeting settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
            })
            .exactOptional(),
          template_id: z
            .string()
            .meta({
              description:
                'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
          tracking_fields: z
            .array(
              z.object({
                field: z.string().meta({ description: 'Label of the tracking field.' }),
                value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
              }),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
            .default(2)
            .meta({
              description:
                'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base object for meeting.' }),
    ),
    validator(
      'form',
      z
        .object({
          agenda: z
            .string()
            .max(2000)
            .meta({ description: 'Meeting description.' })
            .exactOptional(),
          duration: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
            .exactOptional(),
          password: z
            .string()
            .max(10)
            .meta({
              description:
                'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().max(365),
                )
                .default(1)
                .meta({
                  description:
                    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(1)
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                })
                .exactOptional(),
              type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .meta({
                  description:
                    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .enum(['1', '2', '3', '4', '5', '6', '7'])
                .default('1')
                .meta({
                  description:
                    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            })
            .exactOptional(),
          schedule_for: z
            .string()
            .meta({
              description:
                'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
            })
            .exactOptional(),
          settings: z
            .object({
              additional_data_center_regions: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
                })
                .exactOptional(),
              allow_multiple_devices: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    "Alternative host's emails or IDs: multiple values separated by a comma.",
                })
                .exactOptional(),
              alternative_hosts_email_notification: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                })
                .exactOptional(),
              approval_type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(0), z.literal(1), z.literal(2)]),
                )
                .default(2)
                .meta({
                  description:
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              approved_or_denied_countries_or_regions: z
                .object({
                  approved_list: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    })
                    .exactOptional(),
                  denied_list: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    })
                    .exactOptional(),
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    })
                    .exactOptional(),
                  method: z
                    .enum(['approve', 'deny'])
                    .meta({
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({
                  description:
                    'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              breakout_room: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    })
                    .exactOptional(),
                  rooms: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          name: z
                            .string()
                            .meta({ description: 'Name of the breakout room.' })
                            .exactOptional(),
                          participants: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .meta({
                              description:
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                            })
                            .exactOptional(),
                        }),
                      ),
                    )
                    .meta({ description: 'Create room(s).' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                })
                .exactOptional(),
              close_registration: z
                .stringbool()
                .default(false)
                .meta({ description: 'Close registration after event date' })
                .exactOptional(),
              cn_meeting: z
                .stringbool()
                .default(false)
                .meta({ description: 'Host meeting in China.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              global_dial_in_countries: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start video when the host joins the meeting.' })
                .exactOptional(),
              in_meeting: z
                .stringbool()
                .default(false)
                .meta({ description: 'Host meeting in India.' })
                .exactOptional(),
              jbh_time: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(0), z.literal(5), z.literal(10)]),
                )
                .meta({
                  description:
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
                })
                .exactOptional(),
              language_interpretation: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                    })
                    .exactOptional(),
                  interpreters: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          email: z
                            .email()
                            .meta({ description: 'Email address of the interpreter.' })
                            .exactOptional(),
                          languages: z
                            .string()
                            .meta({
                              description:
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            })
                            .exactOptional(),
                        }),
                      ),
                    )
                    .meta({ description: 'Information associated with the interpreter.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                })
                .exactOptional(),
              meeting_authentication: z
                .stringbool()
                .meta({
                  description:
                    'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                })
                .exactOptional(),
              mute_upon_entry: z
                .stringbool()
                .default(false)
                .meta({ description: 'Mute participants upon entry.' })
                .exactOptional(),
              participant_video: z
                .stringbool()
                .meta({ description: 'Start video when participants join the meeting.' })
                .exactOptional(),
              registrants_email_notification: z
                .stringbool()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registration_type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .default(1)
                .meta({
                  description:
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                })
                .exactOptional(),
              use_pmi: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
                })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
                })
                .exactOptional(),
              watermark: z
                .stringbool()
                .default(false)
                .meta({ description: 'Add watermark when viewing a shared screen.' })
                .exactOptional(),
            })
            .meta({ description: 'Meeting settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
            })
            .exactOptional(),
          template_id: z
            .string()
            .meta({
              description:
                'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
          tracking_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  field: z.string().meta({ description: 'Label of the tracking field.' }),
                  value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)]),
            )
            .default(2)
            .meta({
              description:
                'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base object for meeting.' }),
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
                z.object({
                  pac_accounts: z
                    .array(
                      z.object({
                        conference_id: z
                          .int()
                          .meta({ description: 'Conference ID.' })
                          .exactOptional(),
                        dedicated_dial_in_number: z
                          .array(
                            z.object({
                              country: z
                                .string()
                                .meta({ description: 'Country code.' })
                                .exactOptional(),
                              number: z
                                .string()
                                .meta({ description: 'Dial-in number: length is less than 16.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of dedicated dial-in numbers.' })
                          .exactOptional(),
                        global_dial_in_numbers: z
                          .array(
                            z.object({
                              country: z
                                .string()
                                .meta({ description: 'Country code.' })
                                .exactOptional(),
                              number: z
                                .string()
                                .meta({ description: 'Dial-in number: length is less than 16.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of global dial-in numbers.' })
                          .exactOptional(),
                        listen_only_password: z
                          .string()
                          .max(6)
                          .meta({
                            description:
                              'Listen-Only password: numeric value - length is less than 6.',
                          })
                          .exactOptional(),
                        participant_password: z
                          .string()
                          .min(1)
                          .max(6)
                          .meta({
                            description:
                              'Participant password: numeric value - length is less than 6.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  pac_accounts: z
                    .array(
                      z.object({
                        conference_id: z
                          .int()
                          .meta({ description: 'Conference ID.' })
                          .exactOptional(),
                        dedicated_dial_in_number: z
                          .array(
                            z.object({
                              country: z
                                .string()
                                .meta({ description: 'Country code.' })
                                .exactOptional(),
                              number: z
                                .string()
                                .meta({ description: 'Dial-in number: length is less than 16.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of dedicated dial-in numbers.' })
                          .exactOptional(),
                        global_dial_in_numbers: z
                          .array(
                            z.object({
                              country: z
                                .string()
                                .meta({ description: 'Country code.' })
                                .exactOptional(),
                              number: z
                                .string()
                                .meta({ description: 'Dial-in number: length is less than 16.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of global dial-in numbers.' })
                          .exactOptional(),
                        listen_only_password: z
                          .string()
                          .max(6)
                          .meta({
                            description:
                              'Listen-Only password: numeric value - length is less than 6.',
                          })
                          .exactOptional(),
                        participant_password: z
                          .string()
                          .min(1)
                          .max(6)
                          .meta({
                            description:
                              'Participant password: numeric value - length is less than 6.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        password: z
          .string()
          .meta({
            description:
              'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
          }),
      }),
    ),
    validator(
      'form',
      z.object({
        password: z
          .string()
          .meta({
            description:
              'User password. Should be less than 32 characters.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.',
          }),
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
                z
                  .object({
                    permissions: z
                      .array(z.string())
                      .meta({ description: 'List of user permissions.' })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    permissions: z
                      .array(z.string())
                      .meta({ description: 'List of user permissions.' })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator('form', z.object({ pic_file: z.file().meta({ description: "The file's path. " }) })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        duration: z
          .int()
          .min(20)
          .max(1440)
          .meta({
            description:
              "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
          })
          .exactOptional(),
        status: z
          .enum(['Do_No_Disturb', 'Away', 'Available'])
          .meta({
            description:
              'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(20).max(1440),
          )
          .meta({
            description:
              "If you're updating the status to `Do_Not_Disturb`, specify a duration in minutes for which the status should remain as `Do_Not_Disturb`. \n\nThe default value is 20 minutes and the maximum allowed value is 1440 minutes.",
          })
          .exactOptional(),
        status: z
          .enum(['Do_No_Disturb', 'Away', 'Available'])
          .meta({
            description:
              'Presence status of the user. The value can be set to one of the following:<br>\n* `Away`\n* `Do_Not_Disturb`\n* `Available`\n\nUsers who are on Zoom Client with a version **lower than 5.3.0** can update the status from:\n* `Away` to `Do_Not_Disturb` \n* `Available` to `Do-Not_Disturb`\n\nUsers who are on **Zoom Client 5.3.0** or higher can update the status from:\n* `Do_Not_Disturb` to `Away`\n* `Do_Not_Disturb` to `Available`\n* `Available` to `Away`\n* `Away` to `Available`',
          })
          .exactOptional(),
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
                z
                  .intersection(
                    z.intersection(
                      z
                        .object({
                          from: z.iso.date().meta({ description: 'Start Date.' }).exactOptional(),
                          to: z.iso.date().meta({ description: 'End Date.' }).exactOptional(),
                        })
                        .meta({ description: 'DateTime Object.' }),
                      z
                        .object({
                          next_page_token: z
                            .string()
                            .meta({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            })
                            .exactOptional(),
                          page_count: z
                            .int()
                            .meta({
                              description: 'The number of pages returned for the request made.',
                            })
                            .exactOptional(),
                          page_size: z
                            .int()
                            .max(300)
                            .default(30)
                            .meta({
                              description:
                                'The number of records returned within a single API call.',
                            })
                            .exactOptional(),
                          total_records: z
                            .int()
                            .meta({
                              description: 'The number of all records available across pages.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Pagination object.' }),
                    ),
                    z.object({
                      meetings: z
                        .array(
                          z
                            .intersection(
                              z.object({
                                account_id: z
                                  .string()
                                  .meta({ description: 'Unique Identifier of the user account.' })
                                  .exactOptional(),
                                duration: z
                                  .int()
                                  .meta({ description: 'Meeting duration.' })
                                  .exactOptional(),
                                host_id: z
                                  .string()
                                  .meta({ description: 'ID of the user set as host of meeting.' })
                                  .exactOptional(),
                                id: z
                                  .string()
                                  .meta({
                                    description: 'Meeting ID - also known as the meeting number.',
                                  })
                                  .exactOptional(),
                                recording_count: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of recording files returned in the response of this API call.',
                                  })
                                  .exactOptional(),
                                start_time: z.iso
                                  .datetime({ offset: true })
                                  .meta({ description: 'The time at which the meeting started.' })
                                  .exactOptional(),
                                topic: z
                                  .string()
                                  .meta({ description: 'Meeting topic.' })
                                  .exactOptional(),
                                total_size: z
                                  .string()
                                  .meta({ description: 'Total size of the recording.' })
                                  .exactOptional(),
                                type: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                                  })
                                  .exactOptional(),
                                uuid: z
                                  .string()
                                  .meta({
                                    description:
                                      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                                  })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  recording_files: z
                                    .array(
                                      z
                                        .object({
                                          deleted_time: z
                                            .string()
                                            .meta({
                                              description:
                                                'The time at which recording was deleted. Returned in the response only for trash query.',
                                            })
                                            .exactOptional(),
                                          download_url: z
                                            .string()
                                            .meta({
                                              description:
                                                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                            })
                                            .exactOptional(),
                                          file_size: z
                                            .number()
                                            .meta({ description: 'The recording file size.' })
                                            .exactOptional(),
                                          file_type: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                            })
                                            .exactOptional(),
                                          id: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording file ID. Included in the response of general query.',
                                            })
                                            .exactOptional(),
                                          meeting_id: z
                                            .string()
                                            .meta({ description: 'The meeting ID. ' })
                                            .exactOptional(),
                                          play_url: z
                                            .string()
                                            .meta({
                                              description:
                                                'The URL using which a recording file can be played.',
                                            })
                                            .exactOptional(),
                                          recording_end: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording end time. Response in general query.',
                                            })
                                            .exactOptional(),
                                          recording_start: z
                                            .string()
                                            .meta({ description: 'The recording start time.' })
                                            .exactOptional(),
                                          recording_type: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                            })
                                            .exactOptional(),
                                          status: z
                                            .literal('completed')
                                            .meta({ description: 'The recording status.' })
                                            .exactOptional(),
                                        })
                                        .meta({ description: 'Recording file object.' }),
                                    )
                                    .meta({ description: 'List of recording file.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'List of recording file.' }),
                            )
                            .meta({ description: 'The recording meeting object.' }),
                        )
                        .meta({ description: 'List of recordings.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of recordings.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z.intersection(
                      z
                        .object({
                          from: z.iso.date().meta({ description: 'Start Date.' }).exactOptional(),
                          to: z.iso.date().meta({ description: 'End Date.' }).exactOptional(),
                        })
                        .meta({ description: 'DateTime Object.' }),
                      z
                        .object({
                          next_page_token: z
                            .string()
                            .meta({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            })
                            .exactOptional(),
                          page_count: z
                            .int()
                            .meta({
                              description: 'The number of pages returned for the request made.',
                            })
                            .exactOptional(),
                          page_size: z
                            .int()
                            .max(300)
                            .default(30)
                            .meta({
                              description:
                                'The number of records returned within a single API call.',
                            })
                            .exactOptional(),
                          total_records: z
                            .int()
                            .meta({
                              description: 'The number of all records available across pages.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Pagination object.' }),
                    ),
                    z.object({
                      meetings: z
                        .array(
                          z
                            .intersection(
                              z.object({
                                account_id: z
                                  .string()
                                  .meta({ description: 'Unique Identifier of the user account.' })
                                  .exactOptional(),
                                duration: z
                                  .int()
                                  .meta({ description: 'Meeting duration.' })
                                  .exactOptional(),
                                host_id: z
                                  .string()
                                  .meta({ description: 'ID of the user set as host of meeting.' })
                                  .exactOptional(),
                                id: z
                                  .string()
                                  .meta({
                                    description: 'Meeting ID - also known as the meeting number.',
                                  })
                                  .exactOptional(),
                                recording_count: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of recording files returned in the response of this API call.',
                                  })
                                  .exactOptional(),
                                start_time: z.iso
                                  .datetime({ offset: true })
                                  .meta({ description: 'The time at which the meeting started.' })
                                  .exactOptional(),
                                topic: z
                                  .string()
                                  .meta({ description: 'Meeting topic.' })
                                  .exactOptional(),
                                total_size: z
                                  .string()
                                  .meta({ description: 'Total size of the recording.' })
                                  .exactOptional(),
                                type: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                                  })
                                  .exactOptional(),
                                uuid: z
                                  .string()
                                  .meta({
                                    description:
                                      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                                  })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  recording_files: z
                                    .array(
                                      z
                                        .object({
                                          deleted_time: z
                                            .string()
                                            .meta({
                                              description:
                                                'The time at which recording was deleted. Returned in the response only for trash query.',
                                            })
                                            .exactOptional(),
                                          download_url: z
                                            .string()
                                            .meta({
                                              description:
                                                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                            })
                                            .exactOptional(),
                                          file_size: z
                                            .number()
                                            .meta({ description: 'The recording file size.' })
                                            .exactOptional(),
                                          file_type: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                            })
                                            .exactOptional(),
                                          id: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording file ID. Included in the response of general query.',
                                            })
                                            .exactOptional(),
                                          meeting_id: z
                                            .string()
                                            .meta({ description: 'The meeting ID. ' })
                                            .exactOptional(),
                                          play_url: z
                                            .string()
                                            .meta({
                                              description:
                                                'The URL using which a recording file can be played.',
                                            })
                                            .exactOptional(),
                                          recording_end: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording end time. Response in general query.',
                                            })
                                            .exactOptional(),
                                          recording_start: z
                                            .string()
                                            .meta({ description: 'The recording start time.' })
                                            .exactOptional(),
                                          recording_type: z
                                            .string()
                                            .meta({
                                              description:
                                                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                            })
                                            .exactOptional(),
                                          status: z
                                            .literal('completed')
                                            .meta({ description: 'The recording status.' })
                                            .exactOptional(),
                                        })
                                        .meta({ description: 'Recording file object.' }),
                                    )
                                    .meta({ description: 'List of recording file.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'List of recording file.' }),
                            )
                            .meta({ description: 'The recording meeting object.' }),
                        )
                        .meta({ description: 'List of recordings.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of recordings.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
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
        mc: z.string().default('false').exactOptional(),
        trash: z.stringbool().default(false).exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
        trash_type: z.string().default('meeting_recordings').exactOptional(),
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
                z
                  .object({
                    schedulers: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: 'Email address of the scheduler.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Unique Identifier (User ID) of the Scheduler.' })
                            .exactOptional(),
                          pmi: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'PMI of the meeting host in long (int64) format.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'List of users for whom the current user can schedule meetings.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: "List of user's schedulers." }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    schedulers: z
                      .array(
                        z.object({
                          email: z
                            .string()
                            .meta({ description: 'Email address of the scheduler.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Unique Identifier (User ID) of the Scheduler.' })
                            .exactOptional(),
                          pmi: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'PMI of the meeting host in long (int64) format.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'List of users for whom the current user can schedule meetings.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: "List of user's schedulers." }),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string() })),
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
    validator('param', z.object({ userId: z.string(), schedulerId: z.string() })),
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
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'When an alternative host is set or removed from a meeting.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'When a meeting is cancelled.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'When attendees join meeting before host.' })
                          .exactOptional(),
                        schedule_for_reminder: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    feature: z
                      .object({
                        cn_meeting: z
                          .boolean()
                          .meta({ description: 'Host meeting in China.' })
                          .exactOptional(),
                        in_meeting: z
                          .boolean()
                          .meta({ description: 'Host meeting in India.' })
                          .exactOptional(),
                        large_meeting: z
                          .boolean()
                          .meta({ description: 'Large meeting feature.' })
                          .exactOptional(),
                        large_meeting_capacity: z
                          .int()
                          .meta({
                            description:
                              'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
                          })
                          .exactOptional(),
                        meeting_capacity: z
                          .int()
                          .meta({ description: 'User’s meeting capacity.' })
                          .exactOptional(),
                        webinar: z
                          .boolean()
                          .meta({ description: 'Webinar feature.' })
                          .exactOptional(),
                        webinar_capacity: z
                          .int()
                          .meta({
                            description:
                              'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
                          })
                          .exactOptional(),
                        zoom_phone: z
                          .boolean()
                          .meta({ description: 'Zoom phone feature.' })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        allow_live_streaming: z
                          .boolean()
                          .meta({ description: 'Allow live streaming.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Allow participants to use annotation tools.' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Auto save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate breakout rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable chat during meeting for all participants.' })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable closed captions.' })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Allow the host to add co-hosts.' })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        custom_live_streaming_service: z
                          .boolean()
                          .meta({ description: 'Allow custom live streaming.' })
                          .exactOptional(),
                        custom_service_instructions: z
                          .string()
                          .meta({ description: 'Custom service instructions.' })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                            z.literal('DE'),
                            z.literal('NL'),
                            z.literal('LA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description:
                              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .enum(['host', 'all', 'none'])
                          .default('all')
                          .meta({
                            description:
                              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                          })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .default(false)
                          .meta({
                            description: 'Allow another user to take control of the camera.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable option to send feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable group HD video.' })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable non-verbal feedback through screens.' })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Add polls to the meeting controls.' })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable 1:1 private chat between participants during meetings.',
                          })
                          .exactOptional(),
                        record_play_voice: z
                          .boolean()
                          .meta({ description: 'Record and play their own voice.' })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable remote control during screensharing.' })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to provide 1:1 remote support to a participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings\n',
                          })
                          .exactOptional(),
                        share_dual_camera: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Share dual camera (deprecated).' })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow user to upload custom backgrounds.' })
                              .exactOptional(),
                            allow_videos: z
                              .boolean()
                              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                              .exactOptional(),
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable virtual background.' })
                              .exactOptional(),
                            files: z
                              .array(
                                z.object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Unique identifier of the file.' })
                                    .exactOptional(),
                                  is_default: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'File name.' })
                                    .exactOptional(),
                                  size: z
                                    .string()
                                    .meta({ description: 'File size.' })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ description: 'File type.' })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Settings to manage virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable Waiting room - if enabled, attendees can only join after host approves.',
                          })
                          .exactOptional(),
                        who_can_share_screen: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        who_can_share_screen_when_someone_is_sharing: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        workplace_by_facebook: z
                          .boolean()
                          .meta({
                            description:
                              'Allow livestreaming by host through Workplace by Facebook.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    profile: z
                      .object({
                        recording_storage_location: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Abbreviated country code.' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        ask_host_to_confirm_disclaimer: z
                          .boolean()
                          .meta({ description: 'Ask host to confirm the disclaimer.' })
                          .exactOptional(),
                        ask_participants_to_consent_disclaimer: z
                          .boolean()
                          .meta({
                            description:
                              'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Auto delete cloud recordings.' })
                          .exactOptional(),
                        auto_delete_cmr_days: z
                          .int()
                          .min(1)
                          .max(60)
                          .meta({
                            description:
                              'A specified number of days of auto delete cloud recordings.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .enum(['local', 'cloud', 'none'])
                          .default('local')
                          .meta({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                          })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Cloud recording.' })
                          .exactOptional(),
                        host_pause_stop_recording: z
                          .boolean()
                          .default(false)
                          .meta({
                            description: 'Host can pause/stop the auto recording in the cloud.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({ description: 'Local recording.' })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record the gallery view.' })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record the active speaker view.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({ description: 'Audio transcript.' })
                          .exactOptional(),
                        recording_disclaimer: z
                          .boolean()
                          .meta({
                            description:
                              'Show a disclaimer to participants before a recording starts\n',
                          })
                          .exactOptional(),
                        recording_password_requirement: z
                          .object({
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .max(10)
                              .meta({ description: 'Minimum required length for the passcode.' })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain only numeric characters.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Save chat text from the meeting.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Show timestamp on video.' })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .enum(['both', 'telephony', 'voip', 'thirdParty'])
                          .default('voip')
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                          })
                          .exactOptional(),
                        default_password_for_scheduled_meetings: z
                          .string()
                          .meta({ description: 'Passcode for already scheduled meetings\n' })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for personal meetings if attendees can join before host.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({ description: 'Join the meeting before host arrives.' })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        participants_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participants video on.' })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .string()
                          .meta({ description: 'PMI passcode\n' })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and require passcode for participants joining by phone.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['jbh_only', 'all', 'none'])
                          .meta({
                            description:
                              'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        use_pmi_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                          })
                          .exactOptional(),
                        use_pmi_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z
                          .string()
                          .max(2048)
                          .default('')
                          .meta({ description: 'Third party audio conference info.' })
                          .exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({
                            description:
                              'Show the international numbers link on the invitation email.',
                          })
                          .exactOptional(),
                        telephony_regions: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony region options provided by Zoom to select from.',
                              })
                              .exactOptional(),
                            selection_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                          })
                          .exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({ description: 'Third party audio conference.' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
                        call_out_countries: z
                          .array(z.any())
                          .meta({ description: 'Call Out Countries/Regions' })
                          .exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({
                            description: 'Show international numbers link on the invitation email',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: TSP.' })
                      .exactOptional(),
                  }),
                  z.xor([
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domains' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum([
                                'enforce_login',
                                'enforce_login_with_same_account',
                                'enforce_login_with_domains',
                              ])
                              .meta({
                                description:
                                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                              })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Meeting Authentication Options' })
                        .exactOptional(),
                      meeting_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can join meetings' })
                        .exactOptional(),
                    }),
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domians' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                              .meta({ description: 'Authentication type' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Authentication Options' })
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
                        encryption_type: z
                          .enum(['enhanced_encryption', 'e2ee'])
                          .meta({
                            description:
                              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          })
                          .exactOptional(),
                        end_to_end_encrypted_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                          })
                          .exactOptional(),
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'When an alternative host is set or removed from a meeting.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'When a meeting is cancelled.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'When attendees join meeting before host.' })
                          .exactOptional(),
                        schedule_for_reminder: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    feature: z
                      .object({
                        cn_meeting: z
                          .boolean()
                          .meta({ description: 'Host meeting in China.' })
                          .exactOptional(),
                        in_meeting: z
                          .boolean()
                          .meta({ description: 'Host meeting in India.' })
                          .exactOptional(),
                        large_meeting: z
                          .boolean()
                          .meta({ description: 'Large meeting feature.' })
                          .exactOptional(),
                        large_meeting_capacity: z
                          .int()
                          .meta({
                            description:
                              'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
                          })
                          .exactOptional(),
                        meeting_capacity: z
                          .int()
                          .meta({ description: 'User’s meeting capacity.' })
                          .exactOptional(),
                        webinar: z
                          .boolean()
                          .meta({ description: 'Webinar feature.' })
                          .exactOptional(),
                        webinar_capacity: z
                          .int()
                          .meta({
                            description:
                              'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
                          })
                          .exactOptional(),
                        zoom_phone: z
                          .boolean()
                          .meta({ description: 'Zoom phone feature.' })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        allow_live_streaming: z
                          .boolean()
                          .meta({ description: 'Allow live streaming.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Allow participants to use annotation tools.' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Auto save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate breakout rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable chat during meeting for all participants.' })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable closed captions.' })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Allow the host to add co-hosts.' })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        custom_live_streaming_service: z
                          .boolean()
                          .meta({ description: 'Allow custom live streaming.' })
                          .exactOptional(),
                        custom_service_instructions: z
                          .string()
                          .meta({ description: 'Custom service instructions.' })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                            z.literal('DE'),
                            z.literal('NL'),
                            z.literal('LA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description:
                              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .enum(['host', 'all', 'none'])
                          .default('all')
                          .meta({
                            description:
                              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                          })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .default(false)
                          .meta({
                            description: 'Allow another user to take control of the camera.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable option to send feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable group HD video.' })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable non-verbal feedback through screens.' })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Add polls to the meeting controls.' })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable 1:1 private chat between participants during meetings.',
                          })
                          .exactOptional(),
                        record_play_voice: z
                          .boolean()
                          .meta({ description: 'Record and play their own voice.' })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable remote control during screensharing.' })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to provide 1:1 remote support to a participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings\n',
                          })
                          .exactOptional(),
                        share_dual_camera: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Share dual camera (deprecated).' })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow user to upload custom backgrounds.' })
                              .exactOptional(),
                            allow_videos: z
                              .boolean()
                              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                              .exactOptional(),
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable virtual background.' })
                              .exactOptional(),
                            files: z
                              .array(
                                z.object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Unique identifier of the file.' })
                                    .exactOptional(),
                                  is_default: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'File name.' })
                                    .exactOptional(),
                                  size: z
                                    .string()
                                    .meta({ description: 'File size.' })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ description: 'File type.' })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Settings to manage virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Enable Waiting room - if enabled, attendees can only join after host approves.',
                          })
                          .exactOptional(),
                        who_can_share_screen: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        who_can_share_screen_when_someone_is_sharing: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        workplace_by_facebook: z
                          .boolean()
                          .meta({
                            description:
                              'Allow livestreaming by host through Workplace by Facebook.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    profile: z
                      .object({
                        recording_storage_location: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Abbreviated country code.' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        ask_host_to_confirm_disclaimer: z
                          .boolean()
                          .meta({ description: 'Ask host to confirm the disclaimer.' })
                          .exactOptional(),
                        ask_participants_to_consent_disclaimer: z
                          .boolean()
                          .meta({
                            description:
                              'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Auto delete cloud recordings.' })
                          .exactOptional(),
                        auto_delete_cmr_days: z
                          .int()
                          .min(1)
                          .max(60)
                          .meta({
                            description:
                              'A specified number of days of auto delete cloud recordings.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .enum(['local', 'cloud', 'none'])
                          .default('local')
                          .meta({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                          })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Cloud recording.' })
                          .exactOptional(),
                        host_pause_stop_recording: z
                          .boolean()
                          .default(false)
                          .meta({
                            description: 'Host can pause/stop the auto recording in the cloud.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({ description: 'Local recording.' })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record the gallery view.' })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Record the active speaker view.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({ description: 'Audio transcript.' })
                          .exactOptional(),
                        recording_disclaimer: z
                          .boolean()
                          .meta({
                            description:
                              'Show a disclaimer to participants before a recording starts\n',
                          })
                          .exactOptional(),
                        recording_password_requirement: z
                          .object({
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .max(10)
                              .meta({ description: 'Minimum required length for the passcode.' })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not passcode must contain only numeric characters.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Save chat text from the meeting.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .default(false)
                          .meta({ description: 'Show timestamp on video.' })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .enum(['both', 'telephony', 'voip', 'thirdParty'])
                          .default('voip')
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                          })
                          .exactOptional(),
                        default_password_for_scheduled_meetings: z
                          .string()
                          .meta({ description: 'Passcode for already scheduled meetings\n' })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for personal meetings if attendees can join before host.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({ description: 'Join the meeting before host arrives.' })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        participants_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participants video on.' })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .string()
                          .meta({ description: 'PMI passcode\n' })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and require passcode for participants joining by phone.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['jbh_only', 'all', 'none'])
                          .meta({
                            description:
                              'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        use_pmi_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                          })
                          .exactOptional(),
                        use_pmi_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z
                          .string()
                          .max(2048)
                          .default('')
                          .meta({ description: 'Third party audio conference info.' })
                          .exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({
                            description:
                              'Show the international numbers link on the invitation email.',
                          })
                          .exactOptional(),
                        telephony_regions: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony region options provided by Zoom to select from.',
                              })
                              .exactOptional(),
                            selection_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                          })
                          .exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({ description: 'Third party audio conference.' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
                        call_out_countries: z
                          .array(z.any())
                          .meta({ description: 'Call Out Countries/Regions' })
                          .exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({
                            description: 'Show international numbers link on the invitation email',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: TSP.' })
                      .exactOptional(),
                  }),
                  z.xor([
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domains' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum([
                                'enforce_login',
                                'enforce_login_with_same_account',
                                'enforce_login_with_domains',
                              ])
                              .meta({
                                description:
                                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                              })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Meeting Authentication Options' })
                        .exactOptional(),
                      meeting_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can join meetings' })
                        .exactOptional(),
                    }),
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domians' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                              .meta({ description: 'Authentication type' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Authentication Options' })
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
                        encryption_type: z
                          .enum(['enhanced_encryption', 'e2ee'])
                          .meta({
                            description:
                              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                          })
                          .exactOptional(),
                        end_to_end_encrypted_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                          })
                          .exactOptional(),
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ]),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        login_type: z.enum(['0', '1', '99', '100', '101']).exactOptional(),
        option: z.enum(['meeting_authentication', 'recording_authentication']).exactOptional(),
        custom_query_fields: z.string().exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        option: z
          .enum(['meeting_authentication', 'recording_authentication', 'meeting_secuirty'])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .boolean()
                .default(false)
                .meta({ description: 'When an alternative host is set or removed from a meeting.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .boolean()
                .default(false)
                .meta({ description: 'When a meeting is cancelled.' })
                .exactOptional(),
              jbh_reminder: z
                .boolean()
                .default(false)
                .meta({ description: 'When attendees join meeting before host.' })
                .exactOptional(),
              schedule_for_reminder: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          feature: z
            .object({
              large_meeting: z
                .boolean()
                .meta({
                  description:
                    'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                })
                .exactOptional(),
              large_meeting_capacity: z
                .int()
                .meta({
                  description:
                    'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                })
                .exactOptional(),
              meeting_capacity: z
                .int()
                .meta({
                  description:
                    "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                })
                .exactOptional(),
              webinar: z
                .boolean()
                .meta({ description: 'Enable Webinar feature for the user.' })
                .exactOptional(),
              webinar_capacity: z
                .int()
                .meta({
                  description:
                    'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                })
                .exactOptional(),
              zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          in_meeting: z
            .object({
              allow_live_streaming: z
                .boolean()
                .meta({ description: 'Allow live streaming.' })
                .exactOptional(),
              annotation: z
                .boolean()
                .default(false)
                .meta({ description: 'Allow participants to use annotation tools.' })
                .exactOptional(),
              attendee_on_hold: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_saving_chat: z
                .boolean()
                .default(false)
                .meta({ description: 'Auto save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to split meeting participants into separate breakout rooms.',
                })
                .exactOptional(),
              chat: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable chat during meeting for all participants.' })
                .exactOptional(),
              closed_caption: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable closed captions.' })
                .exactOptional(),
              co_host: z
                .boolean()
                .default(false)
                .meta({ description: 'Allow the host to add co-hosts.' })
                .exactOptional(),
              custom_data_center_regions: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              custom_live_streaming_service: z
                .boolean()
                .meta({ description: 'Allow custom live streaming.' })
                .exactOptional(),
              custom_service_instructions: z
                .string()
                .meta({ description: 'Custom service instructions.' })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                  z.literal('DE'),
                  z.literal('NL'),
                  z.literal('LA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              e2e_encryption: z
                .boolean()
                .meta({
                  description:
                    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                })
                .exactOptional(),
              entry_exit_chime: z
                .enum(['host', 'all', 'none'])
                .default('all')
                .meta({
                  description:
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                })
                .exactOptional(),
              far_end_camera_control: z
                .boolean()
                .default(false)
                .meta({ description: 'Allow another user to take control of the camera.' })
                .exactOptional(),
              feedback: z
                .boolean()
                .default(false)
                .meta({
                  description: 'Enable option to send feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                })
                .exactOptional(),
              group_hd: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable group HD video.' })
                .exactOptional(),
              non_verbal_feedback: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable non-verbal feedback through screens.' })
                .exactOptional(),
              polling: z
                .boolean()
                .default(false)
                .meta({ description: 'Add polls to the meeting controls.' })
                .exactOptional(),
              private_chat: z
                .boolean()
                .default(false)
                .meta({
                  description: 'Enable 1:1 private chat between participants during meetings.',
                })
                .exactOptional(),
              record_play_voice: z
                .boolean()
                .meta({ description: 'Record and play their own voice.' })
                .exactOptional(),
              remote_control: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable remote control during screensharing.' })
                .exactOptional(),
              remote_support: z
                .boolean()
                .default(false)
                .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
                .exactOptional(),
              request_permission_to_unmute: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .boolean()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings\n',
                })
                .exactOptional(),
              share_dual_camera: z
                .boolean()
                .default(false)
                .meta({ description: 'Share dual camera (deprecated).' })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .boolean()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              virtual_background: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              virtual_background_settings: z
                .object({
                  allow_upload_custom: z
                    .boolean()
                    .meta({ description: 'Allow user to upload custom backgrounds.' })
                    .exactOptional(),
                  allow_videos: z
                    .boolean()
                    .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({ description: 'Enable virtual background.' })
                    .exactOptional(),
                  files: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the file.' })
                          .exactOptional(),
                        is_default: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether or not this file is the default virtual background file.',
                          })
                          .exactOptional(),
                        name: z.string().meta({ description: 'File name.' }).exactOptional(),
                        size: z.string().meta({ description: 'File size.' }).exactOptional(),
                        type: z.string().meta({ description: 'File type.' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Settings to manage virtual background.' })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                })
                .exactOptional(),
              who_can_share_screen: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              who_can_share_screen_when_someone_is_sharing: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              workplace_by_facebook: z
                .boolean()
                .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          profile: z
            .object({
              recording_storage_location: z
                .object({
                  allowed_values: z
                    .array(z.string())
                    .meta({
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Abbreviated country code.' })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              ask_host_to_confirm_disclaimer: z
                .boolean()
                .meta({ description: 'Ask host to confirm the disclaimer.' })
                .exactOptional(),
              ask_participants_to_consent_disclaimer: z
                .boolean()
                .meta({
                  description:
                    'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                })
                .exactOptional(),
              auto_delete_cmr: z
                .boolean()
                .default(false)
                .meta({ description: 'Auto delete cloud recordings.' })
                .exactOptional(),
              auto_delete_cmr_days: z
                .int()
                .min(1)
                .max(60)
                .meta({
                  description: 'A specified number of days of auto delete cloud recordings.',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('local')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              cloud_recording: z
                .boolean()
                .default(false)
                .meta({ description: 'Cloud recording.' })
                .exactOptional(),
              host_pause_stop_recording: z
                .boolean()
                .default(false)
                .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .boolean()
                .meta({ description: 'Local recording.' })
                .exactOptional(),
              record_audio_file: z
                .boolean()
                .default(false)
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .boolean()
                .default(false)
                .meta({ description: 'Record the gallery view.' })
                .exactOptional(),
              record_speaker_view: z
                .boolean()
                .default(false)
                .meta({ description: 'Record the active speaker view.' })
                .exactOptional(),
              recording_audio_transcript: z
                .boolean()
                .meta({ description: 'Audio transcript.' })
                .exactOptional(),
              recording_disclaimer: z
                .boolean()
                .meta({
                  description: 'Show a disclaimer to participants before a recording starts\n',
                })
                .exactOptional(),
              recording_password_requirement: z
                .object({
                  have_letter: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .max(10)
                    .meta({ description: 'Minimum required length for the passcode.' })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain only numeric characters.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                })
                .exactOptional(),
              save_chat_text: z
                .boolean()
                .default(false)
                .meta({ description: 'Save chat text from the meeting.' })
                .exactOptional(),
              show_timestamp: z
                .boolean()
                .default(false)
                .meta({ description: 'Show timestamp on video.' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .enum(['both', 'telephony', 'voip', 'thirdParty'])
                .default('voip')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                })
                .exactOptional(),
              default_password_for_scheduled_meetings: z
                .string()
                .meta({ description: 'Passcode for already scheduled meetings\n' })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for personal meetings if attendees can join before host.',
                })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .meta({ description: 'Join the meeting before host arrives.' })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .union([
                      z.literal(0),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                      z.literal(8),
                    ])
                    .exactOptional(),
                  have_letter: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              participants_video: z
                .boolean()
                .meta({ description: 'Start meetings with participants video on.' })
                .exactOptional(),
              personal_meeting: z
                .boolean()
                .meta({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
              pstn_password_protected: z
                .boolean()
                .meta({
                  description: 'Generate and require passcode for participants joining by phone.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['jbh_only', 'all', 'none'])
                .meta({
                  description:
                    'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              use_pmi_for_instant_meetings: z
                .boolean()
                .meta({
                  description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                })
                .exactOptional(),
              use_pmi_for_scheduled_meetings: z
                .boolean()
                .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z
                .string()
                .max(2048)
                .default('')
                .meta({ description: 'Third party audio conference info.' })
                .exactOptional(),
              show_international_numbers_link: z
                .boolean()
                .meta({
                  description: 'Show the international numbers link on the invitation email.',
                })
                .exactOptional(),
              telephony_regions: z
                .object({
                  selection_values: z
                    .array(z.string())
                    .meta({
                      description:
                        'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Indicates where most of the participants call into or call from duriing a meeting.',
                })
                .exactOptional(),
              third_party_audio: z
                .boolean()
                .meta({ description: 'Third party audio conference.' })
                .exactOptional(),
            })
            .exactOptional(),
          tsp: z
            .object({
              call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
              call_out_countries: z
                .array(z.any())
                .meta({ description: 'Call Out Countries/Regions' })
                .exactOptional(),
              show_international_numbers_link: z
                .boolean()
                .meta({ description: 'Show international numbers link on the invitation email' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: TSP.' })
            .exactOptional(),
        }),
        z.xor([
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domains' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ])
                  .meta({
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Meeting Authentication Options' })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: 'Only authenticated users can join meetings' })
              .exactOptional(),
          }),
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domians: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                  .meta({ description: 'Authentication type' })
                  .exactOptional(),
              })
              .meta({ description: 'Authentication Options' })
              .exactOptional(),
            recording_authentication: z
              .boolean()
              .meta({ description: 'Only authenticated users can view cloud recordings' })
              .exactOptional(),
          }),
        ]),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .boolean()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .boolean()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
              meeting_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .union([
                      z.literal(0),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                      z.literal(8),
                    ])
                    .exactOptional(),
                  have_letter: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .boolean()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .union([z.literal(0), z.literal(1), z.literal(2)])
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .int()
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.union([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .stringbool()
                .default(false)
                .meta({ description: 'When an alternative host is set or removed from a meeting.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .stringbool()
                .default(false)
                .meta({ description: 'When a meeting is cancelled.' })
                .exactOptional(),
              jbh_reminder: z
                .stringbool()
                .default(false)
                .meta({ description: 'When attendees join meeting before host.' })
                .exactOptional(),
              schedule_for_reminder: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          feature: z
            .object({
              large_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
                })
                .exactOptional(),
              large_meeting_capacity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
                })
                .exactOptional(),
              meeting_capacity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
                })
                .exactOptional(),
              webinar: z
                .stringbool()
                .meta({ description: 'Enable Webinar feature for the user.' })
                .exactOptional(),
              webinar_capacity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
                })
                .exactOptional(),
              zoom_phone: z
                .stringbool()
                .meta({ description: 'Zoom phone feature.' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          in_meeting: z
            .object({
              allow_live_streaming: z
                .stringbool()
                .meta({ description: 'Allow live streaming.' })
                .exactOptional(),
              annotation: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allow participants to use annotation tools.' })
                .exactOptional(),
              attendee_on_hold: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_saving_chat: z
                .stringbool()
                .default(false)
                .meta({ description: 'Auto save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to split meeting participants into separate breakout rooms.',
                })
                .exactOptional(),
              chat: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable chat during meeting for all participants.' })
                .exactOptional(),
              closed_caption: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable closed captions.' })
                .exactOptional(),
              co_host: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allow the host to add co-hosts.' })
                .exactOptional(),
              custom_data_center_regions: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              custom_live_streaming_service: z
                .stringbool()
                .meta({ description: 'Allow custom live streaming.' })
                .exactOptional(),
              custom_service_instructions: z
                .string()
                .meta({ description: 'Custom service instructions.' })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                  z.literal('DE'),
                  z.literal('NL'),
                  z.literal('LA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              e2e_encryption: z
                .stringbool()
                .meta({
                  description:
                    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                })
                .exactOptional(),
              entry_exit_chime: z
                .enum(['host', 'all', 'none'])
                .default('all')
                .meta({
                  description:
                    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
                })
                .exactOptional(),
              far_end_camera_control: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allow another user to take control of the camera.' })
                .exactOptional(),
              feedback: z
                .stringbool()
                .default(false)
                .meta({
                  description: 'Enable option to send feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
                })
                .exactOptional(),
              group_hd: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable group HD video.' })
                .exactOptional(),
              non_verbal_feedback: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable non-verbal feedback through screens.' })
                .exactOptional(),
              polling: z
                .stringbool()
                .default(false)
                .meta({ description: 'Add polls to the meeting controls.' })
                .exactOptional(),
              private_chat: z
                .stringbool()
                .default(false)
                .meta({
                  description: 'Enable 1:1 private chat between participants during meetings.',
                })
                .exactOptional(),
              record_play_voice: z
                .stringbool()
                .meta({ description: 'Record and play their own voice.' })
                .exactOptional(),
              remote_control: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable remote control during screensharing.' })
                .exactOptional(),
              remote_support: z
                .stringbool()
                .default(false)
                .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
                .exactOptional(),
              request_permission_to_unmute: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings\n',
                })
                .exactOptional(),
              share_dual_camera: z
                .stringbool()
                .default(false)
                .meta({ description: 'Share dual camera (deprecated).' })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .stringbool()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              virtual_background: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              virtual_background_settings: z
                .object({
                  allow_upload_custom: z
                    .stringbool()
                    .meta({ description: 'Allow user to upload custom backgrounds.' })
                    .exactOptional(),
                  allow_videos: z
                    .stringbool()
                    .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                    .exactOptional(),
                  enable: z
                    .stringbool()
                    .meta({ description: 'Enable virtual background.' })
                    .exactOptional(),
                  files: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          id: z
                            .string()
                            .meta({ description: 'Unique identifier of the file.' })
                            .exactOptional(),
                          is_default: z
                            .stringbool()
                            .meta({
                              description:
                                'Indicates whether or not this file is the default virtual background file.',
                            })
                            .exactOptional(),
                          name: z.string().meta({ description: 'File name.' }).exactOptional(),
                          size: z.string().meta({ description: 'File size.' }).exactOptional(),
                          type: z.string().meta({ description: 'File type.' }).exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Settings to manage virtual background.' })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Enable Waiting room - if enabled, attendees can only join after host approves.',
                })
                .exactOptional(),
              who_can_share_screen: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              who_can_share_screen_when_someone_is_sharing: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              workplace_by_facebook: z
                .stringbool()
                .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          profile: z
            .object({
              recording_storage_location: z
                .object({
                  allowed_values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Abbreviated country code.' })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              ask_host_to_confirm_disclaimer: z
                .stringbool()
                .meta({ description: 'Ask host to confirm the disclaimer.' })
                .exactOptional(),
              ask_participants_to_consent_disclaimer: z
                .stringbool()
                .meta({
                  description:
                    'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
                })
                .exactOptional(),
              auto_delete_cmr: z
                .stringbool()
                .default(false)
                .meta({ description: 'Auto delete cloud recordings.' })
                .exactOptional(),
              auto_delete_cmr_days: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(60),
                )
                .meta({
                  description: 'A specified number of days of auto delete cloud recordings.',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('local')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              cloud_recording: z
                .stringbool()
                .default(false)
                .meta({ description: 'Cloud recording.' })
                .exactOptional(),
              host_pause_stop_recording: z
                .stringbool()
                .default(false)
                .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .stringbool()
                .meta({ description: 'Local recording.' })
                .exactOptional(),
              record_audio_file: z
                .stringbool()
                .default(false)
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .stringbool()
                .default(false)
                .meta({ description: 'Record the gallery view.' })
                .exactOptional(),
              record_speaker_view: z
                .stringbool()
                .default(false)
                .meta({ description: 'Record the active speaker view.' })
                .exactOptional(),
              recording_audio_transcript: z
                .stringbool()
                .meta({ description: 'Audio transcript.' })
                .exactOptional(),
              recording_disclaimer: z
                .stringbool()
                .meta({
                  description: 'Show a disclaimer to participants before a recording starts\n',
                })
                .exactOptional(),
              recording_password_requirement: z
                .object({
                  have_letter: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                    })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().max(10),
                    )
                    .meta({ description: 'Minimum required length for the passcode.' })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not passcode must contain only numeric characters.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
                })
                .exactOptional(),
              save_chat_text: z
                .stringbool()
                .default(false)
                .meta({ description: 'Save chat text from the meeting.' })
                .exactOptional(),
              show_timestamp: z
                .stringbool()
                .default(false)
                .meta({ description: 'Show timestamp on video.' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .enum(['both', 'telephony', 'voip', 'thirdParty'])
                .default('voip')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                })
                .exactOptional(),
              default_password_for_scheduled_meetings: z
                .string()
                .meta({ description: 'Passcode for already scheduled meetings\n' })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for personal meetings if attendees can join before host.',
                })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .meta({ description: 'Join the meeting before host arrives.' })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                        z.literal(8),
                      ]),
                    )
                    .exactOptional(),
                  have_letter: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              participants_video: z
                .stringbool()
                .meta({ description: 'Start meetings with participants video on.' })
                .exactOptional(),
              personal_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
              pstn_password_protected: z
                .stringbool()
                .meta({
                  description: 'Generate and require passcode for participants joining by phone.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['jbh_only', 'all', 'none'])
                .meta({
                  description:
                    'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              use_pmi_for_instant_meetings: z
                .stringbool()
                .meta({
                  description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                })
                .exactOptional(),
              use_pmi_for_scheduled_meetings: z
                .stringbool()
                .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z
                .string()
                .max(2048)
                .default('')
                .meta({ description: 'Third party audio conference info.' })
                .exactOptional(),
              show_international_numbers_link: z
                .stringbool()
                .meta({
                  description: 'Show the international numbers link on the invitation email.',
                })
                .exactOptional(),
              telephony_regions: z
                .object({
                  selection_values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Indicates where most of the participants call into or call from duriing a meeting.',
                })
                .exactOptional(),
              third_party_audio: z
                .stringbool()
                .meta({ description: 'Third party audio conference.' })
                .exactOptional(),
            })
            .exactOptional(),
          tsp: z
            .object({
              call_out: z.stringbool().meta({ description: 'Call Out' }).exactOptional(),
              call_out_countries: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.any()),
                )
                .meta({ description: 'Call Out Countries/Regions' })
                .exactOptional(),
              show_international_numbers_link: z
                .stringbool()
                .meta({ description: 'Show international numbers link on the invitation email' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: TSP.' })
            .exactOptional(),
        }),
        z.union([
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .stringbool()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domains' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ])
                  .meta({
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Meeting Authentication Options' })
              .exactOptional(),
            meeting_authentication: z
              .stringbool()
              .meta({ description: 'Only authenticated users can join meetings' })
              .exactOptional(),
          }),
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .stringbool()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domians: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                  .meta({ description: 'Authentication type' })
                  .exactOptional(),
              })
              .meta({ description: 'Authentication Options' })
              .exactOptional(),
            recording_authentication: z
              .stringbool()
              .meta({ description: 'Only authenticated users can view cloud recordings' })
              .exactOptional(),
          }),
        ]),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .stringbool()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
              meeting_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                        z.literal(8),
                      ]),
                    )
                    .exactOptional(),
                  have_letter: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .stringbool()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(0), z.literal(1), z.literal(2)]),
                    )
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ]),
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
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the file.' })
                    .exactOptional(),
                  is_default: z
                    .boolean()
                    .meta({
                      description:
                        'Indicate whether or not this file is the default virtual background file.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the file.' })
                    .exactOptional(),
                  is_default: z
                    .boolean()
                    .meta({
                      description:
                        'Indicate whether or not this file is the default virtual background file.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'form',
      z.object({
        file: z.string().meta({ description: "Provide the file's path here." }).exactOptional(),
      }),
    ),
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
    validator('param', z.object({ userId: z.string() })),
    validator('query', z.object({ file_ids: z.string().exactOptional() })),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z
        .object({
          action: z
            .enum(['activate', 'deactivate'])
            .meta({
              description:
                'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
            }),
        })
        .meta({ description: 'The action.' }),
    ),
    validator(
      'form',
      z
        .object({
          action: z
            .enum(['activate', 'deactivate'])
            .meta({
              description:
                'The action types:<br>`activate` - Activate a deactivated user.<br>`deactivate` - Deactivate a user.',
            }),
        })
        .meta({ description: 'The action.' }),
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
              schema: resolver(
                z.object({
                  token: z.string().meta({ description: 'User token.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  token: z.string().meta({ description: 'User token.' }).exactOptional(),
                }),
              ),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'query',
      z.object({
        type: z.enum(['token', 'zak']).exactOptional(),
        ttl: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
                z.object({
                  tsp_accounts: z
                    .array(
                      z
                        .object({
                          conference_code: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({
                              description:
                                'Conference code: numeric value, length is less than 16.',
                            }),
                          dial_in_numbers: z
                            .array(
                              z.object({
                                code: z
                                  .string()
                                  .max(6)
                                  .meta({ description: 'Country code.' })
                                  .exactOptional(),
                                country_label: z
                                  .string()
                                  .max(10)
                                  .meta({
                                    description:
                                      'Country Label, if passed, will display in place of code.',
                                  })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .min(1)
                                  .max(16)
                                  .meta({ description: 'Dial-in number: length is less than 16.' })
                                  .exactOptional(),
                                type: z
                                  .enum(['toll', 'tollfree', 'media_link'])
                                  .meta({
                                    description:
                                      'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'List of dial in numbers.' })
                            .exactOptional(),
                          id: z
                            .union([z.literal(1), z.literal(2)])
                            .meta({ description: 'The ID of the TSP account.' })
                            .exactOptional(),
                          leader_pin: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({
                              description: 'Leader PIN: numeric value, length is less than 16.',
                            }),
                          tsp_bridge: z
                            .enum(['US_TSP_TB', 'EU_TSP_TB'])
                            .meta({ description: 'Telephony bridge\n' })
                            .exactOptional(),
                        })
                        .meta({ description: 'List of TSP accounts.' }),
                    )
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  tsp_accounts: z
                    .array(
                      z
                        .object({
                          conference_code: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({
                              description:
                                'Conference code: numeric value, length is less than 16.',
                            }),
                          dial_in_numbers: z
                            .array(
                              z.object({
                                code: z
                                  .string()
                                  .max(6)
                                  .meta({ description: 'Country code.' })
                                  .exactOptional(),
                                country_label: z
                                  .string()
                                  .max(10)
                                  .meta({
                                    description:
                                      'Country Label, if passed, will display in place of code.',
                                  })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .min(1)
                                  .max(16)
                                  .meta({ description: 'Dial-in number: length is less than 16.' })
                                  .exactOptional(),
                                type: z
                                  .enum(['toll', 'tollfree', 'media_link'])
                                  .meta({
                                    description:
                                      'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link',
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .meta({ description: 'List of dial in numbers.' })
                            .exactOptional(),
                          id: z
                            .union([z.literal(1), z.literal(2)])
                            .meta({ description: 'The ID of the TSP account.' })
                            .exactOptional(),
                          leader_pin: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({
                              description: 'Leader PIN: numeric value, length is less than 16.',
                            }),
                          tsp_bridge: z
                            .enum(['US_TSP_TB', 'EU_TSP_TB'])
                            .meta({ description: 'Telephony bridge\n' })
                            .exactOptional(),
                        })
                        .meta({ description: 'List of TSP accounts.' }),
                    )
                    .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
                z
                  .object({
                    conference_code: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({
                        description: 'Conference code: numeric value, length is less than 16.',
                      }),
                    dial_in_numbers: z
                      .array(
                        z.object({
                          code: z
                            .string()
                            .max(6)
                            .meta({ description: 'Country code.' })
                            .exactOptional(),
                          country_label: z
                            .string()
                            .max(10)
                            .meta({
                              description:
                                'Country Label, if passed, will display in place of code.',
                            })
                            .exactOptional(),
                          number: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({ description: 'Dial-in number: length is less than 16.' })
                            .exactOptional(),
                          type: z
                            .enum(['toll', 'tollfree', 'media_link'])
                            .meta({
                              description:
                                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of dial in numbers.' })
                      .exactOptional(),
                    leader_pin: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
                    tsp_bridge: z
                      .enum(['US_TSP_TB', 'EU_TSP_TB'])
                      .meta({ description: 'Telephony bridge' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of TSP accounts.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    conference_code: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({
                        description: 'Conference code: numeric value, length is less than 16.',
                      }),
                    dial_in_numbers: z
                      .array(
                        z.object({
                          code: z
                            .string()
                            .max(6)
                            .meta({ description: 'Country code.' })
                            .exactOptional(),
                          country_label: z
                            .string()
                            .max(10)
                            .meta({
                              description:
                                'Country Label, if passed, will display in place of code.',
                            })
                            .exactOptional(),
                          number: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({ description: 'Dial-in number: length is less than 16.' })
                            .exactOptional(),
                          type: z
                            .enum(['toll', 'tollfree', 'media_link'])
                            .meta({
                              description:
                                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of dial in numbers.' })
                      .exactOptional(),
                    leader_pin: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
                    tsp_bridge: z
                      .enum(['US_TSP_TB', 'EU_TSP_TB'])
                      .meta({ description: 'Telephony bridge' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of TSP accounts.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z
        .object({
          conference_code: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
          dial_in_numbers: z
            .array(
              z.object({
                code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
                country_label: z
                  .string()
                  .max(10)
                  .meta({ description: 'Country Label, if passed, will display in place of code.' })
                  .exactOptional(),
                number: z
                  .string()
                  .min(1)
                  .max(16)
                  .meta({ description: 'Dial-in number: length is less than 16.' })
                  .exactOptional(),
                type: z
                  .enum(['toll', 'tollfree', 'media_link'])
                  .meta({
                    description:
                      'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of dial in numbers.' })
            .exactOptional(),
          leader_pin: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
          tsp_bridge: z
            .enum(['US_TSP_TB', 'EU_TSP_TB'])
            .meta({ description: 'Telephony bridge' })
            .exactOptional(),
        })
        .meta({ description: 'List of TSP accounts.' }),
    ),
    validator(
      'form',
      z
        .object({
          conference_code: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
          dial_in_numbers: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
                  country_label: z
                    .string()
                    .max(10)
                    .meta({
                      description: 'Country Label, if passed, will display in place of code.',
                    })
                    .exactOptional(),
                  number: z
                    .string()
                    .min(1)
                    .max(16)
                    .meta({ description: 'Dial-in number: length is less than 16.' })
                    .exactOptional(),
                  type: z
                    .enum(['toll', 'tollfree', 'media_link'])
                    .meta({
                      description:
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'List of dial in numbers.' })
            .exactOptional(),
          leader_pin: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
          tsp_bridge: z
            .enum(['US_TSP_TB', 'EU_TSP_TB'])
            .meta({ description: 'Telephony bridge' })
            .exactOptional(),
        })
        .meta({ description: 'List of TSP accounts.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z.object({
        audio_url: z
          .string()
          .max(512)
          .meta({
            description:
              'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        audio_url: z
          .string()
          .max(512)
          .meta({
            description:
              'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
          })
          .exactOptional(),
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
                z
                  .object({
                    conference_code: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({
                        description: 'Conference code: numeric value, length is less than 16.',
                      }),
                    dial_in_numbers: z
                      .array(
                        z.object({
                          code: z
                            .string()
                            .max(6)
                            .meta({ description: 'Country code.' })
                            .exactOptional(),
                          country_label: z
                            .string()
                            .max(10)
                            .meta({
                              description:
                                'Country Label, if passed, will display in place of code.',
                            })
                            .exactOptional(),
                          number: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({ description: 'Dial-in number: length is less than 16.' })
                            .exactOptional(),
                          type: z
                            .enum(['toll', 'tollfree', 'media_link'])
                            .meta({
                              description:
                                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of dial in numbers.' })
                      .exactOptional(),
                    id: z.int().meta({ description: 'The ID of the TSP account.' }).exactOptional(),
                    leader_pin: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
                    tsp_bridge: z
                      .enum(['US_TSP_TB', 'EU_TSP_TB'])
                      .meta({ description: 'Telephony bridge' })
                      .exactOptional(),
                  })
                  .meta({ description: 'TSP account of the user.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    conference_code: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({
                        description: 'Conference code: numeric value, length is less than 16.',
                      }),
                    dial_in_numbers: z
                      .array(
                        z.object({
                          code: z
                            .string()
                            .max(6)
                            .meta({ description: 'Country code.' })
                            .exactOptional(),
                          country_label: z
                            .string()
                            .max(10)
                            .meta({
                              description:
                                'Country Label, if passed, will display in place of code.',
                            })
                            .exactOptional(),
                          number: z
                            .string()
                            .min(1)
                            .max(16)
                            .meta({ description: 'Dial-in number: length is less than 16.' })
                            .exactOptional(),
                          type: z
                            .enum(['toll', 'tollfree', 'media_link'])
                            .meta({
                              description:
                                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number. <br> `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of dial in numbers.' })
                      .exactOptional(),
                    id: z.int().meta({ description: 'The ID of the TSP account.' }).exactOptional(),
                    leader_pin: z
                      .string()
                      .min(1)
                      .max(16)
                      .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
                    tsp_bridge: z
                      .enum(['US_TSP_TB', 'EU_TSP_TB'])
                      .meta({ description: 'Telephony bridge' })
                      .exactOptional(),
                  })
                  .meta({ description: 'TSP account of the user.' }),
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
      z.object({
        userId: z.string(),
        tspId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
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
      z.object({
        userId: z.string(),
        tspId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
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
      z.object({
        userId: z.string(),
        tspId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2)]),
        ),
      }),
    ),
    validator(
      'json',
      z
        .object({
          conference_code: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
          dial_in_numbers: z
            .array(
              z.object({
                code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
                country_label: z
                  .string()
                  .max(10)
                  .meta({ description: 'Country Label, if passed, will display in place of code.' })
                  .exactOptional(),
                number: z
                  .string()
                  .min(1)
                  .max(16)
                  .meta({ description: 'Dial-in number: length is less than 16.' })
                  .exactOptional(),
                type: z
                  .enum(['toll', 'tollfree', 'media_link'])
                  .meta({
                    description:
                      'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of dial in numbers.' })
            .exactOptional(),
          leader_pin: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
          tsp_bridge: z
            .enum(['US_TSP_TB', 'EU_TSP_TB'])
            .meta({ description: 'Telephony bridge' })
            .exactOptional(),
        })
        .meta({ description: 'TSP account.' }),
    ),
    validator(
      'form',
      z
        .object({
          conference_code: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
          dial_in_numbers: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
                  country_label: z
                    .string()
                    .max(10)
                    .meta({
                      description: 'Country Label, if passed, will display in place of code.',
                    })
                    .exactOptional(),
                  number: z
                    .string()
                    .min(1)
                    .max(16)
                    .meta({ description: 'Dial-in number: length is less than 16.' })
                    .exactOptional(),
                  type: z
                    .enum(['toll', 'tollfree', 'media_link'])
                    .meta({
                      description:
                        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>`media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'List of dial in numbers.' })
            .exactOptional(),
          leader_pin: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
          tsp_bridge: z
            .enum(['US_TSP_TB', 'EU_TSP_TB'])
            .meta({ description: 'Telephony bridge' })
            .exactOptional(),
        })
        .meta({ description: 'TSP account.' }),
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
                z.object({
                  templates: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the template.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  templates: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the template. If you would like to use this template while scheduling a webinar, you can provide the value of this field in `template_id` field of [Create a Webinar](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) API.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the template.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total number of records returned.' })
                    .exactOptional(),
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
    validator('param', z.object({ userId: z.string() })),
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
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      webinars: z
                        .array(
                          z.object({
                            agenda: z
                              .string()
                              .meta({
                                description:
                                  'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                              })
                              .exactOptional(),
                            created_at: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Time of webinar creation.' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({ description: 'Meeting duration.' })
                              .exactOptional(),
                            host_id: z
                              .string()
                              .meta({ description: 'ID of the host of the webinar.' })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                              })
                              .exactOptional(),
                            join_url: z
                              .string()
                              .meta({
                                description:
                                  'Join URL of the webinar (using which others can join the webinar).',
                              })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Scheduled start time of the Webinar.' })
                              .exactOptional(),
                            timezone: z
                              .string()
                              .meta({
                                description:
                                  '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                              })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                              })
                              .exactOptional(),
                            uuid: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of webinar objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of webinars.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      webinars: z
                        .array(
                          z.object({
                            agenda: z
                              .string()
                              .meta({
                                description:
                                  'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                              })
                              .exactOptional(),
                            created_at: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Time of webinar creation.' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({ description: 'Meeting duration.' })
                              .exactOptional(),
                            host_id: z
                              .string()
                              .meta({ description: 'ID of the host of the webinar.' })
                              .exactOptional(),
                            id: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .meta({
                                description:
                                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                              })
                              .exactOptional(),
                            join_url: z
                              .string()
                              .meta({
                                description:
                                  'Join URL of the webinar (using which others can join the webinar).',
                              })
                              .exactOptional(),
                            start_time: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'Scheduled start time of the Webinar.' })
                              .exactOptional(),
                            timezone: z
                              .string()
                              .meta({
                                description:
                                  '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                              })
                              .exactOptional(),
                            topic: z
                              .string()
                              .meta({ description: 'Meeting topic.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                              })
                              .exactOptional(),
                            uuid: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of webinar objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of webinars.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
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
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
                z.intersection(
                  z.object({
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    host_id: z
                      .string()
                      .meta({ description: 'ID of the user set as host of the webinar.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    registrants_confirmation_email: z
                      .boolean()
                      .meta({
                        description:
                          'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
                      })
                      .exactOptional(),
                    template_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
                      })
                      .exactOptional(),
                    uuid: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Create time.' })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .max(10)
                        .meta({
                          description:
                            'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .string()
                            .meta({
                              description:
                                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({ description: 'Allow attendees to join from multiple devices.' })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                'Alternative host emails or IDs. Multiple values separated by comma.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          attendees_and_panelists_reminder_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Send reminder email to attendees and panelists.',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the webinar.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Webinar authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .meta({ description: 'Close registration after event date.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          email_language: z
                            .string()
                            .meta({
                              description:
                                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          follow_up_absentees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to absentees.' })
                            .exactOptional(),
                          follow_up_attendees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to attendees.' })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          hd_video: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Default to HD video.' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when host joins webinar.' })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join Webinar.',
                            })
                            .exactOptional(),
                          notify_registrants: z
                            .boolean()
                            .meta({
                              description:
                                'Send notification email to registrants when the host updates a webinar.',
                            })
                            .exactOptional(),
                          on_demand: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Make the webinar on-demand' })
                            .exactOptional(),
                          panelists_invitation_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                            })
                            .exactOptional(),
                          panelists_video: z
                            .boolean()
                            .meta({ description: 'Start video when panelists join webinar.' })
                            .exactOptional(),
                          post_webinar_survey: z
                            .boolean()
                            .meta({
                              description:
                                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                            })
                            .exactOptional(),
                          practice_session: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable practice session.' })
                            .exactOptional(),
                          question_and_answer: z
                            .object({
                              allow_anonymous_questions: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                })
                                .exactOptional(),
                              answer_questions: z
                                .enum(['only', 'all'])
                                .meta({
                                  description:
                                    'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                })
                                .exactOptional(),
                              attendees_can_comment: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                })
                                .exactOptional(),
                              attendees_can_upvote: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({ description: 'Send confirmation email to registrants' })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registrants_restrict_number: z
                            .int()
                            .min(0)
                            .max(20000)
                            .default(0)
                            .meta({
                              description:
                                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description: 'Show social share buttons on the registration page.',
                            })
                            .exactOptional(),
                          survey_url: z
                            .string()
                            .meta({ description: 'Survey url for post webinar survey' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Webinar settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Webinar start time in GMT/UTC.' })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Time zone to format start_time.' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Webinar topic.' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Tracking fields type' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Tracking fields value' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(5), z.literal(6), z.literal(9)])
                        .default(5)
                        .meta({
                          description:
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webinar object.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  z.object({
                    host_email: z
                      .email()
                      .meta({ description: 'Email address of the meeting host.' })
                      .exactOptional(),
                    host_id: z
                      .string()
                      .meta({ description: 'ID of the user set as host of the webinar.' })
                      .exactOptional(),
                    id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      })
                      .exactOptional(),
                    registrants_confirmation_email: z
                      .boolean()
                      .meta({
                        description:
                          'Specify whether or not registrants of this Webinar should receieve confirmation emails.',
                      })
                      .exactOptional(),
                    template_id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the Webinar template. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [List Webinar Templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/listwebinartemplates) API.\nYou must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.',
                      })
                      .exactOptional(),
                    uuid: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of a Webinar. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
                      created_at: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Create time.' })
                        .exactOptional(),
                      duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
                      join_url: z
                        .string()
                        .meta({
                          description:
                            'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
                        })
                        .exactOptional(),
                      occurrences: z
                        .array(
                          z
                            .object({
                              duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
                              occurrence_id: z
                                .string()
                                .meta({
                                  description:
                                    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                                })
                                .exactOptional(),
                              start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Start time.' })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({ description: 'Occurrence status.' })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Occurence object. This object is only returned for Recurring Webinars.',
                            }),
                        )
                        .meta({ description: 'Array of occurrence objects.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .max(10)
                        .meta({
                          description:
                            'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
                        })
                        .exactOptional(),
                      recurrence: z
                        .object({
                          end_date_time: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                            })
                            .exactOptional(),
                          end_times: z
                            .int()
                            .max(365)
                            .default(1)
                            .meta({
                              description:
                                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                            })
                            .exactOptional(),
                          monthly_day: z
                            .int()
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                            })
                            .exactOptional(),
                          monthly_week: z
                            .union([
                              z.literal(-1),
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                            })
                            .exactOptional(),
                          monthly_week_day: z
                            .union([
                              z.literal(1),
                              z.literal(2),
                              z.literal(3),
                              z.literal(4),
                              z.literal(5),
                              z.literal(6),
                              z.literal(7),
                            ])
                            .meta({
                              description:
                                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                            })
                            .exactOptional(),
                          repeat_interval: z
                            .int()
                            .meta({
                              description:
                                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                            })
                            .exactOptional(),
                          type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .meta({
                              description:
                                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                            }),
                          weekly_days: z
                            .string()
                            .meta({
                              description:
                                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
                        })
                        .exactOptional(),
                      settings: z
                        .object({
                          allow_multiple_devices: z
                            .boolean()
                            .meta({ description: 'Allow attendees to join from multiple devices.' })
                            .exactOptional(),
                          alternative_hosts: z
                            .string()
                            .meta({
                              description:
                                'Alternative host emails or IDs. Multiple values separated by comma.',
                            })
                            .exactOptional(),
                          approval_type: z
                            .union([z.literal(0), z.literal(1), z.literal(2)])
                            .default(2)
                            .meta({
                              description:
                                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                            })
                            .exactOptional(),
                          attendees_and_panelists_reminder_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Send reminder email to attendees and panelists.',
                            })
                            .exactOptional(),
                          audio: z
                            .enum(['both', 'telephony', 'voip'])
                            .default('both')
                            .meta({
                              description:
                                'Determine how participants can join the audio portion of the webinar.',
                            })
                            .exactOptional(),
                          authentication_domains: z
                            .string()
                            .meta({
                              description:
                                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                            })
                            .exactOptional(),
                          authentication_name: z
                            .string()
                            .meta({
                              description:
                                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                            })
                            .exactOptional(),
                          authentication_option: z
                            .string()
                            .meta({ description: 'Webinar authentication option id.' })
                            .exactOptional(),
                          auto_recording: z
                            .enum(['local', 'cloud', 'none'])
                            .default('none')
                            .meta({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            })
                            .exactOptional(),
                          close_registration: z
                            .boolean()
                            .meta({ description: 'Close registration after event date.' })
                            .exactOptional(),
                          contact_email: z
                            .string()
                            .meta({ description: 'Contact email for registration' })
                            .exactOptional(),
                          contact_name: z
                            .string()
                            .meta({ description: 'Contact name for registration' })
                            .exactOptional(),
                          email_language: z
                            .string()
                            .meta({
                              description:
                                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                            })
                            .exactOptional(),
                          enforce_login: z
                            .boolean()
                            .meta({
                              description:
                                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          enforce_login_domains: z
                            .string()
                            .meta({
                              description:
                                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                            })
                            .exactOptional(),
                          follow_up_absentees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to absentees.' })
                            .exactOptional(),
                          follow_up_attendees_email_notification: z
                            .object({
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                                })
                                .exactOptional(),
                              type: z
                                .union([
                                  z.literal(0),
                                  z.literal(1),
                                  z.literal(2),
                                  z.literal(3),
                                  z.literal(4),
                                  z.literal(5),
                                  z.literal(6),
                                  z.literal(7),
                                ])
                                .meta({
                                  description:
                                    '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Send follow-up email to attendees.' })
                            .exactOptional(),
                          global_dial_in_countries: z
                            .array(z.string())
                            .meta({ description: 'List of global dial-in countries' })
                            .exactOptional(),
                          hd_video: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Default to HD video.' })
                            .exactOptional(),
                          host_video: z
                            .boolean()
                            .meta({ description: 'Start video when host joins webinar.' })
                            .exactOptional(),
                          meeting_authentication: z
                            .boolean()
                            .meta({
                              description: '`true`- Only authenticated users can join Webinar.',
                            })
                            .exactOptional(),
                          notify_registrants: z
                            .boolean()
                            .meta({
                              description:
                                'Send notification email to registrants when the host updates a webinar.',
                            })
                            .exactOptional(),
                          on_demand: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Make the webinar on-demand' })
                            .exactOptional(),
                          panelists_invitation_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                            })
                            .exactOptional(),
                          panelists_video: z
                            .boolean()
                            .meta({ description: 'Start video when panelists join webinar.' })
                            .exactOptional(),
                          post_webinar_survey: z
                            .boolean()
                            .meta({
                              description:
                                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                            })
                            .exactOptional(),
                          practice_session: z
                            .boolean()
                            .default(false)
                            .meta({ description: 'Enable practice session.' })
                            .exactOptional(),
                          question_and_answer: z
                            .object({
                              allow_anonymous_questions: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                                })
                                .exactOptional(),
                              answer_questions: z
                                .enum(['only', 'all'])
                                .meta({
                                  description:
                                    'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                                })
                                .exactOptional(),
                              attendees_can_comment: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                                })
                                .exactOptional(),
                              attendees_can_upvote: z
                                .boolean()
                                .meta({
                                  description:
                                    '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                                })
                                .exactOptional(),
                              enable: z
                                .boolean()
                                .meta({
                                  description:
                                    "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                            })
                            .exactOptional(),
                          registrants_confirmation_email: z
                            .boolean()
                            .meta({ description: 'Send confirmation email to registrants' })
                            .exactOptional(),
                          registrants_email_notification: z
                            .boolean()
                            .meta({
                              description:
                                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                            })
                            .exactOptional(),
                          registrants_restrict_number: z
                            .int()
                            .min(0)
                            .max(20000)
                            .default(0)
                            .meta({
                              description:
                                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                            })
                            .exactOptional(),
                          registration_type: z
                            .union([z.literal(1), z.literal(2), z.literal(3)])
                            .default(1)
                            .meta({
                              description:
                                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                            })
                            .exactOptional(),
                          show_share_button: z
                            .boolean()
                            .meta({
                              description: 'Show social share buttons on the registration page.',
                            })
                            .exactOptional(),
                          survey_url: z
                            .string()
                            .meta({ description: 'Survey url for post webinar survey' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Webinar settings.' })
                        .exactOptional(),
                      start_time: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Webinar start time in GMT/UTC.' })
                        .exactOptional(),
                      start_url: z
                        .string()
                        .meta({
                          description:
                            '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
                        })
                        .exactOptional(),
                      timezone: z
                        .string()
                        .meta({ description: 'Time zone to format start_time.' })
                        .exactOptional(),
                      topic: z
                        .string()
                        .max(200)
                        .meta({ description: 'Webinar topic.' })
                        .exactOptional(),
                      tracking_fields: z
                        .array(
                          z.object({
                            field: z
                              .string()
                              .meta({ description: 'Tracking fields type' })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Tracking fields value' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Tracking fields' })
                        .exactOptional(),
                      type: z
                        .union([z.literal(5), z.literal(6), z.literal(9)])
                        .default(5)
                        .meta({
                          description:
                            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webinar object.' }),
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
    validator('param', z.object({ userId: z.string() })),
    validator(
      'json',
      z
        .object({
          agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Webinar duration (minutes). Used for scheduled webinars only.' })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .int()
                .max(365)
                .default(1)
                .meta({
                  description:
                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .int()
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ])
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .int()
                .meta({
                  description:
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                })
                .exactOptional(),
              type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .meta({
                  description:
                    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .string()
                .meta({
                  description:
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .object({
              allow_multiple_devices: z
                .boolean()
                .meta({ description: 'Allow attendees to join from multiple devices.' })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                })
                .exactOptional(),
              approval_type: z
                .union([z.literal(0), z.literal(1), z.literal(2)])
                .default(2)
                .meta({
                  description:
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              attendees_and_panelists_reminder_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send reminder email to attendees and panelists.' })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({
                  description:
                    'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              close_registration: z
                .boolean()
                .meta({ description: 'Close registration after event date.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              email_language: z
                .string()
                .meta({
                  description:
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                })
                .exactOptional(),
              enforce_login: z
                .boolean()
                .meta({
                  description:
                    'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
                })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
                })
                .exactOptional(),
              follow_up_absentees_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to absentees.' })
                .exactOptional(),
              follow_up_attendees_email_notification: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    })
                    .exactOptional(),
                  type: z
                    .union([
                      z.literal(0),
                      z.literal(1),
                      z.literal(2),
                      z.literal(3),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                    ])
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to attendees.' })
                .exactOptional(),
              global_dial_in_countries: z
                .array(z.string())
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              hd_video: z
                .boolean()
                .default(false)
                .meta({ description: 'Default to HD video.' })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start video when host joins webinar.' })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({
                  description:
                    'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                })
                .exactOptional(),
              on_demand: z
                .boolean()
                .default(false)
                .meta({ description: 'Make the webinar on-demand' })
                .exactOptional(),
              panelists_invitation_email_notification: z
                .boolean()
                .meta({
                  description:
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                })
                .exactOptional(),
              panelists_video: z
                .boolean()
                .meta({ description: 'Start video when panelists join webinar.' })
                .exactOptional(),
              post_webinar_survey: z
                .boolean()
                .meta({
                  description:
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                })
                .exactOptional(),
              practice_session: z
                .boolean()
                .default(false)
                .meta({ description: 'Enable practice session.' })
                .exactOptional(),
              question_and_answer: z
                .object({
                  allow_anonymous_questions: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    })
                    .exactOptional(),
                  answer_questions: z
                    .enum(['only', 'all'])
                    .meta({
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    })
                    .exactOptional(),
                  attendees_can_comment: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    })
                    .exactOptional(),
                  attendees_can_upvote: z
                    .boolean()
                    .meta({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    })
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                })
                .exactOptional(),
              registrants_email_notification: z
                .boolean()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registrants_restrict_number: z
                .int()
                .min(0)
                .max(20000)
                .default(0)
                .meta({
                  description:
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                })
                .exactOptional(),
              registration_type: z
                .union([z.literal(1), z.literal(2), z.literal(3)])
                .default(1)
                .meta({
                  description:
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .boolean()
                .meta({ description: 'Show social share buttons on the registration page.' })
                .exactOptional(),
              survey_url: z
                .string()
                .meta({ description: 'Survey url for post webinar survey' })
                .exactOptional(),
            })
            .meta({ description: 'Create Webinar settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
          tracking_fields: z
            .array(
              z.object({
                field: z.string().meta({ description: 'Tracking fields type' }),
                value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
              }),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .union([z.literal(5), z.literal(6), z.literal(9)])
            .default(5)
            .meta({
              description:
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base webinar object for sessions.' })
        .meta({ description: 'Webinar object.' }),
    ),
    validator(
      'form',
      z
        .object({
          agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
          duration: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Webinar duration (minutes). Used for scheduled webinars only.' })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
            })
            .exactOptional(),
          recurrence: z
            .object({
              end_date_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                })
                .exactOptional(),
              end_times: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().max(365),
                )
                .default(1)
                .meta({
                  description:
                    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                })
                .exactOptional(),
              monthly_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                })
                .exactOptional(),
              monthly_week: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                })
                .exactOptional(),
              monthly_week_day: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                .meta({
                  description:
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                })
                .exactOptional(),
              repeat_interval: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                })
                .exactOptional(),
              type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .meta({
                  description:
                    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                }),
              weekly_days: z
                .string()
                .meta({
                  description:
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            })
            .exactOptional(),
          settings: z
            .object({
              allow_multiple_devices: z
                .stringbool()
                .meta({ description: 'Allow attendees to join from multiple devices.' })
                .exactOptional(),
              alternative_hosts: z
                .string()
                .meta({
                  description:
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                })
                .exactOptional(),
              approval_type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(0), z.literal(1), z.literal(2)]),
                )
                .default(2)
                .meta({
                  description:
                    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                })
                .exactOptional(),
              attendees_and_panelists_reminder_email_notification: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    })
                    .exactOptional(),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(2),
                        z.literal(3),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                      ]),
                    )
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send reminder email to attendees and panelists.' })
                .exactOptional(),
              audio: z
                .enum(['both', 'telephony', 'voip'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              authentication_domains: z
                .string()
                .meta({
                  description:
                    'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                })
                .exactOptional(),
              authentication_option: z
                .string()
                .meta({
                  description:
                    'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .default('none')
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              close_registration: z
                .stringbool()
                .meta({ description: 'Close registration after event date.' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Contact email for registration' })
                .exactOptional(),
              contact_name: z
                .string()
                .meta({ description: 'Contact name for registration' })
                .exactOptional(),
              email_language: z
                .string()
                .meta({
                  description:
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                })
                .exactOptional(),
              enforce_login: z
                .stringbool()
                .meta({
                  description:
                    'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
                })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
                })
                .exactOptional(),
              follow_up_absentees_email_notification: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    })
                    .exactOptional(),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(2),
                        z.literal(3),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                      ]),
                    )
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to absentees.' })
                .exactOptional(),
              follow_up_attendees_email_notification: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    })
                    .exactOptional(),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(1),
                        z.literal(2),
                        z.literal(3),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                      ]),
                    )
                    .meta({
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Send follow-up email to attendees.' })
                .exactOptional(),
              global_dial_in_countries: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'List of global dial-in countries' })
                .exactOptional(),
              hd_video: z
                .stringbool()
                .default(false)
                .meta({ description: 'Default to HD video.' })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start video when host joins webinar.' })
                .exactOptional(),
              meeting_authentication: z
                .stringbool()
                .meta({
                  description:
                    'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                })
                .exactOptional(),
              on_demand: z
                .stringbool()
                .default(false)
                .meta({ description: 'Make the webinar on-demand' })
                .exactOptional(),
              panelists_invitation_email_notification: z
                .stringbool()
                .meta({
                  description:
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                })
                .exactOptional(),
              panelists_video: z
                .stringbool()
                .meta({ description: 'Start video when panelists join webinar.' })
                .exactOptional(),
              post_webinar_survey: z
                .stringbool()
                .meta({
                  description:
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                })
                .exactOptional(),
              practice_session: z
                .stringbool()
                .default(false)
                .meta({ description: 'Enable practice session.' })
                .exactOptional(),
              question_and_answer: z
                .object({
                  allow_anonymous_questions: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    })
                    .exactOptional(),
                  answer_questions: z
                    .enum(['only', 'all'])
                    .meta({
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    })
                    .exactOptional(),
                  attendees_can_comment: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    })
                    .exactOptional(),
                  attendees_can_upvote: z
                    .stringbool()
                    .meta({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    })
                    .exactOptional(),
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                })
                .exactOptional(),
              registrants_email_notification: z
                .stringbool()
                .meta({
                  description:
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                })
                .exactOptional(),
              registrants_restrict_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(20000),
                )
                .default(0)
                .meta({
                  description:
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                })
                .exactOptional(),
              registration_type: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3)]),
                )
                .default(1)
                .meta({
                  description:
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                })
                .exactOptional(),
              show_share_button: z
                .stringbool()
                .meta({ description: 'Show social share buttons on the registration page.' })
                .exactOptional(),
              survey_url: z
                .string()
                .meta({ description: 'Survey url for post webinar survey' })
                .exactOptional(),
            })
            .meta({ description: 'Create Webinar settings.' })
            .exactOptional(),
          start_time: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
            })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
            })
            .exactOptional(),
          topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
          tracking_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  field: z.string().meta({ description: 'Tracking fields type' }),
                  value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Tracking fields' })
            .exactOptional(),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(5), z.literal(6), z.literal(9)]),
            )
            .default(5)
            .meta({
              description:
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Base webinar object for sessions.' })
        .meta({ description: 'Webinar object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
