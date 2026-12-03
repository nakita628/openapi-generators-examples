import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description:
        'List all the sub accounts that have been created by a master account.<br><br>Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts. Email the partner programs team at **partner-success@zoom.us** for more details.\n\n<br>**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:read:admin`\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'accounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accounts: [
                      {
                        account_name: 'string',
                        account_type: 'string',
                        created_at: 'string [date-time]',
                        id: 'string [uuid]',
                        owner_email: 'string',
                        seats: 'integer',
                        subscription_end_time: 'string [date-time]',
                        subscription_start_time: 'string [date-time]',
                      },
                    ],
                    page_count: 'integer',
                    page_number: 'integer',
                    page_size: 'integer',
                    total_records: 'integer',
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
                    z
                      .object({
                        accounts: z
                          .array(
                            z.object({
                              account_name: z
                                .string()
                                .meta({ description: 'Account name.' })
                                .exactOptional(),
                              account_number: z
                                .string()
                                .meta({ description: 'Account Number of the account.' })
                                .exactOptional(),
                              account_type: z
                                .string()
                                .meta({ description: 'Account type.' })
                                .exactOptional(),
                              created_at: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account creation date and time.' })
                                .exactOptional(),
                              id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                              owner_email: z
                                .string()
                                .meta({
                                  description: 'Account owner email.',
                                  examples: ['john.doe@zoom.us'],
                                })
                                .exactOptional(),
                              seats: z
                                .int()
                                .meta({ description: 'Account seats.' })
                                .exactOptional(),
                              subscription_end_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account subscription end date and time.' })
                                .exactOptional(),
                              subscription_start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account subscription start date and time.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of Account objects.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account object in the account list.' }),
                  )
                  .meta({ description: 'List of Accounts.' }),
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
                    z
                      .object({
                        accounts: z
                          .array(
                            z.object({
                              account_name: z
                                .string()
                                .meta({ description: 'Account name.' })
                                .exactOptional(),
                              account_number: z
                                .string()
                                .meta({ description: 'Account Number of the account.' })
                                .exactOptional(),
                              account_type: z
                                .string()
                                .meta({ description: 'Account type.' })
                                .exactOptional(),
                              created_at: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account creation date and time.' })
                                .exactOptional(),
                              id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                              owner_email: z
                                .string()
                                .meta({
                                  description: 'Account owner email.',
                                  examples: ['john.doe@zoom.us'],
                                })
                                .exactOptional(),
                              seats: z
                                .int()
                                .meta({ description: 'Account seats.' })
                                .exactOptional(),
                              subscription_end_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account subscription end date and time.' })
                                .exactOptional(),
                              subscription_start_time: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'Account subscription start date and time.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of Account objects.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account object in the account list.' }),
                  )
                  .meta({ description: 'List of Accounts.' }),
              ),
            },
          },
          description: 'Account list returned.',
        },
      },
      summary: 'List sub accounts',
      tags: ['Accounts'],
    }),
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
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description:
        'Create a sub account under a master account. Your account must be a master account in order to create sub accounts. \n<br><br>Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts. Email the partner programs team at partner-success@zoom.us. for more details. Please note that the created account user will receive a confirmation email.<br><br>\n<br>\n**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ',
      operationId: 'accountCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 'string',
                    id: 'string',
                    owner_email: 'string',
                    owner_id: 'string',
                  },
                },
              },
              schema: resolver(
                z.object({
                  created_at: z
                    .string()
                    .meta({ description: 'Account created date time.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                  owner_email: z
                    .string()
                    .meta({ description: 'Account owner email.' })
                    .exactOptional(),
                  owner_id: z.string().meta({ description: 'Account owner ID.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  created_at: z
                    .string()
                    .meta({ description: 'Account created date time.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                  owner_email: z
                    .string()
                    .meta({ description: 'Account owner email.' })
                    .exactOptional(),
                  owner_id: z.string().meta({ description: 'Account owner ID.' }).exactOptional(),
                }),
              ),
            },
          },
          description: 'Account created.',
          headers: {
            'Content-Location': {
              description: 'Location of the created account.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          description:
            "**HTTP Status Code:** `400`<br>\n**Error Code:**`300`<br> Your request could not be completed because the name contains an invalid word: {name}\n**Error Code:** `1107`<br>\nEmail domain is blocked.<br>\n**Error Code:** `1111`<br>\nPassword should not contain repeated characters such as 'aaaaaa'. <br>\nPassword should not contain consecutive characters such as 'abc','123'.\n\n",
        },
        '409': {
          description:
            '**HTTP Status Code:** `409`<br>\n**Error Code:** `1005`<br>\nEmail $email has already been used.',
        },
      },
      summary: 'Create a sub account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      z
        .object({
          account_name: z
            .string()
            .max(64)
            .meta({
              description:
                'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
            })
            .exactOptional(),
          email: z.string().max(128).meta({ description: "User's email address." }),
          first_name: z.string().max(64).meta({ description: "User's first name." }),
          last_name: z.string().max(64).meta({ description: "User's last name." }),
          options: z
            .object({
              billing_auto_renew: z
                .boolean()
                .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
                .exactOptional(),
              meeting_connector_list: z
                .array(z.string())
                .meta({
                  description:
                    'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                })
                .exactOptional(),
              pay_mode: z
                .enum(['master', 'sub'])
                .default('master')
                .meta({
                  description:
                    'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                })
                .exactOptional(),
              room_connector_list: z
                .array(z.string())
                .meta({
                  description:
                    'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                })
                .exactOptional(),
              share_mc: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                })
                .exactOptional(),
              share_rc: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account options object.' })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            }),
        })
        .meta({
          description:
            "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
        }),
    ),
    validator(
      'form',
      z
        .object({
          account_name: z
            .string()
            .max(64)
            .meta({
              description:
                'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
            })
            .exactOptional(),
          email: z.string().max(128).meta({ description: "User's email address." }),
          first_name: z.string().max(64).meta({ description: "User's first name." }),
          last_name: z.string().max(64).meta({ description: "User's last name." }),
          options: z
            .object({
              billing_auto_renew: z
                .stringbool()
                .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
                .exactOptional(),
              meeting_connector_list: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                })
                .exactOptional(),
              pay_mode: z
                .enum(['master', 'sub'])
                .default('master')
                .meta({
                  description:
                    'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                })
                .exactOptional(),
              room_connector_list: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                })
                .exactOptional(),
              share_mc: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                })
                .exactOptional(),
              share_rc: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account options object.' })
            .exactOptional(),
          password: z
            .string()
            .meta({
              description:
                "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
            }),
        })
        .meta({
          description:
            "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description:
        "Get details of a sub account that is listed under a master account. Your account must be a master account in order to retrieve sub accounts' details. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and create sub accounts. Email the partner programs team at **partner-success@zoom.us** for more details.\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n \n",
      operationId: 'account',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 'string [date-time]',
                    id: 'string',
                    options: {
                      meeting_connectors: 'string',
                      pay_mode: 'string',
                      room_connectors: 'string',
                      share_mc: 'boolean',
                      share_rc: 'boolean',
                    },
                    owner_email: 'string',
                    owner_id: 'string',
                  },
                },
              },
              schema: resolver(
                z.object({
                  created_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Account creation date and time.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                  options: z
                    .object({
                      billing_auto_renew: z
                        .boolean()
                        .meta({
                          description: 'Toggle whether automatic billing renewal is on or off.',
                        })
                        .exactOptional(),
                      meeting_connector_list: z
                        .array(z.string())
                        .meta({
                          description:
                            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                        })
                        .exactOptional(),
                      pay_mode: z
                        .enum(['master', 'sub'])
                        .default('master')
                        .meta({
                          description:
                            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                        })
                        .exactOptional(),
                      room_connector_list: z
                        .array(z.string())
                        .meta({
                          description:
                            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                        })
                        .exactOptional(),
                      share_mc: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                        })
                        .exactOptional(),
                      share_rc: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Account options object.' })
                    .exactOptional(),
                  owner_email: z
                    .string()
                    .meta({ description: 'Account owner email.' })
                    .exactOptional(),
                  owner_id: z.string().meta({ description: 'Account owner ID.' }).exactOptional(),
                  vanity_url: z
                    .string()
                    .meta({ description: 'Account Vanity URL' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  created_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Account creation date and time.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                  options: z
                    .object({
                      billing_auto_renew: z
                        .boolean()
                        .meta({
                          description: 'Toggle whether automatic billing renewal is on or off.',
                        })
                        .exactOptional(),
                      meeting_connector_list: z
                        .array(z.string())
                        .meta({
                          description:
                            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                        })
                        .exactOptional(),
                      pay_mode: z
                        .enum(['master', 'sub'])
                        .default('master')
                        .meta({
                          description:
                            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                        })
                        .exactOptional(),
                      room_connector_list: z
                        .array(z.string())
                        .meta({
                          description:
                            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                        })
                        .exactOptional(),
                      share_mc: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                        })
                        .exactOptional(),
                      share_rc: z
                        .boolean()
                        .default(false)
                        .meta({
                          description:
                            'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Account options object.' })
                    .exactOptional(),
                  owner_email: z
                    .string()
                    .meta({ description: 'Account owner email.' })
                    .exactOptional(),
                  owner_id: z.string().meta({ description: 'Account owner ID.' }).exactOptional(),
                  vanity_url: z
                    .string()
                    .meta({ description: 'Account Vanity URL' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code**: `200`<br>\nAccount object returned.',
        },
        '404': {
          description:
            '**HTTP Status Code**: `404`<br>\n**Error Code:** `2001`<br> Account does not exist: $subAccountId.',
        },
      },
      summary: 'Get sub account details',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    describeRoute({
      description:
        'Disassociate a sub account from its master account. This will leave the sub account intact but it will no longer be associated with the master account.<br>  \n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis).<br><br>\n\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ',
      operationId: 'accountDisassociate',
      responses: {
        '204': { description: '**HTTP Status Code**: `204`<br>Account deleted.' },
        '404': {
          description:
            '**HTTP Status Code**: `404` <br> \n**Error Code:** `2000`<br> You cannot disassociate a paid account. <br>\n**Error Code:** `2001`<br> Account does not exist: $subAccountId.',
        },
      },
      summary: 'Disassociate a sub account',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/billing',
    describeRoute({
      description:
        "Get [billing information](https://support.zoom.us/hc/en-us/articles/201363263-About-Billing) of a sub account.<br><br>Only master accounts can use this API. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**:`billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n",
      operationId: 'accountBilling',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: 'string',
                    apt: 'string',
                    city: 'string',
                    country: 'string',
                    email: 'string',
                    first_name: 'string',
                    last_name: 'string',
                    phone_number: 'string',
                    state: 'string',
                    zip: 'string',
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    address: z.string().meta({ description: "Billing Contact's address." }),
                    apt: z
                      .string()
                      .meta({ description: "Billing Contact's apartment/suite." })
                      .exactOptional(),
                    city: z.string().meta({ description: "Billing Contact's city." }),
                    country: z
                      .string()
                      .meta({
                        description:
                          "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                      }),
                    email: z.string().meta({ description: "Billing Contact's email address." }),
                    first_name: z.string().meta({ description: "Billing Contact's first name." }),
                    last_name: z.string().meta({ description: "Billing Contact's last name." }),
                    phone_number: z
                      .string()
                      .meta({ description: "Billing Contact's phone number." }),
                    state: z.string().meta({ description: "Billing Contact's state." }),
                    zip: z.string().meta({ description: "Billing Contact's zip/postal code." }),
                  })
                  .meta({ description: 'Billing Contact object.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    address: z.string().meta({ description: "Billing Contact's address." }),
                    apt: z
                      .string()
                      .meta({ description: "Billing Contact's apartment/suite." })
                      .exactOptional(),
                    city: z.string().meta({ description: "Billing Contact's city." }),
                    country: z
                      .string()
                      .meta({
                        description:
                          "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                      }),
                    email: z.string().meta({ description: "Billing Contact's email address." }),
                    first_name: z.string().meta({ description: "Billing Contact's first name." }),
                    last_name: z.string().meta({ description: "Billing Contact's last name." }),
                    phone_number: z
                      .string()
                      .meta({ description: "Billing Contact's phone number." }),
                    state: z.string().meta({ description: "Billing Contact's state." }),
                    zip: z.string().meta({ description: "Billing Contact's zip/postal code." }),
                  })
                  .meta({ description: 'Billing Contact object.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nAccount billing contact information returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br> \nThis sub account is on self pay mode.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.\n\n\n',
        },
      },
      summary: 'Get billing information',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/billing',
    describeRoute({
      description:
        "Update [billing information](https://support.zoom.us/hc/en-us/articles/201363263-About-Billing) of a sub account.<br><br>\nThis API can only be used by master accounts that pay all billiing charges of their associated sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope**:`billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n",
      operationId: 'accountBillingUpdate',
      responses: {
        '200': {
          description:
            '**Error Code:** `200`<br>\nPlease subscribe a plan for this sub account first.',
        },
        '204': {
          description:
            '**HTTP Status Code:** `204`<br>\nAccount billing contact information updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br>\nThis sub account is on self pay mode.<br>\nInvalid country parameter: {country}.<br>\nInvalid state parameter: {state}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.\n\n\n\n',
        },
      },
      summary: 'Update billing information',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z
        .object({
          address: z.string().meta({ description: "Billing Contact's address." }).exactOptional(),
          apt: z
            .string()
            .meta({ description: "Billing Contact's apartment/suite." })
            .exactOptional(),
          city: z.string().meta({ description: "Billing Contact's city." }).exactOptional(),
          country: z.string().meta({ description: "Billing Contact's country." }).exactOptional(),
          email: z
            .string()
            .meta({ description: "Billing Contact's email address." })
            .exactOptional(),
          first_name: z
            .string()
            .meta({ description: "Billing Contact's first name." })
            .exactOptional(),
          last_name: z
            .string()
            .meta({ description: "Billing Contact's last name." })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: "Billing Contact's phone number." })
            .exactOptional(),
          state: z.string().meta({ description: "Billing Contact's state." }).exactOptional(),
          zip: z
            .string()
            .meta({ description: "Billing Contact's zip/postal code." })
            .exactOptional(),
        })
        .meta({ description: 'Billing Contact object.' }),
    ),
    validator(
      'form',
      z
        .object({
          address: z.string().meta({ description: "Billing Contact's address." }).exactOptional(),
          apt: z
            .string()
            .meta({ description: "Billing Contact's apartment/suite." })
            .exactOptional(),
          city: z.string().meta({ description: "Billing Contact's city." }).exactOptional(),
          country: z.string().meta({ description: "Billing Contact's country." }).exactOptional(),
          email: z
            .string()
            .meta({ description: "Billing Contact's email address." })
            .exactOptional(),
          first_name: z
            .string()
            .meta({ description: "Billing Contact's first name." })
            .exactOptional(),
          last_name: z
            .string()
            .meta({ description: "Billing Contact's last name." })
            .exactOptional(),
          phone_number: z
            .string()
            .meta({ description: "Billing Contact's phone number." })
            .exactOptional(),
          state: z.string().meta({ description: "Billing Contact's state." }).exactOptional(),
          zip: z
            .string()
            .meta({ description: "Billing Contact's zip/postal code." })
            .exactOptional(),
        })
        .meta({ description: 'Billing Contact object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/billing/invoices',
    describeRoute({
      description:
        "List [invoices](https://support.zoom.us/hc/en-us/articles/207276556-Viewing-your-invoice-history#h_6710542f-23cc-4059-9cc7-ff02bec7314e) of a Zoom account.\n\nTo list a regular Zoom account's invoices or a master account's invoices, provide `me` as the value of the `accountId` path parameter. To list a sub account's invoices, provide the account ID of the sub account in the `accountId` path parameter. \n\n**Prerequisites:**\n* Account must be enrolled in Pro or a higher plan.<br>\n\n**Scope**:`billing:master`<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Additional Rate Limit:** You can make **one** API request per account(`accountId`) every **five** minutes until the daily limit is reached. This API has a daily limit of **6** requests per account(`accountId`).",
      operationId: 'accountBillingInvoices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    currency: 'USD',
                    invoices: [
                      {
                        balance: 2039,
                        due_date: '2020-08-07',
                        id: '2c92c12348d07e0580',
                        invoice_date: '2020-08-07',
                        invoice_number: 'S8INsdf4534000001',
                        status: 'Draft',
                        target_date: '2020-08-07',
                        tax_amount: 0,
                        total_amount: 2039,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  currency: z
                    .string()
                    .meta({ description: 'Currency used in the invoice.' })
                    .exactOptional(),
                  invoices: z
                    .array(
                      z.object({
                        balance: z
                          .number()
                          .meta({
                            description:
                              'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                          })
                          .exactOptional(),
                        due_date: z
                          .string()
                          .meta({
                            description:
                              'The date by which the payment for this invoice is due.\n\n',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the invoice.' })
                          .exactOptional(),
                        invoice_date: z
                          .string()
                          .meta({ description: 'The date when the invoice was generated.\n' })
                          .exactOptional(),
                        invoice_number: z
                          .string()
                          .meta({ description: 'Invoice number.' })
                          .exactOptional(),
                        status: z
                          .string()
                          .default('"Draft"')
                          .meta({ description: 'Status of the invoice.' })
                          .exactOptional(),
                        target_date: z
                          .string()
                          .meta({
                            description:
                              'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                          })
                          .exactOptional(),
                        tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                        total_amount: z
                          .number()
                          .meta({ description: 'Total invoice amount.' })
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
                  currency: z
                    .string()
                    .meta({ description: 'Currency used in the invoice.' })
                    .exactOptional(),
                  invoices: z
                    .array(
                      z.object({
                        balance: z
                          .number()
                          .meta({
                            description:
                              'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                          })
                          .exactOptional(),
                        due_date: z
                          .string()
                          .meta({
                            description:
                              'The date by which the payment for this invoice is due.\n\n',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the invoice.' })
                          .exactOptional(),
                        invoice_date: z
                          .string()
                          .meta({ description: 'The date when the invoice was generated.\n' })
                          .exactOptional(),
                        invoice_number: z
                          .string()
                          .meta({ description: 'Invoice number.' })
                          .exactOptional(),
                        status: z
                          .string()
                          .default('"Draft"')
                          .meta({ description: 'Status of the invoice.' })
                          .exactOptional(),
                        target_date: z
                          .string()
                          .meta({
                            description:
                              'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                          })
                          .exactOptional(),
                        tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                        total_amount: z
                          .number()
                          .meta({ description: 'Total invoice amount.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nAccount billing invoice information returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `200`<br>\nOnly available for Paid account: {subAccountId}.\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.',
        },
      },
      summary: 'List billing invoices',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({ from: z.iso.date().exactOptional(), to: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/billing/invoices/:invoiceId',
    describeRoute({
      description:
        "Get detailed information about a specific [invoice](https://support.zoom.us/hc/en-us/articles/207276556-Viewing-your-invoice-history#h_6710542f-23cc-4059-9cc7-ff02bec7314e). <br>To retrieve a regular Zoom account's invoice details or a master account's invoice details, provide `me` as the value of `accountId` path parameter. To list a sub account's invoice details, provide the account ID of the sub account in the `accountId` path parameter. \n\n**Prerequisites:**\n* Account must be enrolled in Pro or a higher plan. <br>\n\n**Scope**:`billing:master`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Additional Rate Limit:** You can make **one** API request every **thirty** minutes until the daily limit is reached. This API has a daily limit of **100** requests per **account**.",
      operationId: 'getAccountBillingInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    balance: 2039,
                    currency: 'USD',
                    due_date: '2020-08-07',
                    id: '2c92fghvb0580',
                    invoice_date: '2020-08-07',
                    invoice_items: [
                      {
                        charge_name: 'Standard Biz Annual',
                        charge_number: 'C-00000004',
                        charge_type: 'Recurring',
                        end_date: '2021-08-06',
                        quantity: 10,
                        start_date: '2020-08-07',
                        tax_amount: 0,
                        total_amount: 1999,
                      },
                      {
                        charge_name: 'Cloud Recording 100 GB',
                        charge_number: 'C-00000005',
                        charge_type: 'Recurring',
                        end_date: '2020-09-06',
                        quantity: 1,
                        start_date: '2020-08-07',
                        tax_amount: 0,
                        total_amount: 40,
                      },
                    ],
                    invoice_number: 'Shjmr5INV00000001',
                    status: 'Draft',
                    target_date: '2020-08-07',
                    tax_amount: 0,
                    total_amount: 2039,
                  },
                },
              },
              schema: resolver(
                z.object({
                  balance: z
                    .number()
                    .meta({
                      description:
                        'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                    })
                    .exactOptional(),
                  currency: z.string().meta({ description: 'Billing currency.' }).exactOptional(),
                  due_date: z
                    .string()
                    .meta({
                      description: 'The date by which the payment for this invoice is due.\n\n',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the invoice.' })
                    .exactOptional(),
                  invoice_date: z
                    .string()
                    .meta({ description: 'The date when the invoice was generated.\n' })
                    .exactOptional(),
                  invoice_items: z
                    .array(
                      z.object({
                        charge_name: z
                          .string()
                          .meta({ description: 'Description for the charge.' })
                          .exactOptional(),
                        charge_number: z
                          .string()
                          .meta({ description: 'Identifier for the charge.' })
                          .exactOptional(),
                        charge_type: z
                          .string()
                          .meta({ description: 'Charge type.' })
                          .exactOptional(),
                        end_date: z.iso
                          .date()
                          .meta({ description: 'Billing end date.' })
                          .exactOptional(),
                        quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                        start_date: z.iso
                          .date()
                          .meta({ description: 'Billing start date.' })
                          .exactOptional(),
                        tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                        total_amount: z
                          .number()
                          .meta({ description: 'Total amount.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  invoice_number: z
                    .string()
                    .meta({ description: 'Invoice number.' })
                    .exactOptional(),
                  status: z
                    .string()
                    .default('"Draft"')
                    .meta({ description: 'Status of the invoice.' })
                    .exactOptional(),
                  target_date: z
                    .string()
                    .meta({
                      description:
                        'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                    })
                    .exactOptional(),
                  tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                  total_amount: z
                    .number()
                    .meta({ description: 'Total invoice amount.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  balance: z
                    .number()
                    .meta({
                      description:
                        'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                    })
                    .exactOptional(),
                  currency: z.string().meta({ description: 'Billing currency.' }).exactOptional(),
                  due_date: z
                    .string()
                    .meta({
                      description: 'The date by which the payment for this invoice is due.\n\n',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the invoice.' })
                    .exactOptional(),
                  invoice_date: z
                    .string()
                    .meta({ description: 'The date when the invoice was generated.\n' })
                    .exactOptional(),
                  invoice_items: z
                    .array(
                      z.object({
                        charge_name: z
                          .string()
                          .meta({ description: 'Description for the charge.' })
                          .exactOptional(),
                        charge_number: z
                          .string()
                          .meta({ description: 'Identifier for the charge.' })
                          .exactOptional(),
                        charge_type: z
                          .string()
                          .meta({ description: 'Charge type.' })
                          .exactOptional(),
                        end_date: z.iso
                          .date()
                          .meta({ description: 'Billing end date.' })
                          .exactOptional(),
                        quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                        start_date: z.iso
                          .date()
                          .meta({ description: 'Billing start date.' })
                          .exactOptional(),
                        tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                        total_amount: z
                          .number()
                          .meta({ description: 'Total amount.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  invoice_number: z
                    .string()
                    .meta({ description: 'Invoice number.' })
                    .exactOptional(),
                  status: z
                    .string()
                    .default('"Draft"')
                    .meta({ description: 'Status of the invoice.' })
                    .exactOptional(),
                  target_date: z
                    .string()
                    .meta({
                      description:
                        'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                    })
                    .exactOptional(),
                  tax_amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
                  total_amount: z
                    .number()
                    .meta({ description: 'Total invoice amount.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nAccount billing invoice information returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.<br>\nInvoiceId does not exist: {invoiceId}.',
        },
      },
      summary: 'Get invoice details',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string(), invoiceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/lock_settings',
    describeRoute({
      description:
        "[Account Locked Settings](https://support.zoom.us/hc/en-us/articles/115005269866) allow you turn settings on or off for all users in your account. No user except the account admin or account owner can change these settings. With lock settings, you force the settings on for all users.\nUse this API to retrieve an account's locked settings. \n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled. <br><br>\n**Prerequisites:**\n* Pro or a higher paid account. <br>\n\n**Scope**: `account:read:admin`.\n<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n\n\n\n**Scope:** account:read:admin",
      operationId: 'getAccountLockSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        anonymous_question_answer: z
                          .boolean()
                          .meta({ description: '' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
                          })
                          .exactOptional(),
                        dscp_marking: z
                          .boolean()
                          .meta({
                            description:
                              'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        webinar_question_answer: z
                          .boolean()
                          .meta({
                            description:
                              'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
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
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        recording_authentication: z
                          .string()
                          .meta({
                            description: 'Only authenticated users can view cloud recordings',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .boolean()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        enforce_login: z
                          .boolean()
                          .meta({ description: 'Allow only signed-in users to join meetings.\n' })
                          .exactOptional(),
                        enforce_login_domains: z
                          .string()
                          .meta({
                            description:
                              'Specify the domains from which users can join a meeting.\n',
                          })
                          .exactOptional(),
                        enforce_login_with_domains: z
                          .boolean()
                          .meta({
                            description:
                              'Allow only signed-in users with specified domains to join meetings.\n',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        meeting_authentication: z
                          .boolean()
                          .meta({ description: 'Only authenticated users can join meetings' })
                          .exactOptional(),
                        not_store_meeting_topic: z
                          .boolean()
                          .meta({
                            description:
                              'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        telephony_regions: z.boolean().exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: '' }).exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({ description: '' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        anonymous_question_answer: z
                          .boolean()
                          .meta({ description: '' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
                          })
                          .exactOptional(),
                        dscp_marking: z
                          .boolean()
                          .meta({
                            description:
                              'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        webinar_question_answer: z
                          .boolean()
                          .meta({
                            description:
                              'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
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
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        recording_authentication: z
                          .string()
                          .meta({
                            description: 'Only authenticated users can view cloud recordings',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .boolean()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        enforce_login: z
                          .boolean()
                          .meta({ description: 'Allow only signed-in users to join meetings.\n' })
                          .exactOptional(),
                        enforce_login_domains: z
                          .string()
                          .meta({
                            description:
                              'Specify the domains from which users can join a meeting.\n',
                          })
                          .exactOptional(),
                        enforce_login_with_domains: z
                          .boolean()
                          .meta({
                            description:
                              'Allow only signed-in users with specified domains to join meetings.\n',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        meeting_authentication: z
                          .boolean()
                          .meta({ description: 'Only authenticated users can join meetings' })
                          .exactOptional(),
                        not_store_meeting_topic: z
                          .boolean()
                          .meta({
                            description:
                              'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        telephony_regions: z.boolean().exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: '' }).exactOptional(),
                        show_international_numbers_link: z
                          .boolean()
                          .meta({ description: '' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
          description:
            '**Error Code:** `200`<br>\nOnly available for paid account:$accountId.\n\n**HTTP Status Code:** `200`<br>\nLocked settings for the Account returned.\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: $subAccountId.',
        },
      },
      summary: 'Get locked settings',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        option: z.string().exactOptional(),
        custom_query_fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/lock_settings',
    describeRoute({
      description:
        "[Account Locked Settings](https://support.zoom.us/hc/en-us/articles/115005269866) allow you turn settings on or off for all users in your account. No user except the account admin or account owner can change these settings. With lock settings, you force the settings on for all users. Use this API to update an account's locked settings.\n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher paid account. <br>\n\n**Scope:** `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n ",
      operationId: 'updateAccountLockSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**Error Code:** `200`<br>\nOnly available for Paid account: $accountId.\n',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/xml': { schema: resolver(z.object({})) },
          },
          description: '**HTTP Status Code:** `204`<br>\nAccount lock settings updated.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nTAccount does not exist: $subAccountId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update locked settings',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.xor([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .boolean()
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .boolean()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .boolean()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .boolean()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .boolean()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              anonymous_question_answer: z.boolean().meta({ description: '' }).exactOptional(),
              attendee_on_hold: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .boolean()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .boolean()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .boolean()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .boolean()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              dscp_marking: z
                .boolean()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              e2e_encryption: z
                .boolean()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .boolean()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .boolean()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                })
                .exactOptional(),
              group_hd: z
                .boolean()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              original_audio: z
                .boolean()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .boolean()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .boolean()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              remote_control: z
                .boolean()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .boolean()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .boolean()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .boolean()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .boolean()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .boolean()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .boolean()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .boolean()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              webinar_question_answer: z.boolean().meta({ description: '' }).exactOptional(),
              whiteboard: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .boolean()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              auto_delete_cmr: z
                .boolean()
                .meta({
                  description:
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .boolean()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .boolean()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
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
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                })
                .exactOptional(),
              recording_authentication: z.string().exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .boolean()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              enforce_login: z
                .boolean()
                .meta({
                  description:
                    'Participants must always sign in before joining the scheduled meeting.',
                })
                .exactOptional(),
              enforce_login_domains: z.string().exactOptional(),
              enforce_login_with_domains: z.boolean().exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              meeting_authentication: z.boolean().exactOptional(),
              not_store_meeting_topic: z.boolean().exactOptional(),
              participant_video: z
                .boolean()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              personal_meeting: z
                .boolean()
                .meta({
                  description:
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .boolean()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              telephony_regions: z.boolean().exactOptional(),
              third_party_audio: z
                .boolean()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          tsp: z
            .object({
              call_out: z.boolean().meta({ description: '' }).exactOptional(),
              show_international_numbers_link: z
                .boolean()
                .meta({ description: '' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .stringbool()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .stringbool()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .stringbool()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              anonymous_question_answer: z.stringbool().meta({ description: '' }).exactOptional(),
              attendee_on_hold: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .stringbool()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .stringbool()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              dscp_marking: z
                .stringbool()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              e2e_encryption: z
                .stringbool()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .stringbool()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .stringbool()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                })
                .exactOptional(),
              group_hd: z
                .stringbool()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              original_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .stringbool()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .stringbool()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              remote_control: z
                .stringbool()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .stringbool()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .stringbool()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .stringbool()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .stringbool()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .stringbool()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              webinar_question_answer: z.stringbool().meta({ description: '' }).exactOptional(),
              whiteboard: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .stringbool()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              auto_delete_cmr: z
                .stringbool()
                .meta({
                  description:
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .stringbool()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .stringbool()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                })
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
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                })
                .exactOptional(),
              recording_authentication: z.string().exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .stringbool()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              enforce_login: z
                .stringbool()
                .meta({
                  description:
                    'Participants must always sign in before joining the scheduled meeting.',
                })
                .exactOptional(),
              enforce_login_domains: z.string().exactOptional(),
              enforce_login_with_domains: z.stringbool().exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              meeting_authentication: z.stringbool().exactOptional(),
              not_store_meeting_topic: z.stringbool().exactOptional(),
              participant_video: z
                .stringbool()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              personal_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .stringbool()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              telephony_regions: z.stringbool().exactOptional(),
              third_party_audio: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          tsp: z
            .object({
              call_out: z.stringbool().meta({ description: '' }).exactOptional(),
              show_international_numbers_link: z
                .stringbool()
                .meta({ description: '' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
  .get(
    '/accounts/:accountId/managed_domains',
    describeRoute({
      description:
        "Get a sub account's [managed domains](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-).<br><br>\n\n**Note:** This API can be used by Zoom Accounts that are on a Pro or a higher plan as well accounts that have master and sub accounts options enabled. <br><br>\nTo get managed domains of the master account, provide `me` as the value for accountId in the path parameter. Provide the sub account's Account ID as the value of accountId path parameter to get managed domains of the sub account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher paid account with master account option enabled. <br>\n\n**Scope:** `account:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n",
      operationId: 'accountManagedDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    domains: z
                      .array(
                        z.object({
                          domain: z.string().meta({ description: 'Domain name.' }).exactOptional(),
                          status: z
                            .string()
                            .meta({ description: 'Domain status.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of managed domain objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of managed domains.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    domains: z
                      .array(
                        z.object({
                          domain: z.string().meta({ description: 'Domain name.' }).exactOptional(),
                          status: z
                            .string()
                            .meta({ description: 'Domain status.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of managed domain objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of managed domains.' }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nAccount managed domains returned.\n**Error Code:** `200`<br>\nOnly available for paid account.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `2001`<br>\nAccount does not exist: $subAccountId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get managed domains',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/options',
    describeRoute({
      description:
        "Update a sub account's options under the master account.<br> <aside>Your account must be a master account in order to update the options for sub accounts. Zoom only assigns this privilege to trusted partners. </aside>\n\n**Prerequisites:**\n* Pro or a higher paid account with master account option enabled.\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis).<br><br>\n\n**Scope**: `account:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n ",
      operationId: 'accountOptionsUpdate',
      responses: {
        '200': {
          description:
            '**Error Code:** `200`<br>\nThe pay mode cannot be updated for a sub account which already has an existing plan.',
        },
        '204': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    meeting_connectors: 'string',
                    pay_mode: 'string',
                    room_connectors: 'string',
                    share_mc: 'boolean',
                    share_rc: 'boolean',
                  },
                },
              },
            },
          },
          description: '**HTTP Status Code:** `204`<br>\nAccount options updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br> The collection method cannot be changed after the purchase is complete.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: $subAccountId.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update options',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z
        .object({
          billing_auto_renew: z
            .boolean()
            .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
            .exactOptional(),
          meeting_connector_list: z
            .array(z.string())
            .meta({
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            })
            .exactOptional(),
          pay_mode: z
            .enum(['master', 'sub'])
            .default('master')
            .meta({
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
            })
            .exactOptional(),
          room_connector_list: z
            .array(z.string())
            .meta({
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            })
            .exactOptional(),
          share_mc: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            })
            .exactOptional(),
          share_rc: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Account options object.' }),
    ),
    validator(
      'form',
      z
        .object({
          billing_auto_renew: z
            .stringbool()
            .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
            .exactOptional(),
          meeting_connector_list: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            })
            .exactOptional(),
          pay_mode: z
            .enum(['master', 'sub'])
            .default('master')
            .meta({
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
            })
            .exactOptional(),
          room_connector_list: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            })
            .exactOptional(),
          share_mc: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            })
            .exactOptional(),
          share_rc: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Account options object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/owner',
    describeRoute({
      description:
        'The current account owner can [change the owner of an account](https://support.zoom.us/hc/en-us/articles/115005686983-Change-Account-Owner) to another user on the same account.<br> Use this API to change the owner of a sub account.\n \n**Prerequisites**: <br>\n* Account owner or admin permissions of an account.\n* The account making this API request must be on a pro or a hiigher plan with [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) privilege.<br><br>\n\n**Scopes:**  `account:write:admin` or `account:master`<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n<br> ',
      operationId: 'updateAccountOwner',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nAccount owner updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n\n**Error Code:** `200`<br>\nUser is not an admin or is an API user or doesn’t belong to this account: {accountId}.<br>\nCannot make a user outside of your account an owner.<br>\nCannot update the role of an account owner.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: $subAccountId.<br>\n**Error Code:** `3201`<br>\nCannot find a billing account for this: $accountId.<br>\n**Error Code:** `3211`<br>\nCannot find a billing contact for this: $accountId.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update the account owner',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({ email: z.email().meta({ description: 'Email address of the new owner.' }) }),
    ),
    validator(
      'form',
      z.object({ email: z.email().meta({ description: 'Email address of the new owner.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/phone/settings',
    describeRoute({
      description:
        'Only [master account owners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) can use this API to enable BYOC(Bring your own carrier) option for a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**: <br>\n* Business or enterprise Account.<br>',
      operationId: 'updatePhoneSettings',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**Response HTTP code**: `204` **No Content.**<br>\nUpdated successfully.\n\n',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update BYOC settings',
      tags: ['Phone'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        byoc: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        byoc: z
          .object({
            enable: z
              .stringbool()
              .meta({
                description:
                  'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/phone/setup',
    describeRoute({
      description:
        'After assigning a Zoom phone license to an account, an admin or account owner can proceed with the [initial Zoom phone set up](https://support.zoom.us/hc/en-us/articles/360001297663-Getting-started-with-Zoom-Phone-admin-#h_5ae26a3a-290c-4a8d-b3b0-6384ed267b13) using this API.\n\n**Scope**:<br>\n* `phone:write:admin` `phone:write`\n\n**Prerequisites**: <br>\n* Pro or a higher paid account with master account option enabled.\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'setUpAccount',
      responses: {
        '201': { description: '**HTTP Status Codes** `201`<br>\nCreated.' },
        '400': {
          description:
            '**HTTP Response Code:** `400`<br>\n\n**Error Codes:** `300`<br>\nThe extension number {0} that you entered is a reserved number and can not be used. Provide a different number and try again.<br>\nThis account is not enrolled in a Zoom Phone plan. Subscribe to a Zoom Phone plan and try again.<br>\nThe billing information could not be retrieved at this time. Retry the request again after a few seconds.<br>\nThe country code you entered is invalid. Provide a valid country code and try again.<br>\nThe state code you entered is invalid. Provide a valid state code and try again.<br>\nThe city information you entered is invalid. Provide a valid city name and try again.<br>\nState code is required for this country.<br>\nCity is required for this country.<br>\nZip is required for this country.<br>',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\nUnauthorized.<br>\n\n**Error Code:** <br>\n`124` Account does not exist: {accountId}.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Set up a Zoom Phone account',
      tags: ['Phone'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        emergency_address: z
          .object({
            address_line1: z.string().meta({ description: 'Specify the street address.' }),
            address_line2: z
              .string()
              .meta({ description: 'Specify any building number, floor number, or unit number.' })
              .exactOptional(),
            city: z
              .string()
              .meta({
                description:
                  'City of the emergency address. Required or optional dependent on different countries.',
              })
              .exactOptional(),
            country: z
              .string()
              .meta({
                description:
                  'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
              }),
            state_code: z
              .string()
              .meta({
                description:
                  'State code of the emergency address. Required or optional dependent on the country and state.',
              })
              .exactOptional(),
            zip: z
              .string()
              .meta({
                description:
                  'Zip code of the emergency address. Required or optional dependent on different countries.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Specify emergency address for the account.' }),
        extension_number: z
          .string()
          .default('800')
          .meta({
            description:
              'Specify extension number that will be associated with the owner of the account.',
          }),
      }),
    ),
    validator(
      'form',
      z.object({
        emergency_address: z
          .object({
            address_line1: z.string().meta({ description: 'Specify the street address.' }),
            address_line2: z
              .string()
              .meta({ description: 'Specify any building number, floor number, or unit number.' })
              .exactOptional(),
            city: z
              .string()
              .meta({
                description:
                  'City of the emergency address. Required or optional dependent on different countries.',
              })
              .exactOptional(),
            country: z
              .string()
              .meta({
                description:
                  'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
              }),
            state_code: z
              .string()
              .meta({
                description:
                  'State code of the emergency address. Required or optional dependent on the country and state.',
              })
              .exactOptional(),
            zip: z
              .string()
              .meta({
                description:
                  'Zip code of the emergency address. Required or optional dependent on different countries.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Specify emergency address for the account.' }),
        extension_number: z
          .string()
          .default('800')
          .meta({
            description:
              'Specify extension number that will be associated with the owner of the account.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/phone/sip_trunk/trunks',
    describeRoute({
      description:
        'Using this API, a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) owner can assign SIP trunk(s) to a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**:<br>\n* Business or enterprise Account.<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'postPhoneSIPTrunk',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    sip_trunks: [
                      { carrier_account: '9866', id: '123111', name: 'test1' },
                      { carrier_account: '986677', id: '123444', name: 'test2' },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  sip_trunks: z
                    .array(
                      z.object({
                        carrier_account: z
                          .string()
                          .meta({ description: 'Carrier account.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description: 'Unique identifier of the SIP trunk of the sub account.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the SIP trunk.' })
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
                  sip_trunks: z
                    .array(
                      z.object({
                        carrier_account: z
                          .string()
                          .meta({ description: 'Carrier account.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description: 'Unique identifier of the SIP trunk of the sub account.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the SIP trunk.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created** <br>\n\n',
        },
        '404': {
          description: '**HTTP Status Code:** `404` <br>\nSIP Trunk does not exist: {sipTruniId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign SIP trunks',
      tags: ['Phone'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        sip_trunks: z
          .array(
            z.object({
              carrier_account: z
                .string()
                .meta({ description: 'The account associated to the carrier.' })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: "Unique identifier of the master account's SIP trunk." })
                .exactOptional(),
              name: z
                .string()
                .default('master SIP Trunk name')
                .meta({
                  description:
                    'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
                })
                .exactOptional(),
            }),
          )
          .max(3)
          .meta({ description: 'SIP trunk configurations.' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        sip_trunks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  carrier_account: z
                    .string()
                    .meta({ description: 'The account associated to the carrier.' })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: "Unique identifier of the master account's SIP trunk." })
                    .exactOptional(),
                  name: z
                    .string()
                    .default('master SIP Trunk name')
                    .meta({
                      description:
                        'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
                    })
                    .exactOptional(),
                }),
              )
              .max(3),
          )
          .meta({ description: 'SIP trunk configurations.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/phone/sip_trunk/trunks/:sipTrunkId',
    describeRoute({
      description:
        'Update details of a SIP trunk that is assigned to a sub account.<br>\n\n**Scope**:<br>\n* `phone:master` <br>\n\n**Prerequisites**:<br>\nBusiness or Enterprise Account.<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'updatePhoneSIPTrunk',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Response Code**: `204` **No Content**<br>\n',
        },
        '404': { description: '**HTTP Status Code:** `404` <br>\nSip trunk does not exist: {0}.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update SIP trunk details',
      tags: ['Phone'],
    }),
    validator('param', z.object({ sipTrunkId: z.string(), accountId: z.string() })),
    validator(
      'json',
      z.object({
        carrier_account: z
          .string()
          .meta({ description: 'Account associated with the carrier.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the SIP Trunk.' }).exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        carrier_account: z
          .string()
          .meta({ description: 'Account associated with the carrier.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the SIP Trunk.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/plans',
    describeRoute({
      description:
        "Get plan information of a sub account that is managed by a master account. <br><br>This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' billing information. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes:** `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n ",
      operationId: 'accountPlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    plan_audio: {
                      callout_countries: 'string',
                      ddi_numbers: 'integer',
                      premium_countries: 'string',
                      tollfree_countries: 'string',
                      type: 'string',
                    },
                    plan_base: { hosts: 'integer', type: 'string' },
                    plan_large_meeting: [{ hosts: 'integer', type: 'string' }],
                    plan_phone: {
                      plan_base: { callout_countries: 'string', type: 'string' },
                      plan_calling: [{ hosts: 'integer', type: 'string' }],
                      plan_number: [{ hosts: 'integer', type: 'string' }],
                    },
                    plan_recording: 'string',
                    plan_room_connector: { hosts: 'integer', type: 'string' },
                    plan_webinar: [{ hosts: 'integer', type: 'string' }],
                    plan_zoom_rooms: { hosts: 'integer', type: 'string' },
                  },
                },
              },
              schema: resolver(
                z.object({
                  plan_audio: z
                    .object({
                      callout_countries: z
                        .string()
                        .meta({
                          description:
                            'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                        })
                        .exactOptional(),
                      ddi_numbers: z
                        .int()
                        .meta({ description: 'Dedicated dial-In numbers.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      premium_countries: z
                        .string()
                        .meta({
                          description:
                            'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                        })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      tollfree_countries: z
                        .string()
                        .meta({
                          description:
                            'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
                    })
                    .exactOptional(),
                  plan_base: z
                    .object({
                      hosts: z
                        .int()
                        .meta({
                          description:
                            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                        })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  plan_large_meeting: z
                    .array(
                      z
                        .object({
                          hosts: z
                            .int()
                            .meta({ description: 'Account plan number of hosts.' })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Account plan object.' }),
                    )
                    .exactOptional(),
                  plan_phone: z
                    .object({
                      plan_base: z
                        .object({
                          callout_countries: z
                            .string()
                            .meta({
                              description:
                                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                            })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional phone base plans.' })
                        .exactOptional(),
                      plan_calling: z
                        .array(
                          z.object({
                            hosts: z.int().exactOptional(),
                            next_invoice_date: z
                              .string()
                              .meta({ description: 'Next invoice date for the plan.' })
                              .exactOptional(),
                            service_effective_date: z
                              .string()
                              .meta({
                                description:
                                  'Date at which the plan became effective on the account.',
                              })
                              .exactOptional(),
                            status: z
                              .enum(['active', 'cancel', 'expired'])
                              .meta({ description: 'Status of the plan.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Additional phone calling plans.' })
                        .exactOptional(),
                      plan_number: z
                        .array(
                          z.object({
                            hosts: z.int().exactOptional(),
                            next_invoice_date: z
                              .string()
                              .meta({ description: 'Next invoice date for the plan.' })
                              .exactOptional(),
                            service_effective_date: z
                              .string()
                              .meta({
                                description:
                                  'Date at which the plan became effective on the account.',
                              })
                              .exactOptional(),
                            status: z
                              .enum(['active', 'cancel', 'expired'])
                              .meta({ description: 'Status of the plan.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Additional phone number plans.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Phone Plan Object' })
                    .exactOptional(),
                  plan_recording: z
                    .string()
                    .meta({ description: 'Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_next_invoice_date: z
                    .string()
                    .meta({ description: 'Next invoice date of Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_service_effective_date: z
                    .string()
                    .meta({ description: 'Plan start date of Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_status: z
                    .enum(['Active', 'Cancelled'])
                    .meta({ description: 'Status of additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_room_connector: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  plan_webinar: z
                    .array(
                      z
                        .object({
                          hosts: z
                            .int()
                            .meta({ description: 'Account plan number of hosts.' })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Account plan object.' }),
                    )
                    .exactOptional(),
                  plan_zoom_rooms: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  plan_audio: z
                    .object({
                      callout_countries: z
                        .string()
                        .meta({
                          description:
                            'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                        })
                        .exactOptional(),
                      ddi_numbers: z
                        .int()
                        .meta({ description: 'Dedicated dial-In numbers.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      premium_countries: z
                        .string()
                        .meta({
                          description:
                            'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                        })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      tollfree_countries: z
                        .string()
                        .meta({
                          description:
                            'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
                    })
                    .exactOptional(),
                  plan_base: z
                    .object({
                      hosts: z
                        .int()
                        .meta({
                          description:
                            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                        })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  plan_large_meeting: z
                    .array(
                      z
                        .object({
                          hosts: z
                            .int()
                            .meta({ description: 'Account plan number of hosts.' })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Account plan object.' }),
                    )
                    .exactOptional(),
                  plan_phone: z
                    .object({
                      plan_base: z
                        .object({
                          callout_countries: z
                            .string()
                            .meta({
                              description:
                                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                            })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional phone base plans.' })
                        .exactOptional(),
                      plan_calling: z
                        .array(
                          z.object({
                            hosts: z.int().exactOptional(),
                            next_invoice_date: z
                              .string()
                              .meta({ description: 'Next invoice date for the plan.' })
                              .exactOptional(),
                            service_effective_date: z
                              .string()
                              .meta({
                                description:
                                  'Date at which the plan became effective on the account.',
                              })
                              .exactOptional(),
                            status: z
                              .enum(['active', 'cancel', 'expired'])
                              .meta({ description: 'Status of the plan.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Additional phone calling plans.' })
                        .exactOptional(),
                      plan_number: z
                        .array(
                          z.object({
                            hosts: z.int().exactOptional(),
                            next_invoice_date: z
                              .string()
                              .meta({ description: 'Next invoice date for the plan.' })
                              .exactOptional(),
                            service_effective_date: z
                              .string()
                              .meta({
                                description:
                                  'Date at which the plan became effective on the account.',
                              })
                              .exactOptional(),
                            status: z
                              .enum(['active', 'cancel', 'expired'])
                              .meta({ description: 'Status of the plan.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Additional phone number plans.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Phone Plan Object' })
                    .exactOptional(),
                  plan_recording: z
                    .string()
                    .meta({ description: 'Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_next_invoice_date: z
                    .string()
                    .meta({ description: 'Next invoice date of Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_service_effective_date: z
                    .string()
                    .meta({ description: 'Plan start date of Additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_recording_status: z
                    .enum(['Active', 'Cancelled'])
                    .meta({ description: 'Status of additional Cloud Recording plan.' })
                    .exactOptional(),
                  plan_room_connector: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  plan_webinar: z
                    .array(
                      z
                        .object({
                          hosts: z
                            .int()
                            .meta({ description: 'Account plan number of hosts.' })
                            .exactOptional(),
                          next_invoice_date: z
                            .string()
                            .meta({ description: 'Next invoice date for the plan.' })
                            .exactOptional(),
                          service_effective_date: z
                            .string()
                            .meta({
                              description:
                                'Date at which the plan became effective on the account.',
                            })
                            .exactOptional(),
                          status: z
                            .enum(['active', 'cancel', 'expired'])
                            .meta({ description: 'Status of the plan.' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Account plan object.' }),
                    )
                    .exactOptional(),
                  plan_zoom_rooms: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      next_invoice_date: z
                        .string()
                        .meta({ description: 'Next invoice date for the plan.' })
                        .exactOptional(),
                      service_effective_date: z
                        .string()
                        .meta({
                          description: 'Date at which the plan became effective on the account.',
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'cancel', 'expired'])
                        .meta({ description: 'Status of the plan.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: "**HTTP Status Code:**`200`<br>\nAccount's plans returned.\n",
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br> \nThis sub account is on self pay mode.',
        },
        '404': {
          description: '**HTTP Status Code:**`404`<br>\nAccount does not exist: {subAccountId}.',
        },
      },
      summary: 'Get plan Information',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/plans',
    describeRoute({
      description:
        "Subscribe a sub account to a Zoom plan using your master account. This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes**: `billing:master`<br>\n ",
      operationId: 'accountPlanCreate',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**Error Code:** `200`<br>\nOne zuora account only can have one active billing subscription.<br>\nCan’t subscribe 25-participants pro plan for this sub-account.<br>\nCan’t subscribe 50-participants pro plan for this sub-account.<br>\nIn order to take advantage of your account’s special pricing, please add Pro host licenses instead and they will be assigned to your Zoom Rooms automatically.',
        },
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    plan_audio: {
                      callout_countries: 'string',
                      ddi_numbers: 'integer',
                      premium_countries: 'string',
                      tollfree_countries: 'string',
                      type: 'string',
                    },
                    plan_base: { hosts: 'integer', type: 'string' },
                    plan_large_meeting: [{ hosts: 'integer', type: 'string' }],
                    plan_recording: 'string',
                    plan_room_connector: { hosts: 'integer', type: 'string' },
                    plan_webinar: [{ hosts: 'integer', type: 'string' }],
                    plan_zoom_rooms: { hosts: 'integer', type: 'string' },
                  },
                },
              },
              schema: resolver(
                z
                  .object({
                    plan_audio: z
                      .object({
                        callout_countries: z
                          .string()
                          .meta({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          })
                          .exactOptional(),
                        ddi_numbers: z
                          .int()
                          .meta({ description: 'Dedicated dial-In numbers.' })
                          .exactOptional(),
                        premium_countries: z
                          .string()
                          .meta({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          })
                          .exactOptional(),
                        tollfree_countries: z
                          .string()
                          .meta({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                      })
                      .exactOptional(),
                    plan_base: z
                      .object({
                        hosts: z
                          .int()
                          .meta({
                            description:
                              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                      })
                      .meta({ description: 'Account base plan object.' }),
                    plan_large_meeting: z
                      .array(
                        z
                          .object({
                            hosts: z
                              .int()
                              .meta({ description: 'Account plan number of hosts.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Account plan object.' }),
                      )
                      .meta({ description: 'Additional large meeting Plans.' })
                      .exactOptional(),
                    plan_phone: z
                      .object({
                        plan_base: z
                          .object({
                            callout_countries: z
                              .string()
                              .meta({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Additional phone base plans.' })
                          .exactOptional(),
                        plan_calling: z
                          .array(
                            z.object({
                              hosts: z.int().exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Additional phone calling plans.' })
                          .exactOptional(),
                        plan_number: z
                          .array(
                            z.object({
                              hosts: z.int().exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Additional phone number plans.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Phone Plan Object' })
                      .exactOptional(),
                    plan_recording: z
                      .string()
                      .meta({ description: 'Additional cloud recording plan.' })
                      .exactOptional(),
                    plan_room_connector: z
                      .object({
                        hosts: z
                          .int()
                          .meta({ description: 'Account plan number of hosts.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account plan object.' })
                      .exactOptional(),
                    plan_webinar: z
                      .array(
                        z
                          .object({
                            hosts: z
                              .int()
                              .meta({ description: 'Account plan number of hosts.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Account plan object.' }),
                      )
                      .meta({ description: 'Additional webinar plans.' })
                      .exactOptional(),
                    plan_zoom_rooms: z
                      .object({
                        hosts: z
                          .int()
                          .meta({ description: 'Account plan number of hosts.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account plan object.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Account Plans object.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    plan_audio: z
                      .object({
                        callout_countries: z
                          .string()
                          .meta({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          })
                          .exactOptional(),
                        ddi_numbers: z
                          .int()
                          .meta({ description: 'Dedicated dial-In numbers.' })
                          .exactOptional(),
                        premium_countries: z
                          .string()
                          .meta({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          })
                          .exactOptional(),
                        tollfree_countries: z
                          .string()
                          .meta({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                      })
                      .exactOptional(),
                    plan_base: z
                      .object({
                        hosts: z
                          .int()
                          .meta({
                            description:
                              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                      })
                      .meta({ description: 'Account base plan object.' }),
                    plan_large_meeting: z
                      .array(
                        z
                          .object({
                            hosts: z
                              .int()
                              .meta({ description: 'Account plan number of hosts.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Account plan object.' }),
                      )
                      .meta({ description: 'Additional large meeting Plans.' })
                      .exactOptional(),
                    plan_phone: z
                      .object({
                        plan_base: z
                          .object({
                            callout_countries: z
                              .string()
                              .meta({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Additional phone base plans.' })
                          .exactOptional(),
                        plan_calling: z
                          .array(
                            z.object({
                              hosts: z.int().exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Additional phone calling plans.' })
                          .exactOptional(),
                        plan_number: z
                          .array(
                            z.object({
                              hosts: z.int().exactOptional(),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Additional phone number plans.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Phone Plan Object' })
                      .exactOptional(),
                    plan_recording: z
                      .string()
                      .meta({ description: 'Additional cloud recording plan.' })
                      .exactOptional(),
                    plan_room_connector: z
                      .object({
                        hosts: z
                          .int()
                          .meta({ description: 'Account plan number of hosts.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account plan object.' })
                      .exactOptional(),
                    plan_webinar: z
                      .array(
                        z
                          .object({
                            hosts: z
                              .int()
                              .meta({ description: 'Account plan number of hosts.' })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Account plan object.' }),
                      )
                      .meta({ description: 'Additional webinar plans.' })
                      .exactOptional(),
                    plan_zoom_rooms: z
                      .object({
                        hosts: z
                          .int()
                          .meta({ description: 'Account plan number of hosts.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account plan object.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Account Plans object.' }),
              ),
            },
          },
          description: '**HTTP Status Code:**`201`<br>\nAccount plans updated.',
        },
        '300': {
          description:
            '**Error Code**: `300`<br>Account can’t buy this plan.<br>\nBuy hosts must equal or larger than {minBuyHost}.<br>\nBuy hosts must equal or smaller than {maxBuyHost}.<br>\nBuy hosts must equal or smaller than 9999.<br>\nActive hosts must be equal or larger than buy hosts.<br>\nBuy hosts/active hosts must be equal or larger than {MinActiveHost}.<br>\nThis bundle plan doesn’t support active host.<br>\nInvalid free trial end date time.<br>\nInvalid free trial start/end time.<br>\nToo long trial duration.\n\t',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br> **Error Code:** `2100`<br> Invalid parameter: first_name<br>\nInvalid parameter: last_name<br>Invalid parameter: email<br>Invalid parameter: country<br>Invalid parameter: address\nInvalid parameter: city<br>Invalid parameter: phone_number<br>Invalid parameter: state<br>Invalid parameter: zip<br>Invalid country parameter: {country}<br>Invalid state parameter: {state}<br>Invalid field: plan_bundle<br>Can’t subscribe to base plan and bundle plan at the same time.<br>Cannot add plan for a sub account which is paid by self.<br>Cannot enable free trial again for sub account.<br>You cannot add a sub account because your master account owner prevented you from adding one.<br>\nCannot add plan for Sub account which is not free plan.<br>Error getting bundle.<br>Cannot process account.<br>Invalid host number.<br>Account doesn’t have the permission to purchase this plan.<br>There was a conflict in processing this request. Zoom Room plan {planCode} is already included in the bundle plan.<br>There was a conflict in processing this request. Room Connector plan {planCode} is already included in the bundle plan.<br>There was a conflict in processing this request. Large meeting plan {planCode} is already included in bundle plan.<br>There was a conflict in processing this request. Webinar plan {planCode} is already included in the bundle plan.<br>Recording plan {planCode} conflict with bundle plan.<br>Invalid Cloud Recording Plan: {plan_recording}\nAudio conferencing plan {planCode} conflict with bundle plan.<br>Invalid Audio Conferencing Plan: {planCode}<br>At least one option from among the Toll-free, Premium and Call-out must be provided.<br>Failed to add zuora plans<br>Invalid Base Plan: {subAccountId}<br>Master accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br> **Error Code:** `1001`<br> User does not exist.<br> \n**Error Code:** `2001`<br> Account does not exist: {subAccountId}.<br>\n\n',
        },
      },
      summary: 'Subscribe plans',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.intersection(
        z.object({
          contact: z
            .object({
              address: z.string().meta({ description: "Billing Contact's address." }),
              apt: z
                .string()
                .meta({ description: "Billing Contact's apartment/suite." })
                .exactOptional(),
              city: z.string().meta({ description: "Billing Contact's city." }),
              country: z
                .string()
                .meta({
                  description:
                    "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                }),
              email: z.string().meta({ description: "Billing Contact's email address." }),
              first_name: z.string().meta({ description: "Billing Contact's first name." }),
              last_name: z.string().meta({ description: "Billing Contact's last name." }),
              phone_number: z.string().meta({ description: "Billing Contact's phone number." }),
              state: z.string().meta({ description: "Billing Contact's state." }),
              zip: z.string().meta({ description: "Billing Contact's zip/postal code." }),
            })
            .meta({ description: 'Billing Contact object.' })
            .exactOptional(),
        }),
        z
          .object({
            plan_audio: z
              .object({
                callout_countries: z
                  .string()
                  .meta({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  })
                  .exactOptional(),
                ddi_numbers: z
                  .int()
                  .meta({ description: 'Dedicated dial-In numbers.' })
                  .exactOptional(),
                premium_countries: z
                  .string()
                  .meta({
                    description:
                      'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                  })
                  .exactOptional(),
                tollfree_countries: z
                  .string()
                  .meta({
                    description:
                      'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
              })
              .exactOptional(),
            plan_base: z
              .object({
                hosts: z
                  .int()
                  .meta({
                    description:
                      'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                  }),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
              })
              .meta({ description: 'Account base plan object.' }),
            plan_large_meeting: z
              .array(
                z
                  .object({
                    hosts: z
                      .int()
                      .meta({ description: 'Account plan number of hosts.' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Account plan object.' }),
              )
              .meta({ description: 'Additional large meeting Plans.' })
              .exactOptional(),
            plan_phone: z
              .object({
                plan_base: z
                  .object({
                    callout_countries: z
                      .string()
                      .meta({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional phone base plans.' })
                  .exactOptional(),
                plan_calling: z
                  .array(
                    z.object({
                      hosts: z.int().exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Additional phone calling plans.' })
                  .exactOptional(),
                plan_number: z
                  .array(
                    z.object({
                      hosts: z.int().exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Additional phone number plans.' })
                  .exactOptional(),
              })
              .meta({ description: 'Phone Plan Object' })
              .exactOptional(),
            plan_recording: z
              .string()
              .meta({ description: 'Additional cloud recording plan.' })
              .exactOptional(),
            plan_room_connector: z
              .object({
                hosts: z
                  .int()
                  .meta({ description: 'Account plan number of hosts.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Account plan object.' })
              .exactOptional(),
            plan_webinar: z
              .array(
                z
                  .object({
                    hosts: z
                      .int()
                      .meta({ description: 'Account plan number of hosts.' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Account plan object.' }),
              )
              .meta({ description: 'Additional webinar plans.' })
              .exactOptional(),
            plan_zoom_rooms: z
              .object({
                hosts: z
                  .int()
                  .meta({ description: 'Account plan number of hosts.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Account plan object.' })
              .exactOptional(),
          })
          .meta({ description: 'Account Plans object.' }),
      ),
    ),
    validator(
      'form',
      z.intersection(
        z.object({
          contact: z
            .object({
              address: z.string().meta({ description: "Billing Contact's address." }),
              apt: z
                .string()
                .meta({ description: "Billing Contact's apartment/suite." })
                .exactOptional(),
              city: z.string().meta({ description: "Billing Contact's city." }),
              country: z
                .string()
                .meta({
                  description:
                    "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                }),
              email: z.string().meta({ description: "Billing Contact's email address." }),
              first_name: z.string().meta({ description: "Billing Contact's first name." }),
              last_name: z.string().meta({ description: "Billing Contact's last name." }),
              phone_number: z.string().meta({ description: "Billing Contact's phone number." }),
              state: z.string().meta({ description: "Billing Contact's state." }),
              zip: z.string().meta({ description: "Billing Contact's zip/postal code." }),
            })
            .meta({ description: 'Billing Contact object.' })
            .exactOptional(),
        }),
        z
          .object({
            plan_audio: z
              .object({
                callout_countries: z
                  .string()
                  .meta({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  })
                  .exactOptional(),
                ddi_numbers: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Dedicated dial-In numbers.' })
                  .exactOptional(),
                premium_countries: z
                  .string()
                  .meta({
                    description:
                      'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                  })
                  .exactOptional(),
                tollfree_countries: z
                  .string()
                  .meta({
                    description:
                      'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
              })
              .exactOptional(),
            plan_base: z
              .object({
                hosts: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                  }),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
              })
              .meta({ description: 'Account base plan object.' }),
            plan_large_meeting: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .object({
                      hosts: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Account plan object.' }),
                ),
              )
              .meta({ description: 'Additional large meeting Plans.' })
              .exactOptional(),
            plan_phone: z
              .object({
                plan_base: z
                  .object({
                    callout_countries: z
                      .string()
                      .meta({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional phone base plans.' })
                  .exactOptional(),
                plan_calling: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        hosts: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'Additional phone calling plans.' })
                  .exactOptional(),
                plan_number: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        hosts: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'Additional phone number plans.' })
                  .exactOptional(),
              })
              .meta({ description: 'Phone Plan Object' })
              .exactOptional(),
            plan_recording: z
              .string()
              .meta({ description: 'Additional cloud recording plan.' })
              .exactOptional(),
            plan_room_connector: z
              .object({
                hosts: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Account plan number of hosts.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Account plan object.' })
              .exactOptional(),
            plan_webinar: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .object({
                      hosts: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .meta({ description: 'Account plan number of hosts.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Account plan object.' }),
                ),
              )
              .meta({ description: 'Additional webinar plans.' })
              .exactOptional(),
            plan_zoom_rooms: z
              .object({
                hosts: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Account plan number of hosts.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Account plan object.' })
              .exactOptional(),
          })
          .meta({ description: 'Account Plans object.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/plans/addons',
    describeRoute({
      description:
        "Update an additional plan for a sub account.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n<br>**Prerequisites:**<br>\n* Pro or a higher plan with master account enabled.\n* The sub account must be a paid account. The billing charges for the sub account must be paid by the master account.<br><br>\n\n**Scopes**: `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n\n ",
      operationId: 'accountPlanAddonUpdate',
      responses: {
        '200': {
          description:
            "**Error Code:** `200`<br>\nFree trial and VIP accounts can't update sub plans.<br>\nYou don’t have subscription for ({oldPlanCode}) yet.\n",
        },
        '204': {
          description: '**HTTP Status Code:** `204`<br>\nAdditional plan updated for the account.',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nPlan types do not match, oldPlanType: {oldPlanType} newPlanType: {newPlanType}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`\n<br>This sub account is on self pay mode.\n<br>Invalid Additional Plan Type: {newPlanCode}.\n<br>Cannot update Additional plan for a sub account under free plan.\n<br>Invalid plan type.\n<br>Account can’t buy this product.\n<br>Can not subscribe/update additional Audio Conferencing Pay As You Go Plan for a sub account whose base plan is not Business/Education plan.<br>\nMaster accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.<br>\n**Error Code:** `3261`<br>\nFailed to change sub plan of account:{accountId}.<br>\nMust subscribe to a major plan first.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.<br>\n**Error Code:** `3200`<br>\nCannot find Zuora subscription for account:{subAccountId}.\n',
        },
      },
      summary: 'Update an additional plan',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z
        .object({
          hosts: z.int().meta({ description: 'Number of hosts for this plan.' }),
          type: z
            .string()
            .meta({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
        })
        .meta({ description: 'Account plan object.' }),
    ),
    validator(
      'form',
      z
        .object({
          hosts: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of hosts for this plan.' }),
          type: z
            .string()
            .meta({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
        })
        .meta({ description: 'Account plan object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/plans/addons',
    describeRoute({
      description:
        "Subscribe a sub account to a Zoom addon plan. This API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n<br>**Prerequisites:**<br>\n* Pro or a higher plan with master account option enabled.\n* The sub account must be a paid account. The billing charges for the sub account must be paid by its master account.<br><br>\n\n**Scopes**: `billing:master`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n",
      operationId: 'accountPlanAddonCreate',
      responses: {
        '201': { description: 'Account plans updated.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br> \nThis sub account is on self pay mode.<br>\nCannot update Additional plan for a sub account under free plan.<br>\nAdditional Zoom Rooms plan cannot be added to a sub account that already has a Zoom Rooms base plan.<br>\nThis sub account already has the additional plan: {planCode}.<br>\nMaster accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br> \nUser does not exist.<br>\n**Error Code:** `2001`<br> \nAccount does not exist: {subAccountId}.\n',
        },
      },
      summary: 'Subscribe additional plan',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.xor([
        z
          .object({
            hosts: z.int().meta({ description: 'Number of hosts for this plan.' }),
            type: z
              .string()
              .meta({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
          })
          .meta({ description: 'Account plan object.' }),
        z
          .object({
            plan_details: z
              .object({
                plan_base: z
                  .object({
                    callout_countries: z
                      .string()
                      .meta({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional phone base plans.' })
                  .exactOptional(),
                plan_calling: z
                  .array(
                    z.object({
                      hosts: z.int().exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Additional phone calling plans.' })
                  .exactOptional(),
                plan_number: z
                  .array(
                    z.object({
                      hosts: z.int().exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Additional phone number plans.' })
                  .exactOptional(),
              })
              .meta({ description: 'Phone Plan Object' }),
            type: z.string().meta({ description: 'Zoom Phone Plan `plan_phone`' }),
          })
          .meta({ description: 'Zoom Phone Plan Object' }),
      ]),
    ),
    validator(
      'form',
      z.union([
        z
          .object({
            hosts: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of hosts for this plan.' }),
            type: z
              .string()
              .meta({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
          })
          .meta({ description: 'Account plan object.' }),
        z
          .object({
            plan_details: z
              .object({
                plan_base: z
                  .object({
                    callout_countries: z
                      .string()
                      .meta({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional phone base plans.' })
                  .exactOptional(),
                plan_calling: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        hosts: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'Additional phone calling plans.' })
                  .exactOptional(),
                plan_number: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        hosts: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'Additional phone number plans.' })
                  .exactOptional(),
              })
              .meta({ description: 'Phone Plan Object' }),
            type: z.string().meta({ description: 'Zoom Phone Plan `plan_phone`' }),
          })
          .meta({ description: 'Zoom Phone Plan Object' }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/plans/addons/status',
    describeRoute({
      description:
        "[Cancel additional plan](https://support.zoom.us/hc/en-us/articles/203634215-How-Do-I-Cancel-My-Subscription-) of a sub account. The cancellation does not provide refund for the current subscription. The service remains active for the current session.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n\n**Prerequisites:**<br>\n* Pro or a higher plan with master account option enabled.\n* The sub account must be a paid account.<br>\n**Scope:** `billing:master`<br>\n ",
      operationId: 'accountPlanAddonCancel',
      responses: {
        '200': {
          description:
            "**Error Code:** `200`<br>\nYou cannot cancel plan for a sub account that is under a free plan.<br>\nYou cannot perform this action because you do not have a Zoom Phone subscription for this account.<br>\nFree trial and VIP accounts can not cancel plans of a sub account. Contact the Zoom Support team for details.<br>\nYou don't have a plan subscription for ({planCode}) yet..",
        },
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nPlan cancelled successfully. ',
        },
        '300': { description: '**Error Code:** `300`<br>\nPlan type is required.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br> \n**Error Code:** `2100`<br>\nThis sub account is on self pay mode.<br>\nYou cannot make cancellation requests for a bundle plan. Contact the Zoom Support team for details.<br>\nMaster accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br>\nUser does not exist.<br>\n**Error Code:** `2001`<br> \nAccount does not exist: {subAccountId}.\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Cancel additional plans',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z
        .object({
          action: z
            .literal('cancel')
            .meta({
              description:
                'The action that needs to be taken for this sub account. Value must be set to "cancel".',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({ description: 'Additional comments about the cancellation decision.' })
            .exactOptional(),
          reason: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
            ])
            .meta({
              description:
                'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
            })
            .exactOptional(),
        })
        .meta({ description: 'Account plan object' }),
    ),
    validator(
      'form',
      z
        .object({
          action: z
            .literal('cancel')
            .meta({
              description:
                'The action that needs to be taken for this sub account. Value must be set to "cancel".',
            })
            .exactOptional(),
          comment: z
            .string()
            .meta({ description: 'Additional comments about the cancellation decision.' })
            .exactOptional(),
          reason: z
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
              ]),
            )
            .meta({
              description:
                'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
            })
            .exactOptional(),
        })
        .meta({ description: 'Account plan object' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/plans/base',
    describeRoute({
      description:
        "Update a base plan of a sub account. \n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n**Scopes:** `billing:master`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* The sub account must have a Pro or a higher plan.\n ",
      operationId: 'accountPlanBaseUpdate',
      responses: {
        '200': {
          description:
            "**Error Code:** `200`\nFree trial and VIP account can't update sub plan.<br>\nYou do not have a subscription yet.<br>\n\n",
        },
        '204': { description: '**HTTPS Status Code:** `204`<br>\nBase plan updated.' },
        '300': {
          description:
            '**Error Code:** `300`<br>\nInsufficient number of hosts for business plan type.<br>\nInsufficient number of hosts for education plan type.<br>\nPlan types do not match, oldPlanType: {oldPlanType} newPlanType: {newPlanType}.<br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br> \nThis sub account is on self pay mode.<br>\nCannot makes updates when account is subscribed to a bundle plan.<br>\nThis account is not under a free trial plan.<br>\nThe account currently has {0} paid users, you should change the user type to basic and reduce the number of paid users before performing this action.<br>\nMaster accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br>\nUser does not exist.\n**Error Code:** `2001`<br>\nAccount does not exist: {subAccountId}.',
        },
      },
      summary: 'Update a base plan',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z
        .object({
          hosts: z
            .int()
            .meta({
              description:
                'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
            }),
          type: z
            .string()
            .meta({
              description:
                'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
        })
        .meta({ description: 'Account base plan object.' }),
    ),
    validator(
      'form',
      z
        .object({
          hosts: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
            }),
          type: z
            .string()
            .meta({
              description:
                'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
        })
        .meta({ description: 'Account base plan object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/plans/base/status',
    describeRoute({
      description:
        "[Cancel a base plan](https://support.zoom.us/hc/en-us/articles/203634215-How-Do-I-Cancel-My-Subscription-) for a sub account.\n\nThis API can only be used by master accounts that pay all billiing charges of their associated Pro or higher sub accounts. Zoom allows only [approved partners](https://marketplace.zoom.us/docs/api-reference/master-account-apis) to use master APIs and manage sub accounts' subscriptions. Email the partner programs team at **partner-success@zoom.us** for more details.<br><br>\n\n**Scopes**: `billing:master`<br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* The sub account must have a Pro or a higher plan.\n ",
      operationId: 'accountPlanBaseDelete',
      responses: {
        '200': {
          description:
            "**Error Code:** `200`<br>\nCannot cancel plan for a sub account which is under free plan.<br>\nYou don’t have a major subscription yet.<br>\nYou should first cancel all additional subscriptions.<br>\nFree trial and VIP accounts can not cancel plans of a sub account. Contact the Zoom Support team for details.<br>\nYou don't have a plan subscription for ({planCode}) yet.",
        },
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/xml': { schema: resolver(z.object({})) },
          },
          description: '**HTTP Status Code:** `204`<br>\nPlan cancelled successfully. ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `2100`<br>\nThis sub account is paid by self.<br>\nYou cannot make cancellation requests for a bundle plan. Contact the Zoom Support team for details.<br>\nMaster accounts with bulk licenses cannot provision, update, or cancel plans for sub accounts using APIs, please use the billing portal or contact Support.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br>User does not exist. <br>\n**Error Code:** `2001`<br>This account does not exist or does not belong to this master account.\n\n\n',
        },
      },
      summary: 'Cancel a base plan',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        action: z
          .string()
          .meta({
            description:
              'The action that needs to be taken for this sub account. Value must be set to "cancel".',
          }),
        comment: z
          .string()
          .meta({ description: 'Additional comments about the cancellation decision.' })
          .exactOptional(),
        reason: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
          ])
          .meta({
            description:
              'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        action: z
          .string()
          .meta({
            description:
              'The action that needs to be taken for this sub account. Value must be set to "cancel".',
          }),
        comment: z
          .string()
          .meta({ description: 'Additional comments about the cancellation decision.' })
          .exactOptional(),
        reason: z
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
            ]),
          )
          .meta({
            description:
              'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/plans/usage',
    describeRoute({
      description:
        'Get information on usage of [plans](https://marketplace.zoom.us/docs/api-reference/other-references/plans) of an account. This API supports regular accounts as well as master and sub accounts. To get plan usage of a regular account, use the `account:read:admin` scope and provide “me” as the value of the  `accountId` path parameter.To get plan usage of a master account, provide the keyword "me" as the value of the `accountId` path parameter and use the `billing:master` scope. To get plan usage of a sub account, provide the actual account Id of the sub account as the value of the `accountId` path parameter and use the `billing:master` scope. \n\n**Prerequisite**:<br>\nAccount type: master account on a paid Pro, Business or Enterprise plan.<br>\n**Scope:** `billing:master` for master and sub accounts. `account:read:admin` for regular Zoom accounts.<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'getPlanUsage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    plan_base: { hosts: 2, type: 'monthly', usage: 1 },
                    plan_large_meeting: [{ hosts: 1, type: 'large500_monthly', usage: 1 }],
                    plan_recording: {
                      free_storage: '3 GB',
                      free_storage_usage: '0',
                      plan_storage: '0',
                      plan_storage_exceed: '0',
                      plan_storage_usage: '0',
                    },
                    plan_webinar: [{ hosts: 1, type: 'webinar100_monthly', usage: 1 }],
                    plan_zoom_rooms: { hosts: 1, type: 'zroom_monthly', usage: 0 },
                  },
                },
              },
              schema: resolver(
                z.object({
                  plan_base: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'Number of hosts under the base plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Type of the base plan. ' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'Total number of usage of this plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The base plan subscribed for the sub account.' })
                    .exactOptional(),
                  plan_large_meeting: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'Number of hosts in this plan. ' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Large meeting Plan Type' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'Number of usages for this account plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Large Meeting Plan' })
                    .exactOptional(),
                  plan_recording: z
                    .object({
                      free_storage: z
                        .string()
                        .meta({ description: 'Recording free storage.' })
                        .exactOptional(),
                      free_storage_usage: z
                        .string()
                        .meta({ description: 'Amount of free storage used.' })
                        .exactOptional(),
                      plan_storage: z
                        .string()
                        .meta({ description: 'Recording plan storage.' })
                        .exactOptional(),
                      plan_storage_exceed: z.string().exactOptional(),
                      plan_storage_usage: z
                        .string()
                        .meta({ description: 'Recording storage usage.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Recording plan type.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Recording Plan' })
                    .exactOptional(),
                  plan_united: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Number of licenses purchased.' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Name of the plan.' }).exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
                        })
                        .exactOptional(),
                      usage: z
                        .int()
                        .meta({ description: 'Number of licenses that are already being used.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: '[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                    })
                    .exactOptional(),
                  plan_webinar: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'The number of hosts in this plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'The type of Webinar plan for the account.' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'The total number of plan usage.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Webinar Plan' })
                    .exactOptional(),
                  plan_zoom_rooms: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'The number of hosts in this plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'THe plan type for Zoom room plan.' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'The total number of usage for this plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Zoom Rooms Plan' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  plan_base: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'Number of hosts under the base plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Type of the base plan. ' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'Total number of usage of this plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The base plan subscribed for the sub account.' })
                    .exactOptional(),
                  plan_large_meeting: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'Number of hosts in this plan. ' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Large meeting Plan Type' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'Number of usages for this account plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Large Meeting Plan' })
                    .exactOptional(),
                  plan_recording: z
                    .object({
                      free_storage: z
                        .string()
                        .meta({ description: 'Recording free storage.' })
                        .exactOptional(),
                      free_storage_usage: z
                        .string()
                        .meta({ description: 'Amount of free storage used.' })
                        .exactOptional(),
                      plan_storage: z
                        .string()
                        .meta({ description: 'Recording plan storage.' })
                        .exactOptional(),
                      plan_storage_exceed: z.string().exactOptional(),
                      plan_storage_usage: z
                        .string()
                        .meta({ description: 'Recording storage usage.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Recording plan type.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Recording Plan' })
                    .exactOptional(),
                  plan_united: z
                    .object({
                      hosts: z
                        .int()
                        .meta({ description: 'Number of licenses purchased.' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Name of the plan.' }).exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
                        })
                        .exactOptional(),
                      usage: z
                        .int()
                        .meta({ description: 'Number of licenses that are already being used.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: '[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                    })
                    .exactOptional(),
                  plan_webinar: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'The number of hosts in this plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'The type of Webinar plan for the account.' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'The total number of plan usage.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Webinar Plan' })
                    .exactOptional(),
                  plan_zoom_rooms: z
                    .array(
                      z.object({
                        hosts: z
                          .int()
                          .meta({ description: 'The number of hosts in this plan.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'THe plan type for Zoom room plan.' })
                          .exactOptional(),
                        usage: z
                          .int()
                          .meta({ description: 'The total number of usage for this plan.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Zoom Rooms Plan' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nPlan Usage returned.<br>',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n**Error Code:** `200` <br>\nOnly available for paid account.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get plan usage',
      tags: ['Billing'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/recordings',
    describeRoute({
      description:
        'List [Cloud Recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) available on an Account.\n\n> To access a password protected cloud recording, add an "access_token" parameter to the download URL and provide [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) as the value of the "access_token".\n<br>\n**Prerequisites**:<br>\n* A Pro or a higher paid plan with Cloud Recording option enabled.<br>\n**Scopes**: `recording:read:admin` or `account:read:admin`\n\nIf the scope `recording:read:admin` is used, the Account ID of the Account must be provided in the `accountId` path parameter to list recordings that belong to the Account. This scope only works for sub accounts. \n\nTo list recordings of a master account, the scope must be `account:read:admin` and the value of `accountId` should be `me`.<br>  **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n',
      operationId: 'getAccountCloudRecording',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-19',
                    meetings: [
                      {
                        account_id: 'lq8QK_AAAAAAAAA',
                        duration: 2,
                        host_email: 'thehostemail@somemail.com',
                        host_id: 'uLoABCDEF_qQGIsQ',
                        id: 101010101,
                        recording_count: 3,
                        recording_files: [
                          {
                            download_url: 'https://zoom.us/recording/download/abcdEFgkkkkk',
                            file_size: 26966,
                            file_type: 'M4A',
                            id: '2f6bbbb-0fd7-4691-af13-aaaaaa',
                            meeting_id: 'i9zq0MR8S/abcdef==',
                            play_url: 'https://zoomdev.us/recording/play/abcdEFgkkkkk',
                            recording_end: '2019-08-20T00:53:16Z',
                            recording_start: '2019-08-20T00:51:54Z',
                            recording_type: 'audio_only',
                            status: 'completed',
                          },
                          {
                            download_url:
                              'https://zoom.us/recording/download/JolGd4kUpBEo44Q31BVEXrGeCdbT4-MOAAAAA',
                            file_size: 37,
                            file_type: 'CHAT',
                            id: '39362666-0fd7-4691-af13-aaaaaa',
                            meeting_id: 'i9zq0MR8S/abcdef==',
                            play_url:
                              'https://zoom.us/recording/play/UpBEo44Q31BVEXrGeCdbT4-MOAAAAAAA',
                            recording_end: '2019-08-20T00:53:16Z',
                            recording_start: '2019-08-20T00:51:54Z',
                            recording_type: 'chat_file',
                            status: 'completed',
                          },
                          {
                            download_url:
                              'https://zoom.us/recording/download/5Y2YnU-56ZY4lEA5AAAABBBBBCCCCCDDDDD',
                            file_size: 101679,
                            file_type: 'MP4',
                            id: 'K809nk-014djkfsgf-00a98c13ec783',
                            meeting_id: 'i9zq0MR8S/abcdef==',
                            play_url:
                              'https://zoom.us/recording/play/5Y2YnU-56ZY4lEA5AAAABBBBBCCCCCDDDDD',
                            recording_end: '2019-08-20T00:53:16Z',
                            recording_start: '2019-08-20T00:51:54Z',
                            recording_type: 'shared_screen_with_speaker_view',
                            status: 'completed',
                          },
                        ],
                        share_url: 'https://zoom.us/recording/share/SBDDBJKsbjdAAAAA',
                        start_time: '2019-08-20T00:52:13Z',
                        timezone: 'America/Los_Angeles',
                        topic: 'MyTestMeeting',
                        total_size: 128682,
                        type: 2,
                        uuid: 'i9zq0MR8S/abcdef==',
                      },
                    ],
                    next_page_token: '',
                    page_size: 30,
                    to: '2019-08-20',
                  },
                },
              },
              schema: resolver(
                z.object({
                  from: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
                    })
                    .exactOptional(),
                  meetings: z
                    .array(
                      z.object({
                        duration: z
                          .int()
                          .meta({ description: 'The scheduled duration of the meeting.' })
                          .exactOptional(),
                        host_id: z
                          .string()
                          .meta({
                            description:
                              'User ID of the user who is set as the host of the meeting.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
                          })
                          .exactOptional(),
                        recording_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of recordings retrieved from the account.',
                          })
                          .exactOptional(),
                        recording_files: z
                          .array(
                            z.object({
                              download_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which the recording can be downloaded',
                                })
                                .exactOptional(),
                              file_size: z
                                .number()
                                .meta({ description: 'The size of the recording file in bytes.' })
                                .exactOptional(),
                              file_type: z
                                .enum(['MP4', 'M4A', 'CHAT', 'TRANSCRIPT', 'CC', 'CSV', 'TB'])
                                .meta({
                                  description:
                                    'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                })
                                .exactOptional(),
                              id: z
                                .string()
                                .meta({
                                  description: 'Recording ID. Identifier for the recording.',
                                })
                                .exactOptional(),
                              meeting_id: z
                                .string()
                                .meta({
                                  description:
                                    'Universally unique identifier of the meeting instance that was being recorded.',
                                })
                                .exactOptional(),
                              play_url: z
                                .string()
                                .meta({
                                  description: 'The URL using which recording can be played.',
                                })
                                .exactOptional(),
                              recording_end: z
                                .string()
                                .meta({
                                  description: 'The date and time at which the recording ended.',
                                })
                                .exactOptional(),
                              recording_start: z
                                .string()
                                .meta({
                                  description: 'The date and time at which the recording started.',
                                })
                                .exactOptional(),
                              recording_type: z
                                .enum([
                                  'shared_screen_with_speaker_view(CC)',
                                  'shared_screen_with_speaker_view',
                                  'shared_screen_with_gallery_view',
                                  'active_speaker',
                                  'gallery_view',
                                  'shared_screen',
                                  'audio_only',
                                  'audio_transcript',
                                  'chat_file',
                                  'poll',
                                  'host_video',
                                  'closed_caption',
                                  'timeline',
                                  'thumbnail',
                                ])
                                .meta({
                                  description:
                                    'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                                })
                                .exactOptional(),
                              status: z
                                .enum(['completed', 'processing'])
                                .meta({
                                  description:
                                    'The status of the recording, either `completed` or `processing`. ',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Recording files object' })
                          .exactOptional(),
                        start_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'The date and time at which the meeting started.' })
                          .exactOptional(),
                        topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                        total_size: z
                          .int()
                          .meta({ description: 'The total size of the meeting in bytes.' })
                          .exactOptional(),
                        uuid: z
                          .string()
                          .meta({
                            description:
                              'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Meetings Object' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  to: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description:
                        'Total number of records found for this request across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  from: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
                    })
                    .exactOptional(),
                  meetings: z
                    .array(
                      z.object({
                        duration: z
                          .int()
                          .meta({ description: 'The scheduled duration of the meeting.' })
                          .exactOptional(),
                        host_id: z
                          .string()
                          .meta({
                            description:
                              'User ID of the user who is set as the host of the meeting.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
                          })
                          .exactOptional(),
                        recording_count: z
                          .int()
                          .meta({
                            description:
                              'The total number of recordings retrieved from the account.',
                          })
                          .exactOptional(),
                        recording_files: z
                          .array(
                            z.object({
                              download_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which the recording can be downloaded',
                                })
                                .exactOptional(),
                              file_size: z
                                .number()
                                .meta({ description: 'The size of the recording file in bytes.' })
                                .exactOptional(),
                              file_type: z
                                .enum(['MP4', 'M4A', 'CHAT', 'TRANSCRIPT', 'CC', 'CSV', 'TB'])
                                .meta({
                                  description:
                                    'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                })
                                .exactOptional(),
                              id: z
                                .string()
                                .meta({
                                  description: 'Recording ID. Identifier for the recording.',
                                })
                                .exactOptional(),
                              meeting_id: z
                                .string()
                                .meta({
                                  description:
                                    'Universally unique identifier of the meeting instance that was being recorded.',
                                })
                                .exactOptional(),
                              play_url: z
                                .string()
                                .meta({
                                  description: 'The URL using which recording can be played.',
                                })
                                .exactOptional(),
                              recording_end: z
                                .string()
                                .meta({
                                  description: 'The date and time at which the recording ended.',
                                })
                                .exactOptional(),
                              recording_start: z
                                .string()
                                .meta({
                                  description: 'The date and time at which the recording started.',
                                })
                                .exactOptional(),
                              recording_type: z
                                .enum([
                                  'shared_screen_with_speaker_view(CC)',
                                  'shared_screen_with_speaker_view',
                                  'shared_screen_with_gallery_view',
                                  'active_speaker',
                                  'gallery_view',
                                  'shared_screen',
                                  'audio_only',
                                  'audio_transcript',
                                  'chat_file',
                                  'poll',
                                  'host_video',
                                  'closed_caption',
                                  'timeline',
                                  'thumbnail',
                                ])
                                .meta({
                                  description:
                                    'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                                })
                                .exactOptional(),
                              status: z
                                .enum(['completed', 'processing'])
                                .meta({
                                  description:
                                    'The status of the recording, either `completed` or `processing`. ',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Recording files object' })
                          .exactOptional(),
                        start_time: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'The date and time at which the meeting started.' })
                          .exactOptional(),
                        topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                        total_size: z
                          .int()
                          .meta({ description: 'The total size of the meeting in bytes.' })
                          .exactOptional(),
                        uuid: z
                          .string()
                          .meta({
                            description:
                              'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Meetings Object' })
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({
                      description: 'The number of records returned within a single API call.',
                    })
                    .exactOptional(),
                  to: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description:
                        'Total number of records found for this request across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**Response Error Code:** `200` <br>\nOnly available for Paid account.\n\n**HTTP Status Code:** `200` <br>\nRecording(s) listed successfully.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `400` <br>\nAccount not found.\n\n**Response Error Code:** `2001`<br>\nThis account does not exist or does not belong to you: {accountId}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List recordings of an account',
      tags: ['Cloud Recording'],
    }),
    validator('param', z.object({ accountId: z.string() })),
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
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/settings',
    describeRoute({
      description:
        'Get the settings of an account.<br>\nTo get the settings of a master account, use `me` as the value for the `accountId` path parameter.<br><br>\n **Prerequisites**:\n * The account must be a paid account.<br>\n**Scopes**: `account:read:admin`\n<br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'accountSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email_notification: {
                      alternative_host_reminder: 'boolean',
                      cancel_meeting_reminder: 'boolean',
                      cloud_recording_avaliable_reminder: 'boolean',
                      jbh_reminder: 'boolean',
                      low_host_count_reminder: 'boolean',
                      schedule_for_reminder: 'boolean',
                    },
                    feature: { meeting_capacity: 'integer' },
                    in_meeting: {
                      alert_guest_join: 'boolean',
                      allow_show_zoom_windows: 'boolean',
                      annotation: 'boolean',
                      anonymous_question_answer: 'boolean',
                      attendee_on_hold: 'boolean',
                      auto_answer: 'boolean',
                      auto_saving_chat: 'boolean',
                      breakout_room: 'boolean',
                      chat: 'boolean',
                      closed_caption: 'boolean',
                      co_host: 'boolean',
                      dscp_audio: 'integer',
                      dscp_marking: 'boolean',
                      dscp_video: 'integer',
                      e2e_encryption: 'boolean',
                      entry_exit_chime: 'string',
                      far_end_camera_control: 'boolean',
                      feedback: 'boolean',
                      group_hd: 'boolean',
                      original_audio: 'boolean',
                      p2p_connetion: 'boolean',
                      p2p_ports: 'boolean',
                      polling: 'boolean',
                      ports_range: 'string',
                      post_meeting_feedback: 'boolean',
                      private_chat: 'boolean',
                      record_play_own_voice: 'boolean',
                      remote_control: 'boolean',
                      screen_sharing: 'boolean',
                      sending_default_email_invites: 'boolean',
                      show_meeting_control_toolbar: 'boolean',
                      stereo_audio: 'boolean',
                      use_html_format_email: 'boolean',
                      virtual_background: 'boolean',
                      watermark: 'boolean',
                      webinar_question_answer: 'boolean',
                      whiteboard: 'boolean',
                    },
                    integration: {
                      box: 'boolean',
                      dropbox: 'boolean',
                      google_calendar: 'boolean',
                      google_drive: 'boolean',
                      kubi: 'boolean',
                      microsoft_one_drive: 'boolean',
                    },
                    recording: {
                      account_user_access_recording: 'boolean',
                      auto_delete_cmr: 'boolean',
                      auto_delete_cmr_days: 'integer',
                      auto_recording: 'string',
                      cloud_recording: 'boolean',
                      cloud_recording_download: 'boolean',
                      cloud_recording_download_host: 'boolean',
                      local_recording: 'boolean',
                      record_audio_file: 'boolean',
                      record_gallery_view: 'boolean',
                      record_speaker_view: 'boolean',
                      recording_audio_transcript: 'boolean',
                      save_chat_text: 'boolean',
                      show_timestamp: 'boolean',
                    },
                    schedule_meeting: {
                      audio_type: 'string',
                      enforce_login: 'boolean',
                      enforce_login_domains: 'string',
                      enforce_login_with_domains: 'boolean',
                      force_pmi_jbh_password: 'boolean',
                      host_video: 'boolean',
                      join_before_host: 'boolean',
                      not_store_meeting_topic: 'boolean',
                      participant_video: 'boolean',
                      require_password_for_instant_meetings: 'boolean',
                      require_password_for_pmi_meetings: 'string',
                      require_password_for_scheduled_meetings: 'boolean',
                      require_password_for_scheduling_new_meetings: 'boolean',
                      use_pmi_for_instant_meetings: 'boolean',
                      use_pmi_for_scheduled_meetings: 'boolean',
                    },
                    security: {
                      admin_change_name_pic: 'boolean',
                      hide_billing_info: 'boolean',
                      import_photos_from_devices: 'boolean',
                    },
                    telephony: { audio_conference_info: 'string', third_party_audio: 'boolean' },
                    tsp: {
                      call_out: 'boolean',
                      call_out_countries: ['string'],
                      display_toll_free_numbers: 'boolean',
                      show_international_numbers_link: 'boolean',
                    },
                    zoom_rooms: {
                      auto_start_stop_scheduled_meetings: 'boolean',
                      cmr_for_instant_meeting: 'boolean',
                      force_private_meeting: 'boolean',
                      hide_host_information: 'boolean',
                      list_meetings_with_calendar: 'boolean',
                      start_airplay_manually: 'boolean',
                      ultrasonic: 'boolean',
                      upcoming_meeting_alert: 'boolean',
                      weekly_system_restart: 'boolean',
                      zr_post_meeting_feedback: 'boolean',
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
                          .meta({
                            description:
                              'Notify when an alternative host is set or removed from a meeting.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host and participants when a meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_avaliable_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        low_host_count_reminder: z
                          .boolean()
                          .meta({ description: 'Notify user when host licenses are running low.' })
                          .exactOptional(),
                        schedule_for_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Notification.' })
                      .exactOptional(),
                    feature: z
                      .object({
                        meeting_capacity: z
                          .int()
                          .meta({
                            description:
                              'Set the maximum number of participants a host can have in a single meeting.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Feature.' })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description: 'Identify guest participants in a meeting or webinar.',
                          })
                          .exactOptional(),
                        allow_live_streaming: z
                          .boolean()
                          .meta({ description: 'Allow live streaming.' })
                          .exactOptional(),
                        allow_participants_to_rename: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({
                            description: 'Show the Zoom desktop application when sharing screens. ',
                          })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        anonymous_question_answer: z
                          .boolean()
                          .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                          })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a message that is visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({ description: 'Allow the host to add co-hosts.' })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        custom_live_streaming_service: z
                          .boolean()
                          .meta({ description: 'Custom live streaming.' })
                          .exactOptional(),
                        custom_service_instructions: z
                          .string()
                          .meta({ description: 'Custom service instructions.' })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('EU'),
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        dscp_audio: z
                          .int()
                          .min(1)
                          .max(63)
                          .meta({ description: 'DSCP audio.' })
                          .exactOptional(),
                        dscp_marking: z
                          .boolean()
                          .meta({ description: 'DSCP marking.' })
                          .exactOptional(),
                        dscp_video: z
                          .int()
                          .min(1)
                          .max(63)
                          .meta({ description: 'DSCP video.' })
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
                          .meta({
                            description:
                              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                          })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of your camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                          })
                          .exactOptional(),
                        meeting_reactions: z
                          .boolean()
                          .meta({
                            description:
                              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to select original sound in their client settings.',
                          })
                          .exactOptional(),
                        p2p_connetion: z
                          .boolean()
                          .meta({
                            description:
                              'Peer to peer connection while only two people are in a meeting.',
                          })
                          .exactOptional(),
                        p2p_ports: z
                          .boolean()
                          .meta({ description: 'Peer to peer listening ports range.' })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({ description: 'Add "Polls" to the meeting controls.' })
                          .exactOptional(),
                        ports_range: z
                          .string()
                          .default('')
                          .meta({
                            description:
                              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Display a thumbs up or down survey at the end of each meeting.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow a meeting participant to send a private message to another participant.',
                          })
                          .exactOptional(),
                        record_play_own_voice: z
                          .boolean()
                          .meta({ description: 'Record and play their own voice.' })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({ description: 'Allow users to request remote control.' })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({ description: 'Allow screen sharing.' })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description: 'Only show the default email when sending email invites.',
                          })
                          .exactOptional(),
                        show_a_join_from_your_browser_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show the meeting control toolbar.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to select stereo audio in their client settings.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                          })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow users to upload custom backgrounds.' })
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
                        watermark: z
                          .boolean()
                          .meta({ description: 'Add a watermark when viewing a shared screen.' })
                          .exactOptional(),
                        webinar_question_answer: z
                          .boolean()
                          .meta({ description: 'Allow a Q&A in a webinar.' })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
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
                          .meta({ description: 'Workplace by facebook.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: In Meeting.' })
                      .exactOptional(),
                    integration: z
                      .object({
                        box: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Box account.',
                          })
                          .exactOptional(),
                        dropbox: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                          })
                          .exactOptional(),
                        google_calendar: z
                          .boolean()
                          .meta({
                            description: 'Enable meetings to be scheduled using Google Calendar.',
                          })
                          .exactOptional(),
                        google_drive: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                          })
                          .exactOptional(),
                        kubi: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to control a connected Kubi device from within a Zoom meeting.',
                          })
                          .exactOptional(),
                        microsoft_one_drive: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Integration.' })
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
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                          })
                          .exactOptional(),
                        allow_recovery_deleted_cloud_recordings: z
                          .boolean()
                          .meta({
                            description:
                              'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                          })
                          .exactOptional(),
                        archive: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable the archiving feature.' })
                              .exactOptional(),
                            settings: z
                              .object({
                                audio_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar audio in the archive.',
                                  })
                                  .exactOptional(),
                                cc_transcript_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include closed caption or transcript in the archive.',
                                  })
                                  .exactOptional(),
                                chat_file: z
                                  .boolean()
                                  .meta({ description: 'Include in-meeting chat in the archive.' })
                                  .exactOptional(),
                                chat_with_sender_email: z
                                  .boolean()
                                  .meta({
                                    description: 'Include user email in in-meeting chat file.',
                                  })
                                  .exactOptional(),
                                video_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar video in the archive.',
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3)])
                              .meta({
                                description:
                                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_delete_cmr_days: z
                          .int()
                          .meta({
                            description:
                              "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                          })
                          .exactOptional(),
                        auto_recording: z
                          .enum(['local', 'cloud', 'none'])
                          .meta({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description: 'Allow hosts to record and save the meeting in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({ description: 'Cloud recording downloads.' })
                          .exactOptional(),
                        cloud_recording_download_host: z
                          .boolean()
                          .meta({ description: 'Only the host can download cloud recordings.' })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting using a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                          })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .meta({ description: 'Record the gallery view with a shared screen.' })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .meta({ description: 'Record the active speaker with a shared screen.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                          })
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
                                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .max(10)
                              .meta({ description: 'Minimum required length for the password.' })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain only numeric characters.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                          })
                          .exactOptional(),
                        required_password_for_existing_cloud_recordings: z
                          .boolean()
                          .meta({
                            description: 'Require a passcode to access existing cloud recordings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .meta({ description: 'Save the chat text from the meeting.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .meta({ description: 'Add a timestamp to the recording.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Recording.' })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .enum(['both', 'telephony', 'voip', 'thirdParty'])
                          .default('both')
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                          })
                          .exactOptional(),
                        enforce_login: z
                          .boolean()
                          .meta({
                            description: 'Only Zoom users who are signed in can join meetings.',
                          })
                          .exactOptional(),
                        enforce_login_domains: z
                          .string()
                          .meta({
                            description:
                              'Only signed in users with a specified domain can join the meeting. ',
                          })
                          .exactOptional(),
                        enforce_login_with_domains: z
                          .boolean()
                          .meta({
                            description:
                              'Only signed in users with a specific domain can join meetings.',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for Personal Meetings if attendees can join before host.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with the host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives.',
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
                                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar password needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided password is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        not_store_meeting_topic: z
                          .boolean()
                          .meta({
                            description: 'Always display "Zoom Meeting" as the meeting topic.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({
                            description:
                              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                          })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['jbh_only', 'all', 'none'])
                          .meta({
                            description:
                              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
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
                      .meta({ description: 'Account Settings: Schedule Meeting.' })
                      .exactOptional(),
                    security: z
                      .object({
                        admin_change_name_pic: z
                          .boolean()
                          .meta({
                            description:
                              "Only account administrators can change a user's username and picture.",
                          })
                          .exactOptional(),
                        hide_billing_info: z
                          .boolean()
                          .meta({ description: 'Hide billing information.' })
                          .exactOptional(),
                        import_photos_from_devices: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to import photos from a photo library on a  device.',
                          })
                          .exactOptional(),
                        password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .int()
                              .meta({
                                description:
                                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                              })
                              .exactOptional(),
                            minimum_password_length: z
                              .int()
                              .min(8)
                              .max(14)
                              .meta({
                                description:
                                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                          })
                          .exactOptional(),
                        sign_again_period_for_inactivity_on_client: z
                          .int()
                          .meta({
                            description:
                              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                          })
                          .exactOptional(),
                        sign_again_period_for_inactivity_on_web: z
                          .int()
                          .meta({
                            description:
                              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth: z
                          .enum(['all', 'group', 'role', 'none'])
                          .meta({
                            description:
                              'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth_groups: z
                          .array(z.string())
                          .meta({
                            description:
                              'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth_roles: z
                          .array(z.string())
                          .meta({
                            description:
                              'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z
                          .string()
                          .meta({ description: 'Third party audio conference info.' })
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
                          .meta({
                            description:
                              'Users can join the meeting using the existing third party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Telephony.' })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
                        call_out_countries: z
                          .array(z.any())
                          .meta({ description: 'Call Out Countries/Regions' })
                          .exactOptional(),
                        display_toll_free_numbers: z
                          .boolean()
                          .meta({ description: 'Display toll-free numbers' })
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
                    zoom_rooms: z
                      .object({
                        auto_start_stop_scheduled_meetings: z
                          .boolean()
                          .meta({ description: 'Automatic start and stop for scheduled meetings.' })
                          .exactOptional(),
                        cmr_for_instant_meeting: z
                          .boolean()
                          .meta({ description: 'Cloud recording for instant meetings.' })
                          .exactOptional(),
                        force_private_meeting: z
                          .boolean()
                          .meta({ description: 'Shift all meetings to private.' })
                          .exactOptional(),
                        hide_host_information: z
                          .boolean()
                          .meta({ description: 'Hide host and meeting ID from private meetings.' })
                          .exactOptional(),
                        list_meetings_with_calendar: z
                          .boolean()
                          .meta({ description: 'Display meeting list with calendar integration.' })
                          .exactOptional(),
                        start_airplay_manually: z
                          .boolean()
                          .meta({ description: 'Start AirPlay service manually.' })
                          .exactOptional(),
                        ultrasonic: z
                          .boolean()
                          .meta({
                            description:
                              'Automatic direct sharing using an ultrasonic proximity signal.',
                          })
                          .exactOptional(),
                        upcoming_meeting_alert: z
                          .boolean()
                          .meta({ description: 'Upcoming meeting alert.' })
                          .exactOptional(),
                        weekly_system_restart: z
                          .boolean()
                          .meta({ description: 'Weekly system restart.' })
                          .exactOptional(),
                        zr_post_meeting_feedback: z
                          .boolean()
                          .meta({ description: 'Zoom Room post meeting feedback.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Zoom Rooms.' })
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
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z
                    .object({
                      admin_change_name_pic: z
                        .boolean()
                        .meta({
                          description:
                            "Only account administrators can change a user's username and picture.",
                        })
                        .exactOptional(),
                      hide_billing_info: z
                        .boolean()
                        .meta({ description: 'Hide billing information.' })
                        .exactOptional(),
                      import_photos_from_devices: z
                        .boolean()
                        .meta({
                          description:
                            'Allow users to import photos from a photo library on a  device.',
                        })
                        .exactOptional(),
                      password_requirement: z
                        .object({
                          consecutive_characters_length: z
                            .int()
                            .meta({
                              description:
                                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                            })
                            .exactOptional(),
                          have_special_character: z
                            .boolean()
                            .meta({
                              description:
                                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                            })
                            .exactOptional(),
                          minimum_password_length: z
                            .int()
                            .min(8)
                            .max(14)
                            .meta({
                              description:
                                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                            })
                            .exactOptional(),
                          weak_enhance_detection: z
                            .boolean()
                            .meta({
                              description:
                                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                        })
                        .exactOptional(),
                      sign_again_period_for_inactivity_on_client: z
                        .int()
                        .meta({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                        })
                        .exactOptional(),
                      sign_again_period_for_inactivity_on_web: z
                        .int()
                        .meta({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth: z
                        .enum(['all', 'group', 'role', 'none'])
                        .meta({
                          description:
                            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth_groups: z
                        .array(z.string())
                        .meta({
                          description:
                            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth_roles: z
                        .array(z.string())
                        .meta({
                          description:
                            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                    }),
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
                          .meta({
                            description:
                              'Notify when an alternative host is set or removed from a meeting.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host and participants when a meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_avaliable_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        low_host_count_reminder: z
                          .boolean()
                          .meta({ description: 'Notify user when host licenses are running low.' })
                          .exactOptional(),
                        schedule_for_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Notification.' })
                      .exactOptional(),
                    feature: z
                      .object({
                        meeting_capacity: z
                          .int()
                          .meta({
                            description:
                              'Set the maximum number of participants a host can have in a single meeting.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Feature.' })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description: 'Identify guest participants in a meeting or webinar.',
                          })
                          .exactOptional(),
                        allow_live_streaming: z
                          .boolean()
                          .meta({ description: 'Allow live streaming.' })
                          .exactOptional(),
                        allow_participants_to_rename: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({
                            description: 'Show the Zoom desktop application when sharing screens. ',
                          })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        anonymous_question_answer: z
                          .boolean()
                          .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                          })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a message that is visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({ description: 'Allow the host to add co-hosts.' })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        custom_live_streaming_service: z
                          .boolean()
                          .meta({ description: 'Custom live streaming.' })
                          .exactOptional(),
                        custom_service_instructions: z
                          .string()
                          .meta({ description: 'Custom service instructions.' })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('EU'),
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        dscp_audio: z
                          .int()
                          .min(1)
                          .max(63)
                          .meta({ description: 'DSCP audio.' })
                          .exactOptional(),
                        dscp_marking: z
                          .boolean()
                          .meta({ description: 'DSCP marking.' })
                          .exactOptional(),
                        dscp_video: z
                          .int()
                          .min(1)
                          .max(63)
                          .meta({ description: 'DSCP video.' })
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
                          .meta({
                            description:
                              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                          })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of your camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                          })
                          .exactOptional(),
                        meeting_reactions: z
                          .boolean()
                          .meta({
                            description:
                              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to select original sound in their client settings.',
                          })
                          .exactOptional(),
                        p2p_connetion: z
                          .boolean()
                          .meta({
                            description:
                              'Peer to peer connection while only two people are in a meeting.',
                          })
                          .exactOptional(),
                        p2p_ports: z
                          .boolean()
                          .meta({ description: 'Peer to peer listening ports range.' })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({ description: 'Add "Polls" to the meeting controls.' })
                          .exactOptional(),
                        ports_range: z
                          .string()
                          .default('')
                          .meta({
                            description:
                              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Display a thumbs up or down survey at the end of each meeting.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow a meeting participant to send a private message to another participant.',
                          })
                          .exactOptional(),
                        record_play_own_voice: z
                          .boolean()
                          .meta({ description: 'Record and play their own voice.' })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({ description: 'Allow users to request remote control.' })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({ description: 'Allow screen sharing.' })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description: 'Only show the default email when sending email invites.',
                          })
                          .exactOptional(),
                        show_a_join_from_your_browser_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show the meeting control toolbar.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to select stereo audio in their client settings.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                          })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow users to upload custom backgrounds.' })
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
                        watermark: z
                          .boolean()
                          .meta({ description: 'Add a watermark when viewing a shared screen.' })
                          .exactOptional(),
                        webinar_question_answer: z
                          .boolean()
                          .meta({ description: 'Allow a Q&A in a webinar.' })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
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
                          .meta({ description: 'Workplace by facebook.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: In Meeting.' })
                      .exactOptional(),
                    integration: z
                      .object({
                        box: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Box account.',
                          })
                          .exactOptional(),
                        dropbox: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                          })
                          .exactOptional(),
                        google_calendar: z
                          .boolean()
                          .meta({
                            description: 'Enable meetings to be scheduled using Google Calendar.',
                          })
                          .exactOptional(),
                        google_drive: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                          })
                          .exactOptional(),
                        kubi: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to control a connected Kubi device from within a Zoom meeting.',
                          })
                          .exactOptional(),
                        microsoft_one_drive: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Integration.' })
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
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                          })
                          .exactOptional(),
                        allow_recovery_deleted_cloud_recordings: z
                          .boolean()
                          .meta({
                            description:
                              'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                          })
                          .exactOptional(),
                        archive: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable the archiving feature.' })
                              .exactOptional(),
                            settings: z
                              .object({
                                audio_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar audio in the archive.',
                                  })
                                  .exactOptional(),
                                cc_transcript_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include closed caption or transcript in the archive.',
                                  })
                                  .exactOptional(),
                                chat_file: z
                                  .boolean()
                                  .meta({ description: 'Include in-meeting chat in the archive.' })
                                  .exactOptional(),
                                chat_with_sender_email: z
                                  .boolean()
                                  .meta({
                                    description: 'Include user email in in-meeting chat file.',
                                  })
                                  .exactOptional(),
                                video_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar video in the archive.',
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3)])
                              .meta({
                                description:
                                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_delete_cmr_days: z
                          .int()
                          .meta({
                            description:
                              "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                          })
                          .exactOptional(),
                        auto_recording: z
                          .enum(['local', 'cloud', 'none'])
                          .meta({
                            description:
                              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                          })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description: 'Allow hosts to record and save the meeting in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({ description: 'Cloud recording downloads.' })
                          .exactOptional(),
                        cloud_recording_download_host: z
                          .boolean()
                          .meta({ description: 'Only the host can download cloud recordings.' })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting using a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                          })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .meta({ description: 'Record the gallery view with a shared screen.' })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .meta({ description: 'Record the active speaker with a shared screen.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                          })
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
                                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .max(10)
                              .meta({ description: 'Minimum required length for the password.' })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates whether or not password must contain only numeric characters.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                          })
                          .exactOptional(),
                        required_password_for_existing_cloud_recordings: z
                          .boolean()
                          .meta({
                            description: 'Require a passcode to access existing cloud recordings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .meta({ description: 'Save the chat text from the meeting.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .meta({ description: 'Add a timestamp to the recording.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Recording.' })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .enum(['both', 'telephony', 'voip', 'thirdParty'])
                          .default('both')
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                          })
                          .exactOptional(),
                        enforce_login: z
                          .boolean()
                          .meta({
                            description: 'Only Zoom users who are signed in can join meetings.',
                          })
                          .exactOptional(),
                        enforce_login_domains: z
                          .string()
                          .meta({
                            description:
                              'Only signed in users with a specified domain can join the meeting. ',
                          })
                          .exactOptional(),
                        enforce_login_with_domains: z
                          .boolean()
                          .meta({
                            description:
                              'Only signed in users with a specific domain can join meetings.',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for Personal Meetings if attendees can join before host.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with the host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives.',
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
                                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar password needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the password must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided password is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        not_store_meeting_topic: z
                          .boolean()
                          .meta({
                            description: 'Always display "Zoom Meeting" as the meeting topic.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({
                            description:
                              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                          })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['jbh_only', 'all', 'none'])
                          .meta({
                            description:
                              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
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
                      .meta({ description: 'Account Settings: Schedule Meeting.' })
                      .exactOptional(),
                    security: z
                      .object({
                        admin_change_name_pic: z
                          .boolean()
                          .meta({
                            description:
                              "Only account administrators can change a user's username and picture.",
                          })
                          .exactOptional(),
                        hide_billing_info: z
                          .boolean()
                          .meta({ description: 'Hide billing information.' })
                          .exactOptional(),
                        import_photos_from_devices: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to import photos from a photo library on a  device.',
                          })
                          .exactOptional(),
                        password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .int()
                              .meta({
                                description:
                                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                              })
                              .exactOptional(),
                            minimum_password_length: z
                              .int()
                              .min(8)
                              .max(14)
                              .meta({
                                description:
                                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                          })
                          .exactOptional(),
                        sign_again_period_for_inactivity_on_client: z
                          .int()
                          .meta({
                            description:
                              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                          })
                          .exactOptional(),
                        sign_again_period_for_inactivity_on_web: z
                          .int()
                          .meta({
                            description:
                              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth: z
                          .enum(['all', 'group', 'role', 'none'])
                          .meta({
                            description:
                              'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth_groups: z
                          .array(z.string())
                          .meta({
                            description:
                              'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                          })
                          .exactOptional(),
                        sign_in_with_two_factor_auth_roles: z
                          .array(z.string())
                          .meta({
                            description:
                              'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z
                          .string()
                          .meta({ description: 'Third party audio conference info.' })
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
                          .meta({
                            description:
                              'Users can join the meeting using the existing third party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Telephony.' })
                      .exactOptional(),
                    tsp: z
                      .object({
                        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
                        call_out_countries: z
                          .array(z.any())
                          .meta({ description: 'Call Out Countries/Regions' })
                          .exactOptional(),
                        display_toll_free_numbers: z
                          .boolean()
                          .meta({ description: 'Display toll-free numbers' })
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
                    zoom_rooms: z
                      .object({
                        auto_start_stop_scheduled_meetings: z
                          .boolean()
                          .meta({ description: 'Automatic start and stop for scheduled meetings.' })
                          .exactOptional(),
                        cmr_for_instant_meeting: z
                          .boolean()
                          .meta({ description: 'Cloud recording for instant meetings.' })
                          .exactOptional(),
                        force_private_meeting: z
                          .boolean()
                          .meta({ description: 'Shift all meetings to private.' })
                          .exactOptional(),
                        hide_host_information: z
                          .boolean()
                          .meta({ description: 'Hide host and meeting ID from private meetings.' })
                          .exactOptional(),
                        list_meetings_with_calendar: z
                          .boolean()
                          .meta({ description: 'Display meeting list with calendar integration.' })
                          .exactOptional(),
                        start_airplay_manually: z
                          .boolean()
                          .meta({ description: 'Start AirPlay service manually.' })
                          .exactOptional(),
                        ultrasonic: z
                          .boolean()
                          .meta({
                            description:
                              'Automatic direct sharing using an ultrasonic proximity signal.',
                          })
                          .exactOptional(),
                        upcoming_meeting_alert: z
                          .boolean()
                          .meta({ description: 'Upcoming meeting alert.' })
                          .exactOptional(),
                        weekly_system_restart: z
                          .boolean()
                          .meta({ description: 'Weekly system restart.' })
                          .exactOptional(),
                        zr_post_meeting_feedback: z
                          .boolean()
                          .meta({ description: 'Zoom Room post meeting feedback.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Account Settings: Zoom Rooms.' })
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
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z
                    .object({
                      admin_change_name_pic: z
                        .boolean()
                        .meta({
                          description:
                            "Only account administrators can change a user's username and picture.",
                        })
                        .exactOptional(),
                      hide_billing_info: z
                        .boolean()
                        .meta({ description: 'Hide billing information.' })
                        .exactOptional(),
                      import_photos_from_devices: z
                        .boolean()
                        .meta({
                          description:
                            'Allow users to import photos from a photo library on a  device.',
                        })
                        .exactOptional(),
                      password_requirement: z
                        .object({
                          consecutive_characters_length: z
                            .int()
                            .meta({
                              description:
                                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                            })
                            .exactOptional(),
                          have_special_character: z
                            .boolean()
                            .meta({
                              description:
                                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                            })
                            .exactOptional(),
                          minimum_password_length: z
                            .int()
                            .min(8)
                            .max(14)
                            .meta({
                              description:
                                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                            })
                            .exactOptional(),
                          weak_enhance_detection: z
                            .boolean()
                            .meta({
                              description:
                                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                        })
                        .exactOptional(),
                      sign_again_period_for_inactivity_on_client: z
                        .int()
                        .meta({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                        })
                        .exactOptional(),
                      sign_again_period_for_inactivity_on_web: z
                        .int()
                        .meta({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth: z
                        .enum(['all', 'group', 'role', 'none'])
                        .meta({
                          description:
                            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth_groups: z
                        .array(z.string())
                        .meta({
                          description:
                            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                        })
                        .exactOptional(),
                      sign_in_with_two_factor_auth_roles: z
                        .array(z.string())
                        .meta({
                          description:
                            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                    }),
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
          description:
            '**HTTP Status Code:** `200`<br> Account settings returned. \n**Error Code:** `200`<br>\nOnly available for Paid account.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>\nAccount does not exist: $subAccountId.',
        },
      },
      summary: 'Get settings',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        option: z.enum(['meeting_authentication', 'recording_authentication']).exactOptional(),
        custom_query_fields: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/settings',
    describeRoute({
      description:
        'Update the settings of a sub account that is under a master account.<br> To update the settings of the master account, use `me` as the value of the `accountId` path parameter.<br><br>\n**Prerequisites**:\n * The sub account must be a paid account.<br>\n**Scopes**: `account:write:admin`\n<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'accountSettingsUpdate',
      responses: {
        '200': { description: '**Error Code:** `200`<br> Only available for Paid account.' },
        '204': { description: '**HTTP Status Code:** `204` <br>Account settings updated.' },
        '300': {
          description:
            '**Error Code:** `300` <br>The domains provided are invalid. If you are providing multiple domains, separate each domain with a comma.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br>Account does not exist: $subAccountId.',
        },
      },
      summary: 'Update settings',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        option: z
          .enum([
            'meeting_authentication',
            'recording_authentication',
            'security',
            'meeting_security',
          ])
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
                .meta({
                  description: 'Notify when an alternative host is set or removed from a meeting.',
                })
                .exactOptional(),
              cancel_meeting_reminder: z
                .boolean()
                .meta({
                  description: 'Notify the host and participants when a meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_avaliable_reminder: z
                .boolean()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .boolean()
                .meta({
                  description: 'Notify the host when participants join the meeting before them.',
                })
                .exactOptional(),
              low_host_count_reminder: z
                .boolean()
                .meta({ description: 'Notify user when host licenses are running low.' })
                .exactOptional(),
              schedule_for_reminder: z
                .boolean()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Notification.' })
            .exactOptional(),
          feature: z
            .object({
              meeting_capacity: z
                .int()
                .meta({
                  description:
                    'Set the maximum number of participants a host can have in a single meeting.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Feature.' })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .boolean()
                .meta({ description: 'Identify guest participants in a meeting or webinar.' })
                .exactOptional(),
              allow_live_streaming: z
                .boolean()
                .meta({ description: 'Allow live streaming.' })
                .exactOptional(),
              allow_participants_to_rename: z
                .boolean()
                .meta({
                  description:
                    'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .boolean()
                .meta({ description: 'Show the Zoom desktop application when sharing screens. ' })
                .exactOptional(),
              annotation: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              anonymous_question_answer: z
                .boolean()
                .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
                .exactOptional(),
              attendee_on_hold: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .boolean()
                .meta({
                  description:
                    'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                })
                .exactOptional(),
              auto_saving_chat: z
                .boolean()
                .meta({
                  description:
                    'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                })
                .exactOptional(),
              breakout_room: z
                .boolean()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send a message that is visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .boolean()
                .meta({
                  description:
                    'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                })
                .exactOptional(),
              co_host: z
                .boolean()
                .meta({ description: 'Allow the host to add co-hosts.' })
                .exactOptional(),
              custom_data_center_regions: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              custom_live_streaming_service: z
                .boolean()
                .meta({ description: 'Custom live streaming.' })
                .exactOptional(),
              custom_service_instructions: z
                .string()
                .meta({ description: 'Custom service instructions.' })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('EU'),
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              dscp_audio: z
                .int()
                .min(1)
                .max(63)
                .meta({ description: 'DSCP audio.' })
                .exactOptional(),
              dscp_marking: z.boolean().meta({ description: 'DSCP marking.' }).exactOptional(),
              dscp_video: z
                .int()
                .min(1)
                .max(63)
                .meta({ description: 'DSCP video.' })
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
                .meta({
                  description:
                    'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                })
                .exactOptional(),
              far_end_camera_control: z
                .boolean()
                .meta({
                  description:
                    'Allow another user to take control of your camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .boolean()
                .meta({
                  description:
                    'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                })
                .exactOptional(),
              group_hd: z
                .boolean()
                .meta({
                  description:
                    'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                })
                .exactOptional(),
              meeting_reactions: z
                .boolean()
                .meta({
                  description:
                    'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                })
                .exactOptional(),
              original_audio: z
                .boolean()
                .meta({
                  description: 'Allow users to select original sound in their client settings.',
                })
                .exactOptional(),
              p2p_connetion: z
                .boolean()
                .meta({
                  description: 'Peer to peer connection while only two people are in a meeting.',
                })
                .exactOptional(),
              p2p_ports: z
                .boolean()
                .meta({ description: 'Peer to peer listening ports range.' })
                .exactOptional(),
              polling: z
                .boolean()
                .meta({ description: 'Add "Polls" to the meeting controls.' })
                .exactOptional(),
              ports_range: z
                .string()
                .default('')
                .meta({
                  description:
                    'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                })
                .exactOptional(),
              post_meeting_feedback: z
                .boolean()
                .meta({
                  description: 'Display a thumbs up or down survey at the end of each meeting.',
                })
                .exactOptional(),
              private_chat: z
                .boolean()
                .meta({
                  description:
                    'Allow a meeting participant to send a private message to another participant.',
                })
                .exactOptional(),
              record_play_own_voice: z
                .boolean()
                .meta({ description: 'Record and play their own voice.' })
                .exactOptional(),
              remote_control: z
                .boolean()
                .meta({ description: 'Allow users to request remote control.' })
                .exactOptional(),
              request_permission_to_unmute: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .boolean()
                .meta({ description: 'Allow screen sharing.' })
                .exactOptional(),
              sending_default_email_invites: z
                .boolean()
                .meta({ description: 'Only show the default email when sending email invites.' })
                .exactOptional(),
              show_a_join_from_your_browser_link: z
                .boolean()
                .meta({
                  description:
                    'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .boolean()
                .meta({ description: 'Always show the meeting control toolbar.' })
                .exactOptional(),
              stereo_audio: z
                .boolean()
                .meta({
                  description: 'Allow users to select stereo audio in their client settings.',
                })
                .exactOptional(),
              use_html_format_email: z
                .boolean()
                .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
                .exactOptional(),
              virtual_background: z
                .boolean()
                .meta({
                  description:
                    'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                })
                .exactOptional(),
              virtual_background_settings: z
                .object({
                  allow_upload_custom: z
                    .boolean()
                    .meta({ description: 'Allow users to upload custom backgrounds.' })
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
              watermark: z
                .boolean()
                .meta({ description: 'Add a watermark when viewing a shared screen.' })
                .exactOptional(),
              webinar_question_answer: z
                .boolean()
                .meta({ description: 'Allow a Q&A in a webinar.' })
                .exactOptional(),
              whiteboard: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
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
                .meta({ description: 'Workplace by facebook.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: In Meeting.' })
            .exactOptional(),
          integration: z
            .object({
              box: z
                .boolean()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Box account.',
                })
                .exactOptional(),
              dropbox: z
                .boolean()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                })
                .exactOptional(),
              google_calendar: z
                .boolean()
                .meta({ description: 'Enable meetings to be scheduled using Google Calendar.' })
                .exactOptional(),
              google_drive: z
                .boolean()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                })
                .exactOptional(),
              kubi: z
                .boolean()
                .meta({
                  description:
                    'Enable users to control a connected Kubi device from within a Zoom meeting.',
                })
                .exactOptional(),
              microsoft_one_drive: z
                .boolean()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Integration.' })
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
              account_user_access_recording: z
                .boolean()
                .meta({
                  description:
                    'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                })
                .exactOptional(),
              allow_recovery_deleted_cloud_recordings: z
                .boolean()
                .meta({
                  description:
                    'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                })
                .exactOptional(),
              archive: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Enable the archiving feature.' })
                    .exactOptional(),
                  settings: z
                    .object({
                      audio_file: z
                        .boolean()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar audio in the archive.',
                        })
                        .exactOptional(),
                      cc_transcript_file: z
                        .boolean()
                        .meta({
                          description: 'Include closed caption or transcript in the archive.',
                        })
                        .exactOptional(),
                      chat_file: z
                        .boolean()
                        .meta({ description: 'Include in-meeting chat in the archive.' })
                        .exactOptional(),
                      chat_with_sender_email: z
                        .boolean()
                        .meta({ description: 'Include user email in in-meeting chat file.' })
                        .exactOptional(),
                      video_file: z
                        .boolean()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar video in the archive.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3)])
                    .meta({
                      description:
                        'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                })
                .exactOptional(),
              auto_delete_cmr: z
                .boolean()
                .meta({
                  description:
                    'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                })
                .exactOptional(),
              auto_delete_cmr_days: z
                .int()
                .meta({
                  description:
                    "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              cloud_recording: z
                .boolean()
                .meta({ description: 'Allow hosts to record and save the meeting in the cloud.' })
                .exactOptional(),
              cloud_recording_download: z
                .boolean()
                .meta({ description: 'Cloud recording downloads.' })
                .exactOptional(),
              cloud_recording_download_host: z
                .boolean()
                .meta({ description: 'Only the host can download cloud recordings.' })
                .exactOptional(),
              host_delete_cloud_recording: z
                .boolean()
                .meta({
                  description:
                    'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting using a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                })
                .exactOptional(),
              record_audio_file: z
                .boolean()
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .boolean()
                .meta({ description: 'Record the gallery view with a shared screen.' })
                .exactOptional(),
              record_speaker_view: z
                .boolean()
                .meta({ description: 'Record the active speaker with a shared screen.' })
                .exactOptional(),
              recording_audio_transcript: z
                .boolean()
                .meta({
                  description:
                    'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                })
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
                        'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not password must contain at least one special character(!, @, #..).',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .max(10)
                    .meta({ description: 'Minimum required length for the password.' })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates whether or not password must contain only numeric characters.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                })
                .exactOptional(),
              required_password_for_existing_cloud_recordings: z
                .boolean()
                .meta({ description: 'Require a passcode to access existing cloud recordings.' })
                .exactOptional(),
              save_chat_text: z
                .boolean()
                .meta({ description: 'Save the chat text from the meeting.' })
                .exactOptional(),
              show_timestamp: z
                .boolean()
                .meta({ description: 'Add a timestamp to the recording.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Recording.' })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .enum(['both', 'telephony', 'voip', 'thirdParty'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                })
                .exactOptional(),
              enforce_login: z
                .boolean()
                .meta({ description: 'Only Zoom users who are signed in can join meetings.' })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
                })
                .exactOptional(),
              enforce_login_with_domains: z
                .boolean()
                .meta({
                  description: 'Only signed in users with a specific domain can join meetings.',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .boolean()
                .meta({
                  description:
                    'Require a password for Personal Meetings if attendees can join before host.',
                })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start meetings with the host video on.' })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives.',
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
                        'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the password must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar password needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the password must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided password is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              not_store_meeting_topic: z
                .boolean()
                .meta({ description: 'Always display "Zoom Meeting" as the meeting topic.' })
                .exactOptional(),
              participant_video: z
                .boolean()
                .meta({
                  description:
                    'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                })
                .exactOptional(),
              personal_meeting: z
                .boolean()
                .meta({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['jbh_only', 'all', 'none'])
                .meta({
                  description:
                    'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a password for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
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
            .meta({ description: 'Account Settings: Schedule Meeting.' })
            .exactOptional(),
          security: z
            .object({
              admin_change_name_pic: z
                .boolean()
                .meta({
                  description:
                    "Only account administrators can change a user's username and picture.",
                })
                .exactOptional(),
              hide_billing_info: z
                .boolean()
                .meta({ description: 'Hide billing information.' })
                .exactOptional(),
              import_photos_from_devices: z
                .boolean()
                .meta({
                  description: 'Allow users to import photos from a photo library on a  device.',
                })
                .exactOptional(),
              password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .int()
                    .meta({
                      description:
                        '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                    })
                    .exactOptional(),
                  minimum_password_length: z
                    .int()
                    .min(8)
                    .max(14)
                    .meta({
                      description:
                        'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                })
                .exactOptional(),
              sign_again_period_for_inactivity_on_client: z
                .int()
                .meta({
                  description:
                    'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                })
                .exactOptional(),
              sign_again_period_for_inactivity_on_web: z
                .int()
                .meta({
                  description:
                    'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth: z
                .enum(['all', 'group', 'role', 'none'])
                .meta({
                  description:
                    'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth_groups: z
                .array(z.string())
                .meta({
                  description:
                    'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth_roles: z
                .array(z.string())
                .meta({
                  description:
                    'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
            })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z
                .string()
                .meta({ description: 'Third party audio conference info.' })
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
                .meta({
                  description:
                    'Users can join the meeting using the existing third party audio configuration.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings Update: Telephony.' })
            .exactOptional(),
          tsp: z
            .object({
              call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
              call_out_countries: z
                .array(z.any())
                .meta({ description: 'Call Out Countries/Regions' })
                .exactOptional(),
              display_toll_free_numbers: z
                .boolean()
                .meta({ description: 'Display toll-free numbers' })
                .exactOptional(),
              show_international_numbers_link: z
                .boolean()
                .meta({ description: 'Show international numbers link on the invitation email' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: TSP.' })
            .exactOptional(),
          zoom_rooms: z
            .object({
              auto_start_stop_scheduled_meetings: z
                .boolean()
                .meta({ description: 'Automatic start and stop for scheduled meetings.' })
                .exactOptional(),
              cmr_for_instant_meeting: z
                .boolean()
                .meta({ description: 'Cloud recording for instant meetings.' })
                .exactOptional(),
              force_private_meeting: z
                .boolean()
                .meta({ description: 'Shift all meetings to private.' })
                .exactOptional(),
              hide_host_information: z
                .boolean()
                .meta({ description: 'Hide host and meeting ID from private meetings.' })
                .exactOptional(),
              list_meetings_with_calendar: z
                .boolean()
                .meta({ description: 'Display meeting list with calendar integration.' })
                .exactOptional(),
              start_airplay_manually: z
                .boolean()
                .meta({ description: 'Start AirPlay service manually.' })
                .exactOptional(),
              ultrasonic: z
                .boolean()
                .meta({
                  description: 'Automatic direct sharing using an ultrasonic proximity signal.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .boolean()
                .meta({ description: 'Upcoming meeting alert.' })
                .exactOptional(),
              weekly_system_restart: z
                .boolean()
                .meta({ description: 'Weekly system restart.' })
                .exactOptional(),
              zr_post_meeting_feedback: z
                .boolean()
                .meta({ description: 'Zoom Room post meeting feedback.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Zoom Rooms.' })
            .exactOptional(),
        }),
        z.xor([
          z
            .object({
              authentication_option: z
                .object({
                  action: z
                    .enum(['update', 'delete', 'add'])
                    .meta({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    })
                    .exactOptional(),
                  default_option: z
                    .boolean()
                    .meta({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    })
                    .exactOptional(),
                  domains: z
                    .string()
                    .meta({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Unique name for the authentication option.' })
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
                })
                .meta({ description: 'Meeting Authentication Options' })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({
                  description:
                    'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            }),
          z
            .object({
              authentication_option: z
                .object({
                  action: z
                    .enum(['update', 'delete', 'add'])
                    .meta({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    })
                    .exactOptional(),
                  default_option: z
                    .boolean()
                    .meta({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    })
                    .exactOptional(),
                  domains: z
                    .string()
                    .meta({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Unique name for the authentication option.' })
                    .exactOptional(),
                  type: z
                    .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                    .meta({
                      description:
                        'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Specify the authentication options for this account.' })
                .exactOptional(),
              recording_authentication: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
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
                .meta({
                  description: 'Notify when an alternative host is set or removed from a meeting.',
                })
                .exactOptional(),
              cancel_meeting_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify the host and participants when a meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_avaliable_reminder: z
                .stringbool()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify the host when participants join the meeting before them.',
                })
                .exactOptional(),
              low_host_count_reminder: z
                .stringbool()
                .meta({ description: 'Notify user when host licenses are running low.' })
                .exactOptional(),
              schedule_for_reminder: z
                .stringbool()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Notification.' })
            .exactOptional(),
          feature: z
            .object({
              meeting_capacity: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Set the maximum number of participants a host can have in a single meeting.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Feature.' })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .stringbool()
                .meta({ description: 'Identify guest participants in a meeting or webinar.' })
                .exactOptional(),
              allow_live_streaming: z
                .stringbool()
                .meta({ description: 'Allow live streaming.' })
                .exactOptional(),
              allow_participants_to_rename: z
                .stringbool()
                .meta({
                  description:
                    'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .stringbool()
                .meta({ description: 'Show the Zoom desktop application when sharing screens. ' })
                .exactOptional(),
              annotation: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              anonymous_question_answer: z
                .stringbool()
                .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
                .exactOptional(),
              attendee_on_hold: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .stringbool()
                .meta({
                  description:
                    'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                })
                .exactOptional(),
              auto_saving_chat: z
                .stringbool()
                .meta({
                  description:
                    'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                })
                .exactOptional(),
              breakout_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send a message that is visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .stringbool()
                .meta({
                  description:
                    'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                })
                .exactOptional(),
              co_host: z
                .stringbool()
                .meta({ description: 'Allow the host to add co-hosts.' })
                .exactOptional(),
              custom_data_center_regions: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              custom_live_streaming_service: z
                .stringbool()
                .meta({ description: 'Custom live streaming.' })
                .exactOptional(),
              custom_service_instructions: z
                .string()
                .meta({ description: 'Custom service instructions.' })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('EU'),
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              dscp_audio: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(63),
                )
                .meta({ description: 'DSCP audio.' })
                .exactOptional(),
              dscp_marking: z.stringbool().meta({ description: 'DSCP marking.' }).exactOptional(),
              dscp_video: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(63),
                )
                .meta({ description: 'DSCP video.' })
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
                .meta({
                  description:
                    'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                })
                .exactOptional(),
              far_end_camera_control: z
                .stringbool()
                .meta({
                  description:
                    'Allow another user to take control of your camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .stringbool()
                .meta({
                  description:
                    'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                })
                .exactOptional(),
              group_hd: z
                .stringbool()
                .meta({
                  description:
                    'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                })
                .exactOptional(),
              meeting_reactions: z
                .stringbool()
                .meta({
                  description:
                    'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                })
                .exactOptional(),
              original_audio: z
                .stringbool()
                .meta({
                  description: 'Allow users to select original sound in their client settings.',
                })
                .exactOptional(),
              p2p_connetion: z
                .stringbool()
                .meta({
                  description: 'Peer to peer connection while only two people are in a meeting.',
                })
                .exactOptional(),
              p2p_ports: z
                .stringbool()
                .meta({ description: 'Peer to peer listening ports range.' })
                .exactOptional(),
              polling: z
                .stringbool()
                .meta({ description: 'Add "Polls" to the meeting controls.' })
                .exactOptional(),
              ports_range: z
                .string()
                .default('')
                .meta({
                  description:
                    'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                })
                .exactOptional(),
              post_meeting_feedback: z
                .stringbool()
                .meta({
                  description: 'Display a thumbs up or down survey at the end of each meeting.',
                })
                .exactOptional(),
              private_chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow a meeting participant to send a private message to another participant.',
                })
                .exactOptional(),
              record_play_own_voice: z
                .stringbool()
                .meta({ description: 'Record and play their own voice.' })
                .exactOptional(),
              remote_control: z
                .stringbool()
                .meta({ description: 'Allow users to request remote control.' })
                .exactOptional(),
              request_permission_to_unmute: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .stringbool()
                .meta({ description: 'Allow screen sharing.' })
                .exactOptional(),
              sending_default_email_invites: z
                .stringbool()
                .meta({ description: 'Only show the default email when sending email invites.' })
                .exactOptional(),
              show_a_join_from_your_browser_link: z
                .stringbool()
                .meta({
                  description:
                    'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .stringbool()
                .meta({ description: 'Always show the meeting control toolbar.' })
                .exactOptional(),
              stereo_audio: z
                .stringbool()
                .meta({
                  description: 'Allow users to select stereo audio in their client settings.',
                })
                .exactOptional(),
              use_html_format_email: z
                .stringbool()
                .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
                .exactOptional(),
              virtual_background: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                })
                .exactOptional(),
              virtual_background_settings: z
                .object({
                  allow_upload_custom: z
                    .stringbool()
                    .meta({ description: 'Allow users to upload custom backgrounds.' })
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
              watermark: z
                .stringbool()
                .meta({ description: 'Add a watermark when viewing a shared screen.' })
                .exactOptional(),
              webinar_question_answer: z
                .stringbool()
                .meta({ description: 'Allow a Q&A in a webinar.' })
                .exactOptional(),
              whiteboard: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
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
                .meta({ description: 'Workplace by facebook.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: In Meeting.' })
            .exactOptional(),
          integration: z
            .object({
              box: z
                .stringbool()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Box account.',
                })
                .exactOptional(),
              dropbox: z
                .stringbool()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                })
                .exactOptional(),
              google_calendar: z
                .stringbool()
                .meta({ description: 'Enable meetings to be scheduled using Google Calendar.' })
                .exactOptional(),
              google_drive: z
                .stringbool()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                })
                .exactOptional(),
              kubi: z
                .stringbool()
                .meta({
                  description:
                    'Enable users to control a connected Kubi device from within a Zoom meeting.',
                })
                .exactOptional(),
              microsoft_one_drive: z
                .stringbool()
                .meta({
                  description:
                    'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Integration.' })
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
              account_user_access_recording: z
                .stringbool()
                .meta({
                  description:
                    'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                })
                .exactOptional(),
              allow_recovery_deleted_cloud_recordings: z
                .stringbool()
                .meta({
                  description:
                    'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                })
                .exactOptional(),
              archive: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({ description: 'Enable the archiving feature.' })
                    .exactOptional(),
                  settings: z
                    .object({
                      audio_file: z
                        .stringbool()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar audio in the archive.',
                        })
                        .exactOptional(),
                      cc_transcript_file: z
                        .stringbool()
                        .meta({
                          description: 'Include closed caption or transcript in the archive.',
                        })
                        .exactOptional(),
                      chat_file: z
                        .stringbool()
                        .meta({ description: 'Include in-meeting chat in the archive.' })
                        .exactOptional(),
                      chat_with_sender_email: z
                        .stringbool()
                        .meta({ description: 'Include user email in in-meeting chat file.' })
                        .exactOptional(),
                      video_file: z
                        .stringbool()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar video in the archive.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(1), z.literal(2), z.literal(3)]),
                    )
                    .meta({
                      description:
                        'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                })
                .exactOptional(),
              auto_delete_cmr: z
                .stringbool()
                .meta({
                  description:
                    'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                })
                .exactOptional(),
              auto_delete_cmr_days: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                })
                .exactOptional(),
              auto_recording: z
                .enum(['local', 'cloud', 'none'])
                .meta({
                  description:
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                })
                .exactOptional(),
              cloud_recording: z
                .stringbool()
                .meta({ description: 'Allow hosts to record and save the meeting in the cloud.' })
                .exactOptional(),
              cloud_recording_download: z
                .stringbool()
                .meta({ description: 'Cloud recording downloads.' })
                .exactOptional(),
              cloud_recording_download_host: z
                .stringbool()
                .meta({ description: 'Only the host can download cloud recordings.' })
                .exactOptional(),
              host_delete_cloud_recording: z
                .stringbool()
                .meta({
                  description:
                    'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                })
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
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting using a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                })
                .exactOptional(),
              record_audio_file: z
                .stringbool()
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .stringbool()
                .meta({ description: 'Record the gallery view with a shared screen.' })
                .exactOptional(),
              record_speaker_view: z
                .stringbool()
                .meta({ description: 'Record the active speaker with a shared screen.' })
                .exactOptional(),
              recording_audio_transcript: z
                .stringbool()
                .meta({
                  description:
                    'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                })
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
                        'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not password must contain at least one special character(!, @, #..).',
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
                    .meta({ description: 'Minimum required length for the password.' })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'Indicates whether or not password must contain only numeric characters.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                })
                .exactOptional(),
              required_password_for_existing_cloud_recordings: z
                .stringbool()
                .meta({ description: 'Require a passcode to access existing cloud recordings.' })
                .exactOptional(),
              save_chat_text: z
                .stringbool()
                .meta({ description: 'Save the chat text from the meeting.' })
                .exactOptional(),
              show_timestamp: z
                .stringbool()
                .meta({ description: 'Add a timestamp to the recording.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Recording.' })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .enum(['both', 'telephony', 'voip', 'thirdParty'])
                .default('both')
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                })
                .exactOptional(),
              enforce_login: z
                .stringbool()
                .meta({ description: 'Only Zoom users who are signed in can join meetings.' })
                .exactOptional(),
              enforce_login_domains: z
                .string()
                .meta({
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
                })
                .exactOptional(),
              enforce_login_with_domains: z
                .stringbool()
                .meta({
                  description: 'Only signed in users with a specific domain can join meetings.',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .stringbool()
                .meta({
                  description:
                    'Require a password for Personal Meetings if attendees can join before host.',
                })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start meetings with the host video on.' })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives.',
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
                        'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the password must include both uppercase and lowercase characters.',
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
                        'The minimum length that the meeting/webinar password needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the password must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided password is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              not_store_meeting_topic: z
                .stringbool()
                .meta({ description: 'Always display "Zoom Meeting" as the meeting topic.' })
                .exactOptional(),
              participant_video: z
                .stringbool()
                .meta({
                  description:
                    'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                })
                .exactOptional(),
              personal_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['jbh_only', 'all', 'none'])
                .meta({
                  description:
                    'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a password for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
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
            .meta({ description: 'Account Settings: Schedule Meeting.' })
            .exactOptional(),
          security: z
            .object({
              admin_change_name_pic: z
                .stringbool()
                .meta({
                  description:
                    "Only account administrators can change a user's username and picture.",
                })
                .exactOptional(),
              hide_billing_info: z
                .stringbool()
                .meta({ description: 'Hide billing information.' })
                .exactOptional(),
              import_photos_from_devices: z
                .stringbool()
                .meta({
                  description: 'Allow users to import photos from a photo library on a  device.',
                })
                .exactOptional(),
              password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                    })
                    .exactOptional(),
                  minimum_password_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(8).max(14),
                    )
                    .meta({
                      description:
                        'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                })
                .exactOptional(),
              sign_again_period_for_inactivity_on_client: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                })
                .exactOptional(),
              sign_again_period_for_inactivity_on_web: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth: z
                .enum(['all', 'group', 'role', 'none'])
                .meta({
                  description:
                    'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth_groups: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                })
                .exactOptional(),
              sign_in_with_two_factor_auth_roles: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
            })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z
                .string()
                .meta({ description: 'Third party audio conference info.' })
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
                .meta({
                  description:
                    'Users can join the meeting using the existing third party audio configuration.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings Update: Telephony.' })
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
              display_toll_free_numbers: z
                .stringbool()
                .meta({ description: 'Display toll-free numbers' })
                .exactOptional(),
              show_international_numbers_link: z
                .stringbool()
                .meta({ description: 'Show international numbers link on the invitation email' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: TSP.' })
            .exactOptional(),
          zoom_rooms: z
            .object({
              auto_start_stop_scheduled_meetings: z
                .stringbool()
                .meta({ description: 'Automatic start and stop for scheduled meetings.' })
                .exactOptional(),
              cmr_for_instant_meeting: z
                .stringbool()
                .meta({ description: 'Cloud recording for instant meetings.' })
                .exactOptional(),
              force_private_meeting: z
                .stringbool()
                .meta({ description: 'Shift all meetings to private.' })
                .exactOptional(),
              hide_host_information: z
                .stringbool()
                .meta({ description: 'Hide host and meeting ID from private meetings.' })
                .exactOptional(),
              list_meetings_with_calendar: z
                .stringbool()
                .meta({ description: 'Display meeting list with calendar integration.' })
                .exactOptional(),
              start_airplay_manually: z
                .stringbool()
                .meta({ description: 'Start AirPlay service manually.' })
                .exactOptional(),
              ultrasonic: z
                .stringbool()
                .meta({
                  description: 'Automatic direct sharing using an ultrasonic proximity signal.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .stringbool()
                .meta({ description: 'Upcoming meeting alert.' })
                .exactOptional(),
              weekly_system_restart: z
                .stringbool()
                .meta({ description: 'Weekly system restart.' })
                .exactOptional(),
              zr_post_meeting_feedback: z
                .stringbool()
                .meta({ description: 'Zoom Room post meeting feedback.' })
                .exactOptional(),
            })
            .meta({ description: 'Account Settings: Zoom Rooms.' })
            .exactOptional(),
        }),
        z.union([
          z
            .object({
              authentication_option: z
                .object({
                  action: z
                    .enum(['update', 'delete', 'add'])
                    .meta({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    })
                    .exactOptional(),
                  default_option: z
                    .stringbool()
                    .meta({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    })
                    .exactOptional(),
                  domains: z
                    .string()
                    .meta({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Unique name for the authentication option.' })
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
                })
                .meta({ description: 'Meeting Authentication Options' })
                .exactOptional(),
              meeting_authentication: z
                .stringbool()
                .meta({
                  description:
                    'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            }),
          z
            .object({
              authentication_option: z
                .object({
                  action: z
                    .enum(['update', 'delete', 'add'])
                    .meta({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    })
                    .exactOptional(),
                  default_option: z
                    .stringbool()
                    .meta({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    })
                    .exactOptional(),
                  domains: z
                    .string()
                    .meta({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Unique name for the authentication option.' })
                    .exactOptional(),
                  type: z
                    .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                    .meta({
                      description:
                        'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Specify the authentication options for this account.' })
                .exactOptional(),
              recording_authentication: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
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
    '/accounts/:accountId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_01EJF3YFEWGT8YA0ZJ079JEDQE) for all users on the account to use. \n\n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `account:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'uploadVB',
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
                        'Indicates whether or not this file is the default virtual background file.',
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
                        'Indicates whether or not this file is the default virtual background file.',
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
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to you: {accountId}.',
        },
      },
      summary: 'Upload virtual background files',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'form',
      z.object({
        file: z.string().meta({ description: "Provide the file's path here." }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Delete existing virtual background file(s) from an account. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `account:write:admin`<br> <br> \n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delVB',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **No Content** <br>\nDeleted.\n' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad request** <br>\n**Error Code:** `300`<br>\nInvalid parameter: file_ids.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to you: {accountId}.',
        },
      },
      summary: 'Delete virtual background files',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator('query', z.object({ file_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/callout_countries',
    describeRoute({
      description:
        'Retrieve the list of internal [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) countries of a master account or a sub account. To list call-out enabled countries of a sub account, provide the account ID of the sub account in the `accountId` path parameter. To list call-out enabled countries of a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'listInternalCalloutCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    callout_countries: [
                      { code: '1', id: 'US', name: 'United States' },
                      { code: '1', id: 'CA', name: 'Canada' },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                z.object({
                  callout_countries: z
                    .array(
                      z.object({
                        code: z.string().meta({ description: 'Country code.' }).exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Two letter country Id.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the country.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  callout_countries: z
                    .array(
                      z.object({
                        code: z.string().meta({ description: 'Country code.' }).exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Two letter country Id.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the country.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK** <br>\nList of Internal Callout Countries returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n*  Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.',
        },
      },
      summary: 'List internal call-out countries',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/callout_countries',
    describeRoute({
      description:
        'Specify the list of [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) countries for a master account or a sub account. To add call-out enabled countries to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To add call-out enabled countries to a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'addCalloutCountries',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    callout_countries: [
                      { code: '1', id: 'US', name: 'United States' },
                      { code: '1', id: 'CA', name: 'Canada' },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  callout_countries: z
                    .array(
                      z.object({
                        code: z
                          .string()
                          .meta({ description: 'Country code for Phone number.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Country ID.' }).exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the country.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of Call-out countries.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  callout_countries: z
                    .array(
                      z.object({
                        code: z
                          .string()
                          .meta({ description: 'Country code for Phone number.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Country ID.' }).exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the country.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of Call-out countries.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created** <br>\nCall-out countries created.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n*  Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n*  Invalid parameter: callout_countries.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.\n\n\n',
        },
      },
      summary: 'Add internal call-out countries',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        callout_countries: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'Two letter country code of the  call-out country.' }),
            }),
          )
          .min(1)
          .max(30)
          .meta({ description: 'List of callout countries.' }),
      }),
    ),
    validator(
      'form',
      z.object({
        callout_countries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Two letter country code of the  call-out country.' }),
                }),
              )
              .min(1)
              .max(30),
          )
          .meta({ description: 'List of callout countries.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/callout_countries/:countryId',
    describeRoute({
      description:
        'Delete a previously assigned [call-out](https://support.zoom.us/hc/en-us/articles/200942859-How-To-Use-Telephone-Call-Out-) country from a master account or a sub account. To remove call-out country from a sub account, provide the account ID of the sub account in the `accountId` path parameter. To remove call-out country from a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'deleteInternalCallOutCountry',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content** <br>\nCountry deleted. ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n*  Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.',
        },
      },
      summary: 'Delete internal call-out country',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string(), countryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/internal_numbers',
    describeRoute({
      description:
        'This API allows a master account with SIP Connected Audio plan to list internal phone numbers (i.e., numbers that are not provided by Zoom but are owned by the organization consuming the API) assigned to a master account or a sub account.<br><br>To list internal numbers of a sub account, provide the account ID of the sub account in the `accountId` path parameter. To list internal numbers of a  master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n\n',
      operationId: 'listInternalNumbers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  internal_numbers: z
                    .array(
                      z.object({
                        allow_for_external_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Control whether the number can be used to attend 3rd party meetings.',
                          })
                          .exactOptional(),
                        allow_join: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({ description: 'Two letter country code of the country.' }),
                        display_number: z
                          .string()
                          .meta({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                        labels: z
                          .string()
                          .meta({ description: 'A short description for the phone number.' }),
                        languages: z
                          .enum(['en-GB', 'en-US', 'de-DE'])
                          .meta({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                        number: z.string().meta({ description: 'Phone number in E164 format.' }),
                        type: z
                          .union([z.literal(0), z.literal(1)])
                          .meta({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                        visible: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .default(30)
                    .meta({
                      description:
                        'The number of records that you specified to get in the response per page.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  internal_numbers: z
                    .array(
                      z.object({
                        allow_for_external_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Control whether the number can be used to attend 3rd party meetings.',
                          })
                          .exactOptional(),
                        allow_join: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({ description: 'Two letter country code of the country.' }),
                        display_number: z
                          .string()
                          .meta({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                        labels: z
                          .string()
                          .meta({ description: 'A short description for the phone number.' }),
                        languages: z
                          .enum(['en-GB', 'en-US', 'de-DE'])
                          .meta({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                        number: z.string().meta({ description: 'Phone number in E164 format.' }),
                        type: z
                          .union([z.literal(0), z.literal(1)])
                          .meta({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                        visible: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .default(30)
                    .meta({
                      description:
                        'The number of records that you specified to get in the response per page.',
                    })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of records returned.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nList of internal numbers returned.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n* Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.',
        },
      },
      summary: 'List internal numbers',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/internal_numbers',
    describeRoute({
      description:
        'This API allows a master account with SIP Connected Audio plan to assign internal phone numbers (i.e., numbers that are not provided by Zoom but are owned by the organization consuming the API) to a master account or a sub account.<br><br>To add internal numbers to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To add internal numbers to a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n',
      operationId: 'addInternalNumbers',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    internal_numbers: [
                      {
                        allow_join: true,
                        country: 'US',
                        display_number: '+1 646 666 1110',
                        id: 'A26fhgdfg63',
                        labels: 'SIP-Internal',
                        languages: 'en-GB',
                        number: '+16466661110',
                        type: 0,
                        visible: true,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  internal_numbers: z
                    .array(
                      z.object({
                        allow_for_external_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Control whether the number can be used to attend 3rd party meetings.',
                          })
                          .exactOptional(),
                        allow_join: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({ description: 'Two letter country code of the country.' }),
                        display_number: z
                          .string()
                          .meta({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the internal number.' })
                          .exactOptional(),
                        labels: z
                          .string()
                          .meta({ description: 'A short description for the phone number.' }),
                        languages: z
                          .enum(['en-GB', 'en-US', 'de-DE'])
                          .meta({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                        number: z.string().meta({ description: 'Phone number in E164 format.' }),
                        type: z
                          .union([z.literal(0), z.literal(1)])
                          .meta({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                        visible: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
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
                  internal_numbers: z
                    .array(
                      z.object({
                        allow_for_external_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Control whether the number can be used to attend 3rd party meetings.',
                          })
                          .exactOptional(),
                        allow_join: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({ description: 'Two letter country code of the country.' }),
                        display_number: z
                          .string()
                          .meta({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the internal number.' })
                          .exactOptional(),
                        labels: z
                          .string()
                          .meta({ description: 'A short description for the phone number.' }),
                        languages: z
                          .enum(['en-GB', 'en-US', 'de-DE'])
                          .meta({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                        number: z.string().meta({ description: 'Phone number in E164 format.' }),
                        type: z
                          .union([z.literal(0), z.literal(1)])
                          .meta({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                        visible: z
                          .boolean()
                          .meta({
                            description:
                              'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `201` **Created** <br>\nInternal numbers added successfully. \n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n* Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n* You can only assign a maximum of {0} phone numbers to this account.\n* The value you provided for the ‘number’ field has already been used. Please provide a unique value for this field.\n* Invalid parameter: internal_numbers.\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.\n\n\n\n\n',
        },
      },
      summary: 'Add internal numbers',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        internal_numbers: z
          .array(
            z.object({
              allow_for_external_meetings: z
                .boolean()
                .meta({
                  description:
                    'Control whether the number can be used to attend 3rd party meetings.',
                })
                .exactOptional(),
              allow_join: z
                .boolean()
                .meta({
                  description:
                    'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                })
                .exactOptional(),
              country: z.string().meta({ description: 'Two letter country code of the country.' }),
              display_number: z
                .string()
                .meta({
                  description:
                    'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                }),
              labels: z.string().meta({ description: 'A short description for the phone number.' }),
              languages: z
                .enum(['en-GB', 'en-US', 'de-DE'])
                .meta({
                  description:
                    'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                }),
              number: z.string().meta({ description: 'Phone number in E164 format.' }),
              type: z
                .union([z.literal(0), z.literal(1)])
                .meta({
                  description:
                    'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                }),
              visible: z
                .boolean()
                .meta({
                  description:
                    'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(30)
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        internal_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  allow_for_external_meetings: z
                    .stringbool()
                    .meta({
                      description:
                        'Control whether the number can be used to attend 3rd party meetings.',
                    })
                    .exactOptional(),
                  allow_join: z
                    .stringbool()
                    .meta({
                      description:
                        'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ description: 'Two letter country code of the country.' }),
                  display_number: z
                    .string()
                    .meta({
                      description:
                        'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                    }),
                  labels: z
                    .string()
                    .meta({ description: 'A short description for the phone number.' }),
                  languages: z
                    .enum(['en-GB', 'en-US', 'de-DE'])
                    .meta({
                      description:
                        'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                    }),
                  number: z.string().meta({ description: 'Phone number in E164 format.' }),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(0), z.literal(1)]),
                    )
                    .meta({
                      description:
                        'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                    }),
                  visible: z
                    .stringbool()
                    .meta({
                      description:
                        'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .max(30),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/internal_numbers/:numberId',
    describeRoute({
      description:
        'This API allows a master account with SIP Connected Audio plan to delete a previously assigned internal phone number from a master account or a sub account.<br><br>To delete an internal number from a sub account, provide the account ID of the sub account in the `accountId` path parameter. To delete an internal number from a master account, provide `me` as the value of the `accountId` path parameter.\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a [master account](https://marketplace.zoom.us/docs/api-reference/master-account-apis) with SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`\n\n\n',
      operationId: 'deleteInternalNumber',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content** <br>\nNumber deleted.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.\n* Request failed because this account is not enrolled in SIP Connected Audio plan.\n* This account is not a master account. To get access to this API, your account must be enrolled in the API Partner Plan and must be a master account.\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.',
        },
      },
      summary: 'Delete an internal number',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string(), numberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/numbers',
    describeRoute({
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to assign internal numbers to a sub account.\n\n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n",
      operationId: 'assignSipTrunkNumbers',
      responses: {
        '201': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `201` **Created**<br>\nNumbers assigned successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `2100`<br>\nThis sub account has no sip trunk plan.<br><br>\n**Error Code:** `400`<br>\nThis number does not belong to master account.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to this master account.<br>\nThis account does not exist or does not belong to you.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign numbers',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        phone_numbers: z
          .array(z.string())
          .meta({ description: 'Phone number(s) to be assigned to the sub account.' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        phone_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Phone number(s) to be assigned to the sub account.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/numbers',
    describeRoute({
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to delete all internal numbers assigned to a sub account.\n**Prerequisites:**<br>\n\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteAllSipNumbers',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nNumbers deleted successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `2100`<br>\nThis sub account has no sip trunk plan.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to this master account.<br>\nThis account does not exist or does not belong to you.<br><br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete all numbers',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/sip_trunk/settings',
    describeRoute({
      description:
        "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br> Using this API, a master account owner can copy the SIP Connected Audio configurations applied on the master account and enable those configurations on a sub account. The owner can also disable the configuration in the sub account where it was previously enabled. \n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* master account Owner<br>\n**Scopes:** `sip_trunk:master`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'assignSIPConfig',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nConfiguration assigned successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `2100`<br>\nThis sub account has no sip trunk plan.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to this master account.<br>\nThis account does not exist or does not belong to you.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign SIP trunk configuration',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        enable: z
          .boolean()
          .meta({
            description:
              'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
          })
          .exactOptional(),
        show_callout_internal_number: z
          .boolean()
          .meta({
            description:
              "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
          })
          .exactOptional(),
        show_zoom_provided_callout_countries: z
          .int()
          .meta({
            description:
              "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
          })
          .exactOptional(),
        show_zoom_provided_numbers: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .meta({
            description:
              "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        enable: z
          .stringbool()
          .meta({
            description:
              'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
          })
          .exactOptional(),
        show_callout_internal_number: z
          .stringbool()
          .meta({
            description:
              "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
          })
          .exactOptional(),
        show_zoom_provided_callout_countries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
          })
          .exactOptional(),
        show_zoom_provided_numbers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .meta({
            description:
              "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/trunks',
    describeRoute({
      description:
        'With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers’ IP telephony network, will be connected over this trunk rather than over the PSTN.<br><br>\nUse this API to list all the SIP trunks assigned to a master account or a sub account of the master account. To retrieve SIP trunks assigned to a sub account, provide the account ID of the sub account in the `accountId` path parameter. To retrieve SIP trunks of a master account, provide `me` as the value of the `accountId` path parameter. <br><br> **Scope:** `sip_trunk:read:admin`\n<br><b>Prerequisites:</b><br>\n* The account must either be a master account or a sub account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.',
      operationId: 'listSIPTrunks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    sip_trunks: [
                      {
                        dnis: '90001258',
                        id: '268',
                        name: 'test1',
                        number_prefix: '0',
                        sip_server_address: '111.111.1.1',
                      },
                      {
                        dnis: '80001748',
                        id: '281',
                        name: 'test2',
                        number_prefix: '0',
                        sip_server_address: '111.111.1.34',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                z.object({
                  sip_trunks: z
                    .array(
                      z.object({
                        dnis: z
                          .string()
                          .meta({ description: 'DNIS of the SIP trunk.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the sip trunk.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name assigned to the SIP trunk.' })
                          .exactOptional(),
                        number_prefix: z
                          .string()
                          .meta({ description: 'Prefix of the SIP Connected Audio phone number.' })
                          .exactOptional(),
                        outbound_caller_id: z
                          .string()
                          .meta({ description: 'Outbound caller Id assigned to the trunk.' })
                          .exactOptional(),
                        sip_server_address: z
                          .string()
                          .meta({ description: 'IP address or domain of the SIP trunk.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total number of records returned. ' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  sip_trunks: z
                    .array(
                      z.object({
                        dnis: z
                          .string()
                          .meta({ description: 'DNIS of the SIP trunk.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the sip trunk.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name assigned to the SIP trunk.' })
                          .exactOptional(),
                        number_prefix: z
                          .string()
                          .meta({ description: 'Prefix of the SIP Connected Audio phone number.' })
                          .exactOptional(),
                        outbound_caller_id: z
                          .string()
                          .meta({ description: 'Outbound caller Id assigned to the trunk.' })
                          .exactOptional(),
                        sip_server_address: z
                          .string()
                          .meta({ description: 'IP address or domain of the SIP trunk.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'Total number of records returned. ' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nList of SIP Trunks returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> Request failed because this account is not enrolled in SIP Connected Audio plan.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.\n\n',
        },
      },
      summary: 'List SIP trunks',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/trunks',
    describeRoute({
      description:
        'With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers’ IP telephony network, will be connected over this trunk rather than over the PSTN.<br><br>Use this API to assign SIP trunk(s) that are available on a master account to a sub account. <br><b>Prerequisites:</b><br>\n* The account making this API request must be a master account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'assignSIPTrunks',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    sip_trunks: [
                      {
                        dnis: 'dolore43tr4u',
                        id: 'represdf324fe',
                        name: 'HQ-trunk',
                        number_prefix: '0',
                        sip_server_address: '1.11.123.123',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  sip_trunks: z
                    .array(
                      z.object({
                        dnis: z
                          .string()
                          .meta({
                            description: 'DNIS - identifier for the SIP trunk enabled account.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the SIP trunk.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the SIP trunk.' })
                          .exactOptional(),
                        number_prefix: z
                          .string()
                          .meta({
                            description:
                              'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
                          })
                          .exactOptional(),
                        sip_server_address: z
                          .string()
                          .meta({ description: 'IP Address or domain of the SIP trunk.' })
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
                  sip_trunks: z
                    .array(
                      z.object({
                        dnis: z
                          .string()
                          .meta({
                            description: 'DNIS - identifier for the SIP trunk enabled account.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the SIP trunk.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the SIP trunk.' })
                          .exactOptional(),
                        number_prefix: z
                          .string()
                          .meta({
                            description:
                              'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
                          })
                          .exactOptional(),
                        sip_server_address: z
                          .string()
                          .meta({ description: 'IP Address or domain of the SIP trunk.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nSIP Trunk assigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Request failed because this account is not enrolled in SIP Connected Audio plan.<br>\n* The master account has no sip trunk configs.<br>\n* Invalid parameter: sip_trunks.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.\n\n\n',
        },
      },
      summary: 'Assign SIP trunks',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'json',
      z.object({
        sip_trunks: z
          .array(
            z.object({
              dnis: z
                .string()
                .min(5)
                .max(8)
                .meta({
                  description:
                    'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description:
                    'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                })
                .exactOptional(),
              outbound_caller_id: z
                .string()
                .max(32)
                .meta({ description: 'Assign an outbound caller Id to the trunk.' })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(30)
          .meta({ description: 'Array of one or more SIP Trunk objects. ' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        sip_trunks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  dnis: z
                    .string()
                    .min(5)
                    .max(8)
                    .meta({
                      description:
                        'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description:
                        'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                    })
                    .exactOptional(),
                  outbound_caller_id: z
                    .string()
                    .max(32)
                    .meta({ description: 'Assign an outbound caller Id to the trunk.' })
                    .exactOptional(),
                }),
              )
              .min(1)
              .max(30),
          )
          .meta({ description: 'Array of one or more SIP Trunk objects. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/trunks/:trunkId',
    describeRoute({
      description:
        'Use this API to remove existing SIP trunk of a sub account.<br>\n<br><b>Prerequisites:</b><br>\n* The account making this API request must be a master account with [API Partner Plan](https://zoom.us/plan/api) and SIP Connected Audio Plan.<br><br>\n**Scope:** `sip_trunk:master`',
      operationId: 'deleteSIPTrunk',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'application/xml': { schema: resolver(z.object({})) },
          },
          description: '**HTTP Status Code:** `204` **No Content**<br>\nSIP Trunk deleted.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br> \n* Request failed because this account is not enrolled in SIP Connected Audio plan.<br>\n* Your account does not have the permission to make updates on this account. Only a master account can perform this action on a sub account.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `2001`<br> Account does not exist: {0}.\n\n\n\n',
        },
      },
      summary: 'Delete a SIP trunk',
      tags: ['SIP Connected Audio'],
    }),
    validator('param', z.object({ accountId: z.string(), trunkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/trusted_domains',
    describeRoute({
      description:
        'Get trusted domains of a sub account. To get the trusted domains of a master account, use `me` as the value for the `accountId` path parameter.\n\n**Prerequisites:**<br>\n* The sub account must be a paid account.<br>\n**Scope:** `account:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'accountTrustedDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  trusted_domains: z
                    .array(z.string())
                    .meta({ description: 'List of trusted domains' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  trusted_domains: z
                    .array(z.string())
                    .meta({ description: 'List of trusted domains' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nAccount trusted domains returned<br>\n**Error Code:** `2001`<br> Account does not exist: $subAccountId.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `2001`<br> Account does not exist: $subAccountId.',
        },
      },
      summary: 'Get trusted domains',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/users/:userId/account',
    describeRoute({
      description:
        'Disassociate a user from one Account and move the user to another Account under the same master account. \n\nWith this API, a user under a master account or a sub account can be moved to another sub account within the same master account. To move a user from a master account to a sub account, use `me` as the value for `accountId`. In this scenario, "me" refers to the Account ID of the master account. \n\nTo move a user from one sub account to another sub account, provide the sub account\'s Account ID as the value for `accountId`. \n\n**Prerequisites**:\n* The account should have Pro or a higher plan with master account option enabled.\n* The user whose account needs to be switched should not be an admin or an owner of that account.\n* The user should not have the same [managed domain](https://support.zoom.us/hc/en-us/articles/203395207-What-is-Managed-Domain-) as the account owner.\n\n**Scope:** `user:master`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'switchUserAccount',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: "**HTTP Status Code**: `204`<br>\nUser's account switched successfully.",
        },
        '400': {
          description:
            '**HTTP Status Code**: `400` **Bad Request**<br>\n**Error Code:** `1117`<br> Can not disassociate Admin user',
        },
        '404': {
          description:
            '**HTTP Status Code**: `404` **Not Found**<br>\n\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br><br>\n\n**Error Code:** `1010`<br>\nUser not found on this account.<br>\n\n**Error Code:** `1120`<br> Invite not exist\n\t\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Switch a user's account",
      tags: ['Users'],
    }),
    validator('param', z.object({ accountId: z.string(), userId: z.string() })),
    validator(
      'json',
      z.object({
        account_id: z
          .string()
          .meta({
            description: 'The Account ID of the account to which you would like move the user to.',
          }),
      }),
    ),
    validator(
      'form',
      z.object({
        account_id: z
          .string()
          .meta({
            description: 'The Account ID of the account to which you would like move the user to.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
