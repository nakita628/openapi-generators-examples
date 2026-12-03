import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      accounts: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            account_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account name.' }),
                            ),
                            account_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Account Number of the account.',
                              }),
                            ),
                            account_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account type.' }),
                            ),
                            created_at: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Account creation date and time.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account ID.' }),
                            ),
                            owner_email: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Account owner email.',
                                jsonSchemaExamples: ['john.doe@zoom.us'],
                              }),
                            ),
                            seats: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Account seats.',
                              }),
                            ),
                            subscription_end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'Account subscription end date and time.',
                              }),
                            ),
                            subscription_start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'Account subscription start date and time.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'List of Account objects.' }),
                      ),
                    }).annotate({ description: 'Account object in the account list.' }).fields,
                  }).annotate({ description: 'List of Accounts.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({
                          description:
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                        }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination Object.' }).fields,
                    ...Schema.Struct({
                      accounts: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            account_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account name.' }),
                            ),
                            account_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Account Number of the account.',
                              }),
                            ),
                            account_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account type.' }),
                            ),
                            created_at: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Account creation date and time.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Account ID.' }),
                            ),
                            owner_email: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Account owner email.',
                                jsonSchemaExamples: ['john.doe@zoom.us'],
                              }),
                            ),
                            seats: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Account seats.',
                              }),
                            ),
                            subscription_end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'Account subscription end date and time.',
                              }),
                            ),
                            subscription_start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'Account subscription start date and time.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'List of Account objects.' }),
                      ),
                    }).annotate({ description: 'Account object in the account list.' }).fields,
                  }).annotate({ description: 'List of Accounts.' }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account created date time.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
                    owner_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner email.' }),
                    ),
                    owner_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner ID.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account created date time.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
                    owner_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner email.' }),
                    ),
                    owner_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner ID.' }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
            }),
          ),
          email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: "User's email address." }),
          first_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "User's first name." }),
          last_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "User's last name." }),
          options: Schema.Struct({
            billing_auto_renew: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Toggle whether automatic billing renewal is on or off.',
              }),
            ),
            meeting_connector_list: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
              }),
            ),
            pay_mode: Schema.Literals(['master', 'sub'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
              .annotate({
                description:
                  'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
              }),
            room_connector_list: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
              }),
            ),
            share_mc: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            }),
            share_rc: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            }),
          }).annotate({ description: 'Account options object.' }),
          password: Schema.String.annotate({
            description:
              "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
          }),
        }).annotate({
          description:
            "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
            }),
          ),
          email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: "User's email address." }),
          first_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "User's first name." }),
          last_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: "User's last name." }),
          options: Schema.Struct({
            billing_auto_renew: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description: 'Toggle whether automatic billing renewal is on or off.',
                }),
            ),
            meeting_connector_list: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({
                description:
                  'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
              }),
            ),
            pay_mode: Schema.Literals(['master', 'sub'])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('master')))
              .annotate({
                description:
                  'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
              }),
            room_connector_list: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({
                description:
                  'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
              }),
            ),
            share_mc: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
              }),
            share_rc: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
              }),
          }).annotate({ description: 'Account options object.' }),
          password: Schema.String.annotate({
            description:
              "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
          }),
        }).annotate({
          description:
            "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Account creation date and time.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
                    options: Schema.Struct({
                      billing_auto_renew: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Toggle whether automatic billing renewal is on or off.',
                        }),
                      ),
                      meeting_connector_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                        }),
                      ),
                      pay_mode: Schema.Literals(['master', 'sub'])
                        .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
                        .annotate({
                          description:
                            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                        }),
                      room_connector_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                        }),
                      ),
                      share_mc: Schema.Boolean.pipe(
                        Schema.withDecodingDefault(Effect.succeed(false)),
                      ).annotate({
                        description:
                          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                      }),
                      share_rc: Schema.Boolean.pipe(
                        Schema.withDecodingDefault(Effect.succeed(false)),
                      ).annotate({
                        description:
                          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                      }),
                    }).annotate({ description: 'Account options object.' }),
                    owner_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner email.' }),
                    ),
                    owner_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner ID.' }),
                    ),
                    vanity_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account Vanity URL' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Account creation date and time.' }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
                    options: Schema.Struct({
                      billing_auto_renew: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Toggle whether automatic billing renewal is on or off.',
                        }),
                      ),
                      meeting_connector_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                        }),
                      ),
                      pay_mode: Schema.Literals(['master', 'sub'])
                        .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
                        .annotate({
                          description:
                            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
                        }),
                      room_connector_list: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                        }),
                      ),
                      share_mc: Schema.Boolean.pipe(
                        Schema.withDecodingDefault(Effect.succeed(false)),
                      ).annotate({
                        description:
                          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
                      }),
                      share_rc: Schema.Boolean.pipe(
                        Schema.withDecodingDefault(Effect.succeed(false)),
                      ).annotate({
                        description:
                          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
                      }),
                    }).annotate({ description: 'Account options object.' }),
                    owner_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner email.' }),
                    ),
                    owner_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account owner ID.' }),
                    ),
                    vanity_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Account Vanity URL' }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.String.annotate({ description: "Billing Contact's address." }),
                    apt: Schema.optionalKey(
                      Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
                    ),
                    city: Schema.String.annotate({ description: "Billing Contact's city." }),
                    country: Schema.String.annotate({
                      description:
                        "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                    }),
                    email: Schema.String.annotate({
                      description: "Billing Contact's email address.",
                    }),
                    first_name: Schema.String.annotate({
                      description: "Billing Contact's first name.",
                    }),
                    last_name: Schema.String.annotate({
                      description: "Billing Contact's last name.",
                    }),
                    phone_number: Schema.String.annotate({
                      description: "Billing Contact's phone number.",
                    }),
                    state: Schema.String.annotate({ description: "Billing Contact's state." }),
                    zip: Schema.String.annotate({
                      description: "Billing Contact's zip/postal code.",
                    }),
                  }).annotate({ description: 'Billing Contact object.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.String.annotate({ description: "Billing Contact's address." }),
                    apt: Schema.optionalKey(
                      Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
                    ),
                    city: Schema.String.annotate({ description: "Billing Contact's city." }),
                    country: Schema.String.annotate({
                      description:
                        "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                    }),
                    email: Schema.String.annotate({
                      description: "Billing Contact's email address.",
                    }),
                    first_name: Schema.String.annotate({
                      description: "Billing Contact's first name.",
                    }),
                    last_name: Schema.String.annotate({
                      description: "Billing Contact's last name.",
                    }),
                    phone_number: Schema.String.annotate({
                      description: "Billing Contact's phone number.",
                    }),
                    state: Schema.String.annotate({ description: "Billing Contact's state." }),
                    zip: Schema.String.annotate({
                      description: "Billing Contact's zip/postal code.",
                    }),
                  }).annotate({ description: 'Billing Contact object.' }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's address." }),
          ),
          apt: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's city." }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's country." }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's email address." }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's last name." }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's phone number." }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's state." }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
          ),
        }).annotate({ description: 'Billing Contact object.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's address." }),
          ),
          apt: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's city." }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's country." }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's email address." }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's last name." }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's phone number." }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's state." }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
          ),
        }).annotate({ description: 'Billing Contact object.' }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    currency: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Currency used in the invoice.' }),
                    ),
                    invoices: Schema.Array(
                      Schema.Struct({
                        balance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                          }),
                        ),
                        due_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The date by which the payment for this invoice is due.\n\n',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique identifier of the invoice.',
                          }),
                        ),
                        invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The date when the invoice was generated.\n',
                          }),
                        ),
                        invoice_number: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Invoice number.' }),
                        ),
                        status: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('"Draft"')),
                        ).annotate({ description: 'Status of the invoice.' }),
                        target_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                          }),
                        ),
                        tax_amount: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Tax amount.' }),
                        ),
                        total_amount: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Total invoice amount.' }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    currency: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Currency used in the invoice.' }),
                    ),
                    invoices: Schema.Array(
                      Schema.Struct({
                        balance: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                          }),
                        ),
                        due_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The date by which the payment for this invoice is due.\n\n',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique identifier of the invoice.',
                          }),
                        ),
                        invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The date when the invoice was generated.\n',
                          }),
                        ),
                        invoice_number: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Invoice number.' }),
                        ),
                        status: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('"Draft"')),
                        ).annotate({ description: 'Status of the invoice.' }),
                        target_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                          }),
                        ),
                        tax_amount: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Tax amount.' }),
                        ),
                        total_amount: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Total invoice amount.' }),
                        ),
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balance: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Billing currency.' }),
                    ),
                    due_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date by which the payment for this invoice is due.\n\n',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the invoice.' }),
                    ),
                    invoice_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date when the invoice was generated.\n',
                      }),
                    ),
                    invoice_items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          charge_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Description for the charge.' }),
                          ),
                          charge_number: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Identifier for the charge.' }),
                          ),
                          charge_type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Charge type.' }),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Billing end date.' }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity.',
                            }),
                          ),
                          start_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Billing start date.' }),
                          ),
                          tax_amount: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Tax amount.' }),
                          ),
                          total_amount: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Total amount.' }),
                          ),
                        }),
                      ),
                    ),
                    invoice_number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Invoice number.' }),
                    ),
                    status: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('"Draft"')),
                    ).annotate({ description: 'Status of the invoice.' }),
                    target_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                      }),
                    ),
                    tax_amount: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Tax amount.' }),
                    ),
                    total_amount: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Total invoice amount.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balance: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Billing currency.' }),
                    ),
                    due_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date by which the payment for this invoice is due.\n\n',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the invoice.' }),
                    ),
                    invoice_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date when the invoice was generated.\n',
                      }),
                    ),
                    invoice_items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          charge_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Description for the charge.' }),
                          ),
                          charge_number: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Identifier for the charge.' }),
                          ),
                          charge_type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Charge type.' }),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Billing end date.' }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity.',
                            }),
                          ),
                          start_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Billing start date.' }),
                          ),
                          tax_amount: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Tax amount.' }),
                          ),
                          total_amount: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Total amount.' }),
                          ),
                        }),
                      ),
                    ),
                    invoice_number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Invoice number.' }),
                    ),
                    status: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('"Draft"')),
                    ).annotate({ description: 'Status of the invoice.' }),
                    target_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
                      }),
                    ),
                    tax_amount: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Tax amount.' }),
                    ),
                    total_amount: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Total invoice amount.' }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, invoiceId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      email_notification: Schema.optionalKey(
                        Schema.Struct({
                          alternative_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify the alternative host who is set or removed.',
                            }),
                          ),
                          cancel_meeting_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify host and participants when the meeting is cancelled.',
                            }),
                          ),
                          cloud_recording_available_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify host when cloud recording is available.',
                            }),
                          ),
                          jbh_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify host when participants join the meeting before them.',
                            }),
                          ),
                          schedule_for_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            }),
                          ),
                        }),
                      ),
                      in_meeting: Schema.Struct({
                        alert_guest_join: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          }),
                        ),
                        allow_show_zoom_windows: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Show Zoom windows during screen share.',
                          }),
                        ),
                        annotation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          }),
                        ),
                        anonymous_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: '' }),
                        ),
                        attendee_on_hold: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        }),
                        auto_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          }),
                        ),
                        auto_saving_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Automatically save all in-meeting chats.',
                          }),
                        ),
                        breakout_room: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          }),
                        ),
                        chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          }),
                        ),
                        closed_caption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          }),
                        ),
                        co_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          }),
                        ),
                        custom_data_center_regions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
                          }),
                        ),
                        dscp_marking: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
                          }),
                        ),
                        e2e_encryption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Require that all meetings are encrypted using AES.',
                          }),
                        ),
                        entry_exit_chime: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Play sound when participants join or leave.',
                          }),
                        ),
                        far_end_camera_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          }),
                        ),
                        feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          }),
                        ),
                        file_transfer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                          }),
                        ),
                        group_hd: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          }),
                        ),
                        original_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to select original sound during a meeting.',
                          }),
                        ),
                        polling: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          }),
                        ),
                        post_meeting_feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Display end-of-meeting experience feedback survey.',
                          }),
                        ),
                        private_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          }),
                        ),
                        remote_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          }),
                        ),
                        request_permission_to_unmute: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
                          }),
                        ),
                        screen_sharing: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          }),
                        ),
                        sending_default_email_invites: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to invite participants by email only by default.',
                          }),
                        ),
                        show_meeting_control_toolbar: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always show meeting controls during a meeting.',
                          }),
                        ),
                        stereo_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to select stereo audio during a meeting.',
                          }),
                        ),
                        use_html_format_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          }),
                        ),
                        virtual_background: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
                        ),
                        webinar_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
                          }),
                        ),
                        whiteboard: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          }),
                        ),
                      }),
                      recording: Schema.optionalKey(
                        Schema.Struct({
                          account_user_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Make cloud recordings accessible to account members only.',
                            }),
                          ),
                          auto_delete_cmr: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                            }),
                          ),
                          auto_recording: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Record meetings automatically as they start.',
                            }),
                          ),
                          cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts to record and save the meeting / webinar in the cloud.',
                            }),
                          ),
                          cloud_recording_download: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow anyone with a link to the cloud recording to download.',
                            }),
                          ),
                          host_delete_cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            }),
                          ),
                          ip_address_access_control: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                }),
                              ),
                              ip_addresses_or_ranges: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            }),
                          ),
                          local_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts and participants to record the meeting to a local file.',
                            }),
                          ),
                          prevent_host_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            }),
                          ),
                          recording_authentication: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Only authenticated users can view cloud recordings',
                            }),
                          ),
                        }),
                      ),
                      schedule_meeting: Schema.optionalKey(
                        Schema.Struct({
                          audio_type: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Determine how participants can join the audio portion of the meeting.',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            }),
                          ),
                          enforce_login: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Allow only signed-in users to join meetings.\n',
                            }),
                          ),
                          enforce_login_domains: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the domains from which users can join a meeting.\n',
                            }),
                          ),
                          enforce_login_with_domains: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow only signed-in users with specified domains to join meetings.\n',
                            }),
                          ),
                          host_video: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start meetings with host video on.',
                            }),
                          ),
                          join_before_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow participants to join the meeting before the host arrives',
                            }),
                          ),
                          meeting_authentication: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Only authenticated users can join meetings',
                            }),
                          ),
                          not_store_meeting_topic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
                            }),
                          ),
                          participant_video: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start meetings with participant video on.',
                            }),
                          ),
                          require_password_for_instant_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                          require_password_for_pmi_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                          require_password_for_scheduling_new_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                        }),
                      ),
                      telephony: Schema.optionalKey(
                        Schema.Struct({
                          telephony_regions: Schema.optionalKey(Schema.Boolean),
                          third_party_audio: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            }),
                          ),
                        }),
                      ),
                      tsp: Schema.optionalKey(
                        Schema.Struct({
                          call_out: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '' }),
                          ),
                          show_international_numbers_link: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '' }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          auto_security: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            }),
                          ),
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                          meeting_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            }),
                          ),
                          meeting_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Literals([0, 4, 5, 6, 7, 8]),
                              ),
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                }),
                              ),
                              have_upper_and_lower_characters: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            }),
                          ),
                          phone_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            }),
                          ),
                          pmi_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            }),
                          ),
                          require_password_for_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for meetings which have already been scheduled.\n',
                            }),
                          ),
                          require_password_for_scheduled_webinar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for webinars which have already been scheduled.\n',
                            }),
                          ),
                          waiting_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            }),
                          ),
                          waiting_room_settings: Schema.optionalKey(
                            Schema.Struct({
                              participants_to_place_in_waiting_room: Schema.optionalKey(
                                Schema.Literals([0, 1, 2]).annotate({
                                  description:
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                }),
                              ),
                              users_who_can_admit_participants_from_waiting_room:
                                Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  }),
                                ),
                              whitelisted_domains_for_waiting_room: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specify the settings to be applied if waiting room is enabled.',
                            }),
                          ),
                          webinar_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      email_notification: Schema.optionalKey(
                        Schema.Struct({
                          alternative_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify the alternative host who is set or removed.',
                            }),
                          ),
                          cancel_meeting_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify host and participants when the meeting is cancelled.',
                            }),
                          ),
                          cloud_recording_available_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify host when cloud recording is available.',
                            }),
                          ),
                          jbh_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify host when participants join the meeting before them.',
                            }),
                          ),
                          schedule_for_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            }),
                          ),
                        }),
                      ),
                      in_meeting: Schema.Struct({
                        alert_guest_join: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          }),
                        ),
                        allow_show_zoom_windows: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Show Zoom windows during screen share.',
                          }),
                        ),
                        annotation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          }),
                        ),
                        anonymous_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: '' }),
                        ),
                        attendee_on_hold: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        }),
                        auto_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          }),
                        ),
                        auto_saving_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Automatically save all in-meeting chats.',
                          }),
                        ),
                        breakout_room: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          }),
                        ),
                        chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          }),
                        ),
                        closed_caption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          }),
                        ),
                        co_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          }),
                        ),
                        custom_data_center_regions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
                          }),
                        ),
                        dscp_marking: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
                          }),
                        ),
                        e2e_encryption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Require that all meetings are encrypted using AES.',
                          }),
                        ),
                        entry_exit_chime: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Play sound when participants join or leave.',
                          }),
                        ),
                        far_end_camera_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          }),
                        ),
                        feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          }),
                        ),
                        file_transfer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                          }),
                        ),
                        group_hd: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          }),
                        ),
                        original_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to select original sound during a meeting.',
                          }),
                        ),
                        polling: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          }),
                        ),
                        post_meeting_feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Display end-of-meeting experience feedback survey.',
                          }),
                        ),
                        private_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          }),
                        ),
                        remote_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          }),
                        ),
                        request_permission_to_unmute: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
                          }),
                        ),
                        screen_sharing: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          }),
                        ),
                        sending_default_email_invites: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to invite participants by email only by default.',
                          }),
                        ),
                        show_meeting_control_toolbar: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always show meeting controls during a meeting.',
                          }),
                        ),
                        stereo_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to select stereo audio during a meeting.',
                          }),
                        ),
                        use_html_format_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          }),
                        ),
                        virtual_background: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
                        ),
                        webinar_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
                          }),
                        ),
                        whiteboard: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          }),
                        ),
                      }),
                      recording: Schema.optionalKey(
                        Schema.Struct({
                          account_user_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Make cloud recordings accessible to account members only.',
                            }),
                          ),
                          auto_delete_cmr: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                            }),
                          ),
                          auto_recording: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Record meetings automatically as they start.',
                            }),
                          ),
                          cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts to record and save the meeting / webinar in the cloud.',
                            }),
                          ),
                          cloud_recording_download: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow anyone with a link to the cloud recording to download.',
                            }),
                          ),
                          host_delete_cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            }),
                          ),
                          ip_address_access_control: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                }),
                              ),
                              ip_addresses_or_ranges: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            }),
                          ),
                          local_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts and participants to record the meeting to a local file.',
                            }),
                          ),
                          prevent_host_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            }),
                          ),
                          recording_authentication: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Only authenticated users can view cloud recordings',
                            }),
                          ),
                        }),
                      ),
                      schedule_meeting: Schema.optionalKey(
                        Schema.Struct({
                          audio_type: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Determine how participants can join the audio portion of the meeting.',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            }),
                          ),
                          enforce_login: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Allow only signed-in users to join meetings.\n',
                            }),
                          ),
                          enforce_login_domains: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the domains from which users can join a meeting.\n',
                            }),
                          ),
                          enforce_login_with_domains: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow only signed-in users with specified domains to join meetings.\n',
                            }),
                          ),
                          host_video: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start meetings with host video on.',
                            }),
                          ),
                          join_before_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow participants to join the meeting before the host arrives',
                            }),
                          ),
                          meeting_authentication: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Only authenticated users can join meetings',
                            }),
                          ),
                          not_store_meeting_topic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
                            }),
                          ),
                          participant_video: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start meetings with participant video on.',
                            }),
                          ),
                          require_password_for_instant_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                          require_password_for_pmi_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                          require_password_for_scheduling_new_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                            }),
                          ),
                        }),
                      ),
                      telephony: Schema.optionalKey(
                        Schema.Struct({
                          telephony_regions: Schema.optionalKey(Schema.Boolean),
                          third_party_audio: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            }),
                          ),
                        }),
                      ),
                      tsp: Schema.optionalKey(
                        Schema.Struct({
                          call_out: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '' }),
                          ),
                          show_international_numbers_link: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '' }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          auto_security: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            }),
                          ),
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                          meeting_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            }),
                          ),
                          meeting_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Literals([0, 4, 5, 6, 7, 8]),
                              ),
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                }),
                              ),
                              have_upper_and_lower_characters: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            }),
                          ),
                          phone_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            }),
                          ),
                          pmi_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            }),
                          ),
                          require_password_for_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for meetings which have already been scheduled.\n',
                            }),
                          ),
                          require_password_for_scheduled_webinar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for webinars which have already been scheduled.\n',
                            }),
                          ),
                          waiting_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            }),
                          ),
                          waiting_room_settings: Schema.optionalKey(
                            Schema.Struct({
                              participants_to_place_in_waiting_room: Schema.optionalKey(
                                Schema.Literals([0, 1, 2]).annotate({
                                  description:
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                }),
                              ),
                              users_who_can_admit_participants_from_waiting_room:
                                Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  }),
                                ),
                              whitelisted_domains_for_waiting_room: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specify the settings to be applied if waiting room is enabled.',
                            }),
                          ),
                          webinar_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          option: Schema.optionalKey(Schema.String),
          custom_query_fields: Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email_notification: Schema.optionalKey(
              Schema.Struct({
                alternative_host_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify the alternative host who is set or removed.',
                  }),
                ),
                cancel_meeting_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify host and participants when the meeting is cancelled.',
                  }),
                ),
                cloud_recording_available_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify host when cloud recording is available.',
                  }),
                ),
                jbh_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify host when participants join the meeting before them.',
                  }),
                ),
                schedule_for_host_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  }),
                ),
              }),
            ),
            in_meeting: Schema.Struct({
              alert_guest_join: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                }),
              ),
              allow_show_zoom_windows: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Show Zoom windows during screen share.' }),
              ),
              annotation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                }),
              ),
              anonymous_question_answer: Schema.optionalKey(
                Schema.Boolean.annotate({ description: '' }),
              ),
              attendee_on_hold: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              }),
              auto_answer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                }),
              ),
              auto_saving_chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Automatically save all in-meeting chats.',
                }),
              ),
              breakout_room: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                }),
              ),
              closed_caption: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                }),
              ),
              co_host: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                }),
              ),
              custom_data_center_regions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                }),
              ),
              dscp_marking: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to select stereo audio during a meeting.',
                }),
              ),
              e2e_encryption: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Require that all meetings are encrypted using AES.',
                }),
              ),
              entry_exit_chime: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Play sound when participants join or leave.',
                }),
              ),
              far_end_camera_control: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow another user to take control of the camera during a meeting.',
                }),
              ),
              feedback: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                }),
              ),
              file_transfer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                }),
              ),
              group_hd: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                }),
              ),
              original_audio: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to select original sound during a meeting.',
                }),
              ),
              polling: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                }),
              ),
              post_meeting_feedback: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Display end-of-meeting experience feedback survey.',
                }),
              ),
              private_chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                }),
              ),
              remote_control: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                }),
              ),
              request_permission_to_unmute: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
                }),
              ),
              screen_sharing: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                }),
              ),
              sending_default_email_invites: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to invite participants by email only by default.',
                }),
              ),
              show_meeting_control_toolbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Always show meeting controls during a meeting.',
                }),
              ),
              stereo_audio: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to select stereo audio during a meeting.',
                }),
              ),
              use_html_format_email: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                }),
              ),
              virtual_background: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
              ),
              webinar_question_answer: Schema.optionalKey(
                Schema.Boolean.annotate({ description: '' }),
              ),
              whiteboard: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                }),
              ),
            }),
            recording: Schema.optionalKey(
              Schema.Struct({
                account_user_access_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Make cloud recordings accessible to account members only.',
                  }),
                ),
                auto_delete_cmr: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                  }),
                ),
                auto_recording: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Record meetings automatically as they start.',
                  }),
                ),
                cloud_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow hosts to record and save the meeting / webinar in the cloud.',
                  }),
                ),
                cloud_recording_download: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Allow anyone with a link to the cloud recording to download.',
                  }),
                ),
                host_delete_cloud_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  }),
                ),
                ip_address_access_control: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                      }),
                    ),
                    ip_addresses_or_ranges: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  }),
                ),
                local_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow hosts and participants to record the meeting to a local file.',
                  }),
                ),
                prevent_host_access_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                  }),
                ),
                recording_authentication: Schema.optionalKey(Schema.String),
              }),
            ),
            schedule_meeting: Schema.optionalKey(
              Schema.Struct({
                audio_type: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Determine how participants can join the audio portion of the meeting.',
                  }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  }),
                ),
                enforce_login: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Participants must always sign in before joining the scheduled meeting.',
                  }),
                ),
                enforce_login_domains: Schema.optionalKey(Schema.String),
                enforce_login_with_domains: Schema.optionalKey(Schema.Boolean),
                host_video: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Start meetings with host video on.' }),
                ),
                join_before_host: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Allow participants to join the meeting before the host arrives',
                  }),
                ),
                meeting_authentication: Schema.optionalKey(Schema.Boolean),
                not_store_meeting_topic: Schema.optionalKey(Schema.Boolean),
                participant_video: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Start meetings with participant video on.',
                  }),
                ),
                personal_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                  }),
                ),
                require_password_for_instant_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  }),
                ),
                require_password_for_pmi_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  }),
                ),
                require_password_for_scheduling_new_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  }),
                ),
              }),
            ),
            telephony: Schema.optionalKey(
              Schema.Struct({
                telephony_regions: Schema.optionalKey(Schema.Boolean),
                third_party_audio: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  }),
                ),
              }),
            ),
            tsp: Schema.optionalKey(
              Schema.Struct({
                call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
                show_international_numbers_link: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: '' }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                auto_security: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  }),
                ),
                meeting_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  }),
                ),
                meeting_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.Literals([0, 4, 5, 6, 7, 8]),
                    ),
                    have_letter: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                      }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                      }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                      }),
                    ),
                    have_upper_and_lower_characters: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                      }),
                    ),
                    length: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The minimum length that the meeting/webinar passcode needs to have.',
                      }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                      }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  }),
                ),
                phone_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  }),
                ),
                pmi_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  }),
                ),
                require_password_for_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require a passcode for meetings which have already been scheduled.\n',
                  }),
                ),
                require_password_for_scheduled_webinar: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require a passcode for webinars which have already been scheduled.\n',
                  }),
                ),
                waiting_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  }),
                ),
                waiting_room_settings: Schema.optionalKey(
                  Schema.Struct({
                    participants_to_place_in_waiting_room: Schema.optionalKey(
                      Schema.Literals([0, 1, 2]).annotate({
                        description:
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                      }),
                    ),
                    users_who_can_admit_participants_from_waiting_room: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                      }),
                    ),
                    whitelisted_domains_for_waiting_room: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                      }),
                    ),
                  }).annotate({
                    description: 'Specify the settings to be applied if waiting room is enabled.',
                  }),
                ),
                webinar_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  }),
                ),
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email_notification: Schema.optionalKey(
              Schema.Struct({
                alternative_host_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Notify the alternative host who is set or removed.',
                    }),
                ),
                cancel_meeting_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Notify host and participants when the meeting is cancelled.',
                    }),
                ),
                cloud_recording_available_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Notify host when cloud recording is available.' }),
                ),
                jbh_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Notify host when participants join the meeting before them.',
                    }),
                ),
                schedule_for_host_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                    }),
                ),
              }),
            ),
            in_meeting: Schema.Struct({
              alert_guest_join: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  }),
              ),
              allow_show_zoom_windows: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Show Zoom windows during screen share.' }),
              ),
              annotation: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow participants to use annotation tools to add information to shared screens.',
                  }),
              ),
              anonymous_question_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: '' }),
              ),
              attendee_on_hold: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                .annotate({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                }),
              auto_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  }),
              ),
              auto_saving_chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Automatically save all in-meeting chats.' }),
              ),
              breakout_room: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow host to split meeting participants into separate, smaller rooms.',
                  }),
              ),
              chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow meeting participants to send chat message visible to all participants.',
                  }),
              ),
              closed_caption: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  }),
              ),
              co_host: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  }),
              ),
              custom_data_center_regions: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                  }),
              ),
              dscp_marking: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to select stereo audio during a meeting.',
                  }),
              ),
              e2e_encryption: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Require that all meetings are encrypted using AES.' }),
              ),
              entry_exit_chime: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Play sound when participants join or leave.',
                }),
              ),
              far_end_camera_control: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow another user to take control of the camera during a meeting.',
                  }),
              ),
              feedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Enable users to provide feedback to Zoom at the end of the meeting.',
                  }),
              ),
              file_transfer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                  }),
              ),
              group_hd: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Enable higher quality video for host and participants. This will require more bandwidth.',
                  }),
              ),
              original_audio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to select original sound during a meeting.',
                  }),
              ),
              polling: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  }),
              ),
              post_meeting_feedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Display end-of-meeting experience feedback survey.' }),
              ),
              private_chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow meeting participants to send a private 1:1 message to another participant.',
                  }),
              ),
              remote_control: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  }),
              ),
              request_permission_to_unmute: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
                  }),
              ),
              screen_sharing: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow host and participants to share their screen or content during meetings.',
                  }),
              ),
              sending_default_email_invites: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to invite participants by email only by default.',
                  }),
              ),
              show_meeting_control_toolbar: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Always show meeting controls during a meeting.' }),
              ),
              stereo_audio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to select stereo audio during a meeting.',
                  }),
              ),
              use_html_format_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  }),
              ),
              virtual_background: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Enable virtual background.' }),
              ),
              webinar_question_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: '' }),
              ),
              whiteboard: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow participants to share a whiteboard that includes annotation tools.',
                  }),
              ),
            }),
            recording: Schema.optionalKey(
              Schema.Struct({
                account_user_access_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Make cloud recordings accessible to account members only.',
                    }),
                ),
                auto_delete_cmr: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                    }),
                ),
                auto_recording: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Record meetings automatically as they start.',
                  }),
                ),
                cloud_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow hosts to record and save the meeting / webinar in the cloud.',
                    }),
                ),
                cloud_recording_download: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Allow anyone with a link to the cloud recording to download.',
                    }),
                ),
                host_delete_cloud_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                    }),
                ),
                ip_address_access_control: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        }),
                    ),
                    ip_addresses_or_ranges: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  }),
                ),
                local_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow hosts and participants to record the meeting to a local file.',
                    }),
                ),
                prevent_host_access_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                    }),
                ),
                recording_authentication: Schema.optionalKey(Schema.String),
              }),
            ),
            schedule_meeting: Schema.optionalKey(
              Schema.Struct({
                audio_type: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Determine how participants can join the audio portion of the meeting.',
                    }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                    }),
                ),
                enforce_login: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Participants must always sign in before joining the scheduled meeting.',
                    }),
                ),
                enforce_login_domains: Schema.optionalKey(Schema.String),
                enforce_login_with_domains: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                host_video: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Start meetings with host video on.' }),
                ),
                join_before_host: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Allow participants to join the meeting before the host arrives',
                    }),
                ),
                meeting_authentication: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                not_store_meeting_topic: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                participant_video: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Start meetings with participant video on.' }),
                ),
                personal_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                    }),
                ),
                require_password_for_instant_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    }),
                ),
                require_password_for_pmi_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    }),
                ),
                require_password_for_scheduling_new_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                    }),
                ),
              }),
            ),
            telephony: Schema.optionalKey(
              Schema.Struct({
                telephony_regions: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
                third_party_audio: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to join the meeting using the existing 3rd party audio configuration.',
                    }),
                ),
              }),
            ),
            tsp: Schema.optionalKey(
              Schema.Struct({
                call_out: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: '' }),
                ),
                show_international_numbers_link: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: '' }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                auto_security: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                    }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                    }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    }),
                ),
                meeting_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                    }),
                ),
                meeting_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .pipe(Schema.decodeTo(Schema.Literals([0, 4, 5, 6, 7, 8]))),
                    ),
                    have_letter: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        }),
                    ),
                    have_upper_and_lower_characters: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        }),
                    ),
                    length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The minimum length that the meeting/webinar passcode needs to have.',
                        }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                        }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  }),
                ),
                phone_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                    }),
                ),
                pmi_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                    }),
                ),
                require_password_for_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require a passcode for meetings which have already been scheduled.\n',
                    }),
                ),
                require_password_for_scheduled_webinar: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require a passcode for webinars which have already been scheduled.\n',
                    }),
                ),
                waiting_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                    }),
                ),
                waiting_room_settings: Schema.optionalKey(
                  Schema.Struct({
                    participants_to_place_in_waiting_room: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
                        .annotate({
                          description:
                            '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        }),
                    ),
                    users_who_can_admit_participants_from_waiting_room: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        }),
                    ),
                    whitelisted_domains_for_waiting_room: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                      }),
                    ),
                  }).annotate({
                    description: 'Specify the settings to be applied if waiting room is enabled.',
                  }),
                ),
                webinar_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                    }),
                ),
              }),
            ),
          }),
        ]),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    domains: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          domain: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Domain name.' }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Domain status.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of managed domain objects.' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total records.',
                      }),
                    ),
                  }).annotate({ description: 'List of managed domains.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    domains: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          domain: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Domain name.' }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Domain status.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of managed domain objects.' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total records.',
                      }),
                    ),
                  }).annotate({ description: 'List of managed domains.' }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_auto_renew: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggle whether automatic billing renewal is on or off.',
            }),
          ),
          meeting_connector_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            }),
          ),
          pay_mode: Schema.Literals(['master', 'sub'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
            .annotate({
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
            }),
          room_connector_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            }),
          ),
          share_mc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            },
          ),
          share_rc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            },
          ),
        }).annotate({ description: 'Account options object.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_auto_renew: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Toggle whether automatic billing renewal is on or off.' }),
          ),
          meeting_connector_list: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            }),
          ),
          pay_mode: Schema.Literals(['master', 'sub'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('master')))
            .annotate({
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
            }),
          room_connector_list: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            }),
          ),
          share_mc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            }),
          share_rc: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            }),
        }).annotate({ description: 'Account options object.' }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'Email address of the new owner.' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'Email address of the new owner.' }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byoc: Schema.optionalKey(
            Schema.Struct({
              enable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byoc: Schema.optionalKey(
            Schema.Struct({
              enable: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
                  }),
              ),
            }),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emergency_address: Schema.Struct({
            address_line1: Schema.String.annotate({ description: 'Specify the street address.' }),
            address_line2: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Specify any building number, floor number, or unit number.',
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'City of the emergency address. Required or optional dependent on different countries.',
              }),
            ),
            country: Schema.String.annotate({
              description:
                'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
            }),
            state_code: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'State code of the emergency address. Required or optional dependent on the country and state.',
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Zip code of the emergency address. Required or optional dependent on different countries.',
              }),
            ),
          }).annotate({ description: 'Specify emergency address for the account.' }),
          extension_number: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('800')),
          ).annotate({
            description:
              'Specify extension number that will be associated with the owner of the account.',
          }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emergency_address: Schema.Struct({
            address_line1: Schema.String.annotate({ description: 'Specify the street address.' }),
            address_line2: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Specify any building number, floor number, or unit number.',
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'City of the emergency address. Required or optional dependent on different countries.',
              }),
            ),
            country: Schema.String.annotate({
              description:
                'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
            }),
            state_code: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'State code of the emergency address. Required or optional dependent on the country and state.',
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Zip code of the emergency address. Required or optional dependent on different countries.',
              }),
            ),
          }).annotate({ description: 'Specify emergency address for the account.' }),
          extension_number: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('800')),
          ).annotate({
            description:
              'Specify extension number that will be associated with the owner of the account.',
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          carrier_account: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Carrier account.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the SIP trunk of the sub account.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the SIP trunk.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          carrier_account: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Carrier account.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the SIP trunk of the sub account.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the SIP trunk.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sip_trunks: Schema.Array(
            Schema.Struct({
              carrier_account: Schema.optionalKey(
                Schema.String.annotate({ description: 'The account associated to the carrier.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: "Unique identifier of the master account's SIP trunk.",
                }),
              ),
              name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('master SIP Trunk name')),
              ).annotate({
                description:
                  'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
              }),
            }),
          )
            .check(Schema.isMaxLength(3))
            .annotate({ description: 'SIP trunk configurations.' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sip_trunks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  carrier_account: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The account associated to the carrier.',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Unique identifier of the master account's SIP trunk.",
                    }),
                  ),
                  name: Schema.String.pipe(
                    Schema.withDecodingDefaultType(Effect.succeed('master SIP Trunk name')),
                  ).annotate({
                    description:
                      'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
                  }),
                }),
              ).check(Schema.isMaxLength(3)),
            ),
          ).annotate({ description: 'SIP trunk configurations.' }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipTrunkId: Schema.String, accountId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_account: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account associated with the carrier.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the SIP Trunk.' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_account: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account associated with the carrier.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the SIP Trunk.' }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_audio: Schema.optionalKey(
                      Schema.Struct({
                        callout_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          }),
                        ),
                        ddi_numbers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Dedicated dial-In numbers.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        premium_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        tollfree_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
                      }),
                    ),
                    plan_base: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          next_invoice_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Next invoice date for the plan.',
                            }),
                          ),
                          service_effective_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date at which the plan became effective on the account.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['active', 'cancel', 'expired']).annotate({
                              description: 'Status of the plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ),
                    ),
                    plan_phone: Schema.optionalKey(
                      Schema.Struct({
                        plan_base: Schema.optionalKey(
                          Schema.Struct({
                            callout_countries: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              }),
                            ),
                            next_invoice_date: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Next invoice date for the plan.',
                              }),
                            ),
                            service_effective_date: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Date at which the plan became effective on the account.',
                              }),
                            ),
                            status: Schema.optionalKey(
                              Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                description: 'Status of the plan.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              }),
                            ),
                          }).annotate({ description: 'Additional phone base plans.' }),
                        ),
                        plan_calling: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              next_invoice_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Next invoice date for the plan.',
                                }),
                              ),
                              service_effective_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Date at which the plan became effective on the account.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                  description: 'Status of the plan.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone calling plans.' }),
                        ),
                        plan_number: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              next_invoice_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Next invoice date for the plan.',
                                }),
                              ),
                              service_effective_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Date at which the plan became effective on the account.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                  description: 'Status of the plan.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone number plans.' }),
                        ),
                      }).annotate({ description: 'Phone Plan Object' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Additional Cloud Recording plan.' }),
                    ),
                    plan_recording_next_invoice_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Next invoice date of Additional Cloud Recording plan.',
                      }),
                    ),
                    plan_recording_service_effective_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Plan start date of Additional Cloud Recording plan.',
                      }),
                    ),
                    plan_recording_status: Schema.optionalKey(
                      Schema.Literals(['Active', 'Cancelled']).annotate({
                        description: 'Status of additional Cloud Recording plan.',
                      }),
                    ),
                    plan_room_connector: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          next_invoice_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Next invoice date for the plan.',
                            }),
                          ),
                          service_effective_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date at which the plan became effective on the account.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['active', 'cancel', 'expired']).annotate({
                              description: 'Status of the plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_audio: Schema.optionalKey(
                      Schema.Struct({
                        callout_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          }),
                        ),
                        ddi_numbers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Dedicated dial-In numbers.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        premium_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        tollfree_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
                      }),
                    ),
                    plan_base: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          next_invoice_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Next invoice date for the plan.',
                            }),
                          ),
                          service_effective_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date at which the plan became effective on the account.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['active', 'cancel', 'expired']).annotate({
                              description: 'Status of the plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ),
                    ),
                    plan_phone: Schema.optionalKey(
                      Schema.Struct({
                        plan_base: Schema.optionalKey(
                          Schema.Struct({
                            callout_countries: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              }),
                            ),
                            next_invoice_date: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Next invoice date for the plan.',
                              }),
                            ),
                            service_effective_date: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Date at which the plan became effective on the account.',
                              }),
                            ),
                            status: Schema.optionalKey(
                              Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                description: 'Status of the plan.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              }),
                            ),
                          }).annotate({ description: 'Additional phone base plans.' }),
                        ),
                        plan_calling: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              next_invoice_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Next invoice date for the plan.',
                                }),
                              ),
                              service_effective_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Date at which the plan became effective on the account.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                  description: 'Status of the plan.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone calling plans.' }),
                        ),
                        plan_number: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              next_invoice_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Next invoice date for the plan.',
                                }),
                              ),
                              service_effective_date: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Date at which the plan became effective on the account.',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Literals(['active', 'cancel', 'expired']).annotate({
                                  description: 'Status of the plan.',
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone number plans.' }),
                        ),
                      }).annotate({ description: 'Phone Plan Object' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Additional Cloud Recording plan.' }),
                    ),
                    plan_recording_next_invoice_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Next invoice date of Additional Cloud Recording plan.',
                      }),
                    ),
                    plan_recording_service_effective_date: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Plan start date of Additional Cloud Recording plan.',
                      }),
                    ),
                    plan_recording_status: Schema.optionalKey(
                      Schema.Literals(['Active', 'Cancelled']).annotate({
                        description: 'Status of additional Cloud Recording plan.',
                      }),
                    ),
                    plan_room_connector: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          next_invoice_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Next invoice date for the plan.',
                            }),
                          ),
                          service_effective_date: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Date at which the plan became effective on the account.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['active', 'cancel', 'expired']).annotate({
                              description: 'Status of the plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        next_invoice_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Next invoice date for the plan.',
                          }),
                        ),
                        service_effective_date: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date at which the plan became effective on the account.',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['active', 'cancel', 'expired']).annotate({
                            description: 'Status of the plan.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_audio: Schema.optionalKey(
                      Schema.Struct({
                        callout_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          }),
                        ),
                        ddi_numbers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Dedicated dial-In numbers.',
                          }),
                        ),
                        premium_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          }),
                        ),
                        tollfree_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                      }),
                    ),
                    plan_base: Schema.Struct({
                      hosts: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                      }),
                      type: Schema.String.annotate({
                        description:
                          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                      }),
                    }).annotate({ description: 'Account base plan object.' }),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ).annotate({ description: 'Additional large meeting Plans.' }),
                    ),
                    plan_phone: Schema.optionalKey(
                      Schema.Struct({
                        plan_base: Schema.optionalKey(
                          Schema.Struct({
                            callout_countries: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              }),
                            ),
                          }).annotate({ description: 'Additional phone base plans.' }),
                        ),
                        plan_calling: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone calling plans.' }),
                        ),
                        plan_number: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone number plans.' }),
                        ),
                      }).annotate({ description: 'Phone Plan Object' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Additional cloud recording plan.' }),
                    ),
                    plan_room_connector: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({ description: 'Account plan object.' }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ).annotate({ description: 'Additional webinar plans.' }),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({ description: 'Account plan object.' }),
                    ),
                  }).annotate({ description: 'Account Plans object.' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_audio: Schema.optionalKey(
                      Schema.Struct({
                        callout_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                          }),
                        ),
                        ddi_numbers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Dedicated dial-In numbers.',
                          }),
                        ),
                        premium_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                          }),
                        ),
                        tollfree_countries: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                      }),
                    ),
                    plan_base: Schema.Struct({
                      hosts: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                      }),
                      type: Schema.String.annotate({
                        description:
                          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                      }),
                    }).annotate({ description: 'Account base plan object.' }),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ).annotate({ description: 'Additional large meeting Plans.' }),
                    ),
                    plan_phone: Schema.optionalKey(
                      Schema.Struct({
                        plan_base: Schema.optionalKey(
                          Schema.Struct({
                            callout_countries: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                              }),
                            ),
                          }).annotate({ description: 'Additional phone base plans.' }),
                        ),
                        plan_calling: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone calling plans.' }),
                        ),
                        plan_number: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Additional phone number plans.' }),
                        ),
                      }).annotate({ description: 'Phone Plan Object' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Additional cloud recording plan.' }),
                    ),
                    plan_room_connector: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({ description: 'Account plan object.' }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Account plan number of hosts.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                            }),
                          ),
                        }).annotate({ description: 'Account plan object.' }),
                      ).annotate({ description: 'Additional webinar plans.' }),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Account plan number of hosts.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                          }),
                        ),
                      }).annotate({ description: 'Account plan object.' }),
                    ),
                  }).annotate({ description: 'Account Plans object.' }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            contact: Schema.optionalKey(
              Schema.Struct({
                address: Schema.String.annotate({ description: "Billing Contact's address." }),
                apt: Schema.optionalKey(
                  Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
                ),
                city: Schema.String.annotate({ description: "Billing Contact's city." }),
                country: Schema.String.annotate({
                  description:
                    "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                }),
                email: Schema.String.annotate({ description: "Billing Contact's email address." }),
                first_name: Schema.String.annotate({
                  description: "Billing Contact's first name.",
                }),
                last_name: Schema.String.annotate({ description: "Billing Contact's last name." }),
                phone_number: Schema.String.annotate({
                  description: "Billing Contact's phone number.",
                }),
                state: Schema.String.annotate({ description: "Billing Contact's state." }),
                zip: Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
              }).annotate({ description: 'Billing Contact object.' }),
            ),
          }).fields,
          ...Schema.Struct({
            plan_audio: Schema.optionalKey(
              Schema.Struct({
                callout_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  }),
                ),
                ddi_numbers: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Dedicated dial-In numbers.',
                  }),
                ),
                premium_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                  }),
                ),
                tollfree_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                  }),
                ),
              }).annotate({
                description:
                  'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
              }),
            ),
            plan_base: Schema.Struct({
              hosts: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
              }),
              type: Schema.String.annotate({
                description:
                  'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
            }).annotate({ description: 'Account base plan object.' }),
            plan_large_meeting: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  hosts: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Account plan number of hosts.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    }),
                  ),
                }).annotate({ description: 'Account plan object.' }),
              ).annotate({ description: 'Additional large meeting Plans.' }),
            ),
            plan_phone: Schema.optionalKey(
              Schema.Struct({
                plan_base: Schema.optionalKey(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      }),
                    ),
                  }).annotate({ description: 'Additional phone base plans.' }),
                ),
                plan_calling: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Additional phone calling plans.' }),
                ),
                plan_number: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Additional phone number plans.' }),
                ),
              }).annotate({ description: 'Phone Plan Object' }),
            ),
            plan_recording: Schema.optionalKey(
              Schema.String.annotate({ description: 'Additional cloud recording plan.' }),
            ),
            plan_room_connector: Schema.optionalKey(
              Schema.Struct({
                hosts: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Account plan number of hosts.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
                ),
              }).annotate({ description: 'Account plan object.' }),
            ),
            plan_webinar: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  hosts: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Account plan number of hosts.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    }),
                  ),
                }).annotate({ description: 'Account plan object.' }),
              ).annotate({ description: 'Additional webinar plans.' }),
            ),
            plan_zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                hosts: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Account plan number of hosts.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
                ),
              }).annotate({ description: 'Account plan object.' }),
            ),
          }).annotate({ description: 'Account Plans object.' }).fields,
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            contact: Schema.optionalKey(
              Schema.Struct({
                address: Schema.String.annotate({ description: "Billing Contact's address." }),
                apt: Schema.optionalKey(
                  Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
                ),
                city: Schema.String.annotate({ description: "Billing Contact's city." }),
                country: Schema.String.annotate({
                  description:
                    "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
                }),
                email: Schema.String.annotate({ description: "Billing Contact's email address." }),
                first_name: Schema.String.annotate({
                  description: "Billing Contact's first name.",
                }),
                last_name: Schema.String.annotate({ description: "Billing Contact's last name." }),
                phone_number: Schema.String.annotate({
                  description: "Billing Contact's phone number.",
                }),
                state: Schema.String.annotate({ description: "Billing Contact's state." }),
                zip: Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
              }).annotate({ description: 'Billing Contact object.' }),
            ),
          }).fields,
          ...Schema.Struct({
            plan_audio: Schema.optionalKey(
              Schema.Struct({
                callout_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  }),
                ),
                ddi_numbers: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Dedicated dial-In numbers.' }),
                ),
                premium_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                  }),
                ),
                tollfree_countries: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                  }),
                ),
              }).annotate({
                description:
                  'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
              }),
            ),
            plan_base: Schema.Struct({
              hosts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .annotate({
                  description:
                    'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
                }),
              type: Schema.String.annotate({
                description:
                  'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
            }).annotate({ description: 'Account base plan object.' }),
            plan_large_meeting: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      hosts: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({ description: 'Account plan number of hosts.' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        }),
                      ),
                    }).annotate({ description: 'Account plan object.' }),
                  ),
                ),
              ).annotate({ description: 'Additional large meeting Plans.' }),
            ),
            plan_phone: Schema.optionalKey(
              Schema.Struct({
                plan_base: Schema.optionalKey(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      }),
                    ),
                  }).annotate({ description: 'Additional phone base plans.' }),
                ),
                plan_calling: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).annotate({ description: 'Additional phone calling plans.' }),
                ),
                plan_number: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                            }),
                          ),
                        }),
                      ),
                    ),
                  ).annotate({ description: 'Additional phone number plans.' }),
                ),
              }).annotate({ description: 'Phone Plan Object' }),
            ),
            plan_recording: Schema.optionalKey(
              Schema.String.annotate({ description: 'Additional cloud recording plan.' }),
            ),
            plan_room_connector: Schema.optionalKey(
              Schema.Struct({
                hosts: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Account plan number of hosts.' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
                ),
              }).annotate({ description: 'Account plan object.' }),
            ),
            plan_webinar: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      hosts: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({ description: 'Account plan number of hosts.' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                        }),
                      ),
                    }).annotate({ description: 'Account plan object.' }),
                  ),
                ),
              ).annotate({ description: 'Additional webinar plans.' }),
            ),
            plan_zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                hosts: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Account plan number of hosts.' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  }),
                ),
              }).annotate({ description: 'Account plan object.' }),
            ),
          }).annotate({ description: 'Account Plans object.' }).fields,
        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosts: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of hosts for this plan.',
          }),
          type: Schema.String.annotate({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        }).annotate({ description: 'Account plan object.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Number of hosts for this plan.' }),
          type: Schema.String.annotate({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        }).annotate({ description: 'Account plan object.' }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            hosts: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of hosts for this plan.',
            }),
            type: Schema.String.annotate({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          }).annotate({ description: 'Account plan object.' }),
          Schema.Struct({
            plan_details: Schema.Struct({
              plan_base: Schema.optionalKey(
                Schema.Struct({
                  callout_countries: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                    }),
                  ),
                }).annotate({ description: 'Additional phone base plans.' }),
              ),
              plan_calling: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Additional phone calling plans.' }),
              ),
              plan_number: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Additional phone number plans.' }),
              ),
            }).annotate({ description: 'Phone Plan Object' }),
            type: Schema.String.annotate({ description: 'Zoom Phone Plan `plan_phone`' }),
          }).annotate({ description: 'Zoom Phone Plan Object' }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            hosts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'Number of hosts for this plan.' }),
            type: Schema.String.annotate({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          }).annotate({ description: 'Account plan object.' }),
          Schema.Struct({
            plan_details: Schema.Struct({
              plan_base: Schema.optionalKey(
                Schema.Struct({
                  callout_countries: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                    }),
                  ),
                }).annotate({ description: 'Additional phone base plans.' }),
              ),
              plan_calling: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt()),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                  ),
                ).annotate({ description: 'Additional phone calling plans.' }),
              ),
              plan_number: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt()),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                          }),
                        ),
                      }),
                    ),
                  ),
                ).annotate({ description: 'Additional phone number plans.' }),
              ),
            }).annotate({ description: 'Phone Plan Object' }),
            type: Schema.String.annotate({ description: 'Zoom Phone Plan `plan_phone`' }),
          }).annotate({ description: 'Zoom Phone Plan Object' }),
        ]),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literal('cancel').annotate({
              description:
                'The action that needs to be taken for this sub account. Value must be set to "cancel".',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional comments about the cancellation decision.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Literals([1, 2, 3, 4, 5, 6]).annotate({
              description:
                'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
            }),
          ),
        }).annotate({ description: 'Account plan object' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literal('cancel').annotate({
              description:
                'The action that needs to be taken for this sub account. Value must be set to "cancel".',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional comments about the cancellation decision.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6])))
              .annotate({
                description:
                  'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
              }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
            }),
          ),
        }).annotate({ description: 'Account plan object' }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosts: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
          }),
          type: Schema.String.annotate({
            description:
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        }).annotate({ description: 'Account base plan object.' }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hosts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
            }),
          type: Schema.String.annotate({
            description:
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        }).annotate({ description: 'Account base plan object.' }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({
            description:
              'The action that needs to be taken for this sub account. Value must be set to "cancel".',
          }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional comments about the cancellation decision.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Literals([1, 2, 3, 4, 5, 6]).annotate({
              description:
                'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({
            description:
              'The action that needs to be taken for this sub account. Value must be set to "cancel".',
          }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional comments about the cancellation decision.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6])))
              .annotate({
                description:
                  'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
              }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_base: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of hosts under the base plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Type of the base plan. ' }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total number of usage of this plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'The base plan subscribed for the sub account.' }),
                    ),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of hosts in this plan. ',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Large meeting Plan Type' }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of usages for this account plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Large Meeting Plan' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.Struct({
                        free_storage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording free storage.' }),
                        ),
                        free_storage_usage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Amount of free storage used.' }),
                        ),
                        plan_storage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording plan storage.' }),
                        ),
                        plan_storage_exceed: Schema.optionalKey(Schema.String),
                        plan_storage_usage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording storage usage.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording plan type.' }),
                        ),
                      }).annotate({ description: 'Recording Plan' }),
                    ),
                    plan_united: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of licenses purchased.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the plan.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
                          }),
                        ),
                        usage: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of licenses that are already being used.',
                          }),
                        ),
                      }).annotate({
                        description: '[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                      }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The number of hosts in this plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The type of Webinar plan for the account.',
                            }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total number of plan usage.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Webinar Plan' }),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The number of hosts in this plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'THe plan type for Zoom room plan.',
                            }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total number of usage for this plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Zoom Rooms Plan' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    plan_base: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of hosts under the base plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Type of the base plan. ' }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total number of usage of this plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'The base plan subscribed for the sub account.' }),
                    ),
                    plan_large_meeting: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of hosts in this plan. ',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Large meeting Plan Type' }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of usages for this account plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Large Meeting Plan' }),
                    ),
                    plan_recording: Schema.optionalKey(
                      Schema.Struct({
                        free_storage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording free storage.' }),
                        ),
                        free_storage_usage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Amount of free storage used.' }),
                        ),
                        plan_storage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording plan storage.' }),
                        ),
                        plan_storage_exceed: Schema.optionalKey(Schema.String),
                        plan_storage_usage: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording storage usage.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Recording plan type.' }),
                        ),
                      }).annotate({ description: 'Recording Plan' }),
                    ),
                    plan_united: Schema.optionalKey(
                      Schema.Struct({
                        hosts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of licenses purchased.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the plan.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
                          }),
                        ),
                        usage: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of licenses that are already being used.',
                          }),
                        ),
                      }).annotate({
                        description: '[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.',
                      }),
                    ),
                    plan_webinar: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The number of hosts in this plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The type of Webinar plan for the account.',
                            }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total number of plan usage.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Webinar Plan' }),
                    ),
                    plan_zoom_rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          hosts: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The number of hosts in this plan.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'THe plan type for Zoom room plan.',
                            }),
                          ),
                          usage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total number of usage for this plan.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Zoom Rooms Plan' }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    from: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
                      }),
                    ),
                    meetings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          duration: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The scheduled duration of the meeting.',
                            }),
                          ),
                          host_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'User ID of the user who is set as the host of the meeting.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
                            }),
                          ),
                          recording_count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The total number of recordings retrieved from the account.',
                            }),
                          ),
                          recording_files: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                download_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The URL using which the recording can be downloaded',
                                  }),
                                ),
                                file_size: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description: 'The size of the recording file in bytes.',
                                  }),
                                ),
                                file_type: Schema.optionalKey(
                                  Schema.Literals([
                                    'MP4',
                                    'M4A',
                                    'CHAT',
                                    'TRANSCRIPT',
                                    'CC',
                                    'CSV',
                                    'TB',
                                  ]).annotate({
                                    description:
                                      'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Recording ID. Identifier for the recording.',
                                  }),
                                ),
                                meeting_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Universally unique identifier of the meeting instance that was being recorded.',
                                  }),
                                ),
                                play_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The URL using which recording can be played.',
                                  }),
                                ),
                                recording_end: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The date and time at which the recording ended.',
                                  }),
                                ),
                                recording_start: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The date and time at which the recording started.',
                                  }),
                                ),
                                recording_type: Schema.optionalKey(
                                  Schema.Literals([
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
                                  ]).annotate({
                                    description:
                                      'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                                  }),
                                ),
                                status: Schema.optionalKey(
                                  Schema.Literals(['completed', 'processing']).annotate({
                                    description:
                                      'The status of the recording, either `completed` or `processing`. ',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Recording files object' }),
                          ),
                          start_time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date and time at which the meeting started.',
                            }),
                          ),
                          topic: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Meeting topic.' }),
                          ),
                          total_size: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total size of the meeting in bytes.',
                            }),
                          ),
                          uuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Meetings Object' }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
                      }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Total number of records found for this request across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    from: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
                      }),
                    ),
                    meetings: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          duration: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The scheduled duration of the meeting.',
                            }),
                          ),
                          host_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'User ID of the user who is set as the host of the meeting.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
                            }),
                          ),
                          recording_count: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The total number of recordings retrieved from the account.',
                            }),
                          ),
                          recording_files: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                download_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The URL using which the recording can be downloaded',
                                  }),
                                ),
                                file_size: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description: 'The size of the recording file in bytes.',
                                  }),
                                ),
                                file_type: Schema.optionalKey(
                                  Schema.Literals([
                                    'MP4',
                                    'M4A',
                                    'CHAT',
                                    'TRANSCRIPT',
                                    'CC',
                                    'CSV',
                                    'TB',
                                  ]).annotate({
                                    description:
                                      'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Recording ID. Identifier for the recording.',
                                  }),
                                ),
                                meeting_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Universally unique identifier of the meeting instance that was being recorded.',
                                  }),
                                ),
                                play_url: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The URL using which recording can be played.',
                                  }),
                                ),
                                recording_end: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The date and time at which the recording ended.',
                                  }),
                                ),
                                recording_start: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The date and time at which the recording started.',
                                  }),
                                ),
                                recording_type: Schema.optionalKey(
                                  Schema.Literals([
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
                                  ]).annotate({
                                    description:
                                      'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                                  }),
                                ),
                                status: Schema.optionalKey(
                                  Schema.Literals(['completed', 'processing']).annotate({
                                    description:
                                      'The status of the recording, either `completed` or `processing`. ',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Recording files object' }),
                          ),
                          start_time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date and time at which the meeting started.',
                            }),
                          ),
                          topic: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Meeting topic.' }),
                          ),
                          total_size: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The total size of the meeting in bytes.',
                            }),
                          ),
                          uuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Meetings Object' }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
                      }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Total number of records found for this request across all pages.',
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      email_notification: Schema.optionalKey(
                        Schema.Struct({
                          alternative_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify when an alternative host is set or removed from a meeting.',
                            }),
                          ),
                          cancel_meeting_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host and participants when a meeting is cancelled.',
                            }),
                          ),
                          cloud_recording_avaliable_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify host when cloud recording is available.',
                            }),
                          ),
                          jbh_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host when participants join the meeting before them.',
                            }),
                          ),
                          low_host_count_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify user when host licenses are running low.',
                            }),
                          ),
                          schedule_for_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Notification.' }),
                      ),
                      feature: Schema.optionalKey(
                        Schema.Struct({
                          meeting_capacity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Set the maximum number of participants a host can have in a single meeting.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Feature.' }),
                      ),
                      in_meeting: Schema.Struct({
                        alert_guest_join: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Identify guest participants in a meeting or webinar.',
                          }),
                        ),
                        allow_live_streaming: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
                        ),
                        allow_participants_to_rename: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                          }),
                        ),
                        allow_show_zoom_windows: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Show the Zoom desktop application when sharing screens. ',
                          }),
                        ),
                        annotation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          }),
                        ),
                        anonymous_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow an anonymous Q&A in a webinar.',
                          }),
                        ),
                        attendee_on_hold: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        }),
                        auto_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                          }),
                        ),
                        auto_saving_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                          }),
                        ),
                        breakout_room: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          }),
                        ),
                        chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send a message that is visible to all participants.',
                          }),
                        ),
                        closed_caption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                          }),
                        ),
                        co_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow the host to add co-hosts.',
                          }),
                        ),
                        custom_data_center_regions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          }),
                        ),
                        custom_live_streaming_service: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
                        ),
                        custom_service_instructions: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Custom service instructions.' }),
                        ),
                        data_center_regions: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('EU'),
                            Schema.Literal('HK'),
                            Schema.Literal('AU'),
                            Schema.Literal('IN'),
                            Schema.Literal('TY'),
                            Schema.Literal('CN'),
                            Schema.Literal('US'),
                            Schema.Literal('CA'),
                          ]).annotate({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          }),
                        ),
                        dscp_audio: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({ description: 'DSCP audio.' }),
                        ),
                        dscp_marking: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'DSCP marking.' }),
                        ),
                        dscp_video: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({ description: 'DSCP video.' }),
                        ),
                        e2e_encryption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                          }),
                        ),
                        entry_exit_chime: Schema.optionalKey(
                          Schema.Literals(['host', 'all', 'none']).annotate({
                            description:
                              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                          }),
                        ),
                        far_end_camera_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow another user to take control of your camera during a meeting.',
                          }),
                        ),
                        feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                          }),
                        ),
                        file_transfer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                          }),
                        ),
                        group_hd: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                          }),
                        ),
                        meeting_reactions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                          }),
                        ),
                        original_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to select original sound in their client settings.',
                          }),
                        ),
                        p2p_connetion: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Peer to peer connection while only two people are in a meeting.',
                          }),
                        ),
                        p2p_ports: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Peer to peer listening ports range.',
                          }),
                        ),
                        polling: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Add "Polls" to the meeting controls.',
                          }),
                        ),
                        ports_range: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('')),
                        ).annotate({
                          description:
                            'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                        }),
                        post_meeting_feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Display a thumbs up or down survey at the end of each meeting.',
                          }),
                        ),
                        private_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow a meeting participant to send a private message to another participant.',
                          }),
                        ),
                        record_play_own_voice: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Record and play their own voice.',
                          }),
                        ),
                        remote_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to request remote control.',
                          }),
                        ),
                        request_permission_to_unmute: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                          }),
                        ),
                        screen_sharing: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
                        ),
                        sending_default_email_invites: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only show the default email when sending email invites.',
                          }),
                        ),
                        show_a_join_from_your_browser_link: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                          }),
                        ),
                        show_meeting_control_toolbar: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always show the meeting control toolbar.',
                          }),
                        ),
                        stereo_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to select stereo audio in their client settings.',
                          }),
                        ),
                        use_html_format_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Use HTML formatted email for the Outlook plugin.',
                          }),
                        ),
                        virtual_background: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                          }),
                        ),
                        virtual_background_settings: Schema.optionalKey(
                          Schema.Struct({
                            allow_upload_custom: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Allow users to upload custom backgrounds.',
                              }),
                            ),
                            allow_videos: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Allow use of videos for virtual backgrounds.',
                              }),
                            ),
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Enable virtual background.',
                              }),
                            ),
                            files: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Unique identifier of the file.',
                                    }),
                                  ),
                                  is_default: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File name.' }),
                                  ),
                                  size: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File size.' }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File type.' }),
                                  ),
                                }),
                              ),
                            ),
                          }).annotate({ description: 'Settings to manage virtual background.' }),
                        ),
                        watermark: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Add a watermark when viewing a shared screen.',
                          }),
                        ),
                        webinar_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
                        ),
                        whiteboard: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          }),
                        ),
                        who_can_share_screen: Schema.optionalKey(
                          Schema.Literals(['host', 'all']).annotate({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          }),
                        ),
                        who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
                          Schema.Literals(['host', 'all']).annotate({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          }),
                        ),
                        workplace_by_facebook: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
                        ),
                      }).annotate({ description: 'Account Settings: In Meeting.' }),
                      integration: Schema.optionalKey(
                        Schema.Struct({
                          box: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Box account.',
                            }),
                          ),
                          dropbox: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                            }),
                          ),
                          google_calendar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Enable meetings to be scheduled using Google Calendar.',
                            }),
                          ),
                          google_drive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                            }),
                          ),
                          kubi: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users to control a connected Kubi device from within a Zoom meeting.',
                            }),
                          ),
                          microsoft_one_drive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Integration.' }),
                      ),
                      profile: Schema.optionalKey(
                        Schema.Struct({
                          recording_storage_location: Schema.optionalKey(
                            Schema.Struct({
                              allowed_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Abbreviated country code.',
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      recording: Schema.optionalKey(
                        Schema.Struct({
                          account_user_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                            }),
                          ),
                          allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                            }),
                          ),
                          archive: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Enable the archiving feature.',
                                }),
                              ),
                              settings: Schema.optionalKey(
                                Schema.Struct({
                                  audio_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include in-meeting and/or in-webinar audio in the archive.',
                                    }),
                                  ),
                                  cc_transcript_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include closed caption or transcript in the archive.',
                                    }),
                                  ),
                                  chat_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'Include in-meeting chat in the archive.',
                                    }),
                                  ),
                                  chat_with_sender_email: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'Include user email in in-meeting chat file.',
                                    }),
                                  ),
                                  video_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include in-meeting and/or in-webinar video in the archive.',
                                    }),
                                  ),
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([1, 2, 3]).annotate({
                                  description:
                                    'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                                }),
                              ),
                            }).annotate({
                              description:
                                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                            }),
                          ),
                          auto_delete_cmr: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                            }),
                          ),
                          auto_delete_cmr_days: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                            }),
                          ),
                          auto_recording: Schema.optionalKey(
                            Schema.Literals(['local', 'cloud', 'none']).annotate({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            }),
                          ),
                          cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts to record and save the meeting in the cloud.',
                            }),
                          ),
                          cloud_recording_download: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
                          ),
                          cloud_recording_download_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Only the host can download cloud recordings.',
                            }),
                          ),
                          host_delete_cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                            }),
                          ),
                          ip_address_access_control: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                }),
                              ),
                              ip_addresses_or_ranges: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            }),
                          ),
                          local_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts and participants to record the meeting using a local file.',
                            }),
                          ),
                          prevent_host_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                            }),
                          ),
                          record_audio_file: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
                          ),
                          record_gallery_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Record the gallery view with a shared screen.',
                            }),
                          ),
                          record_speaker_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Record the active speaker with a shared screen.',
                            }),
                          ),
                          recording_audio_transcript: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                            }),
                          ),
                          recording_disclaimer: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Show a disclaimer to participants before a recording starts\n',
                            }),
                          ),
                          recording_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one special character(!, @, #..).',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isLessThanOrEqualTo(10),
                                ).annotate({
                                  description: 'Minimum required length for the password.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain only numeric characters.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                            }),
                          ),
                          required_password_for_existing_cloud_recordings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode to access existing cloud recordings.',
                            }),
                          ),
                          save_chat_text: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Save the chat text from the meeting.',
                            }),
                          ),
                          show_timestamp: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Add a timestamp to the recording.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Recording.' }),
                      ),
                      schedule_meeting: Schema.Struct({
                        audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                          .annotate({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                          }),
                        enforce_login: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only Zoom users who are signed in can join meetings.',
                          }),
                        ),
                        enforce_login_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Only signed in users with a specified domain can join the meeting. ',
                          }),
                        ),
                        enforce_login_with_domains: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Only signed in users with a specific domain can join meetings.',
                          }),
                        ),
                        force_pmi_jbh_password: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for Personal Meetings if attendees can join before host.',
                          }),
                        ),
                        host_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start meetings with the host video on.',
                          }),
                        ),
                        join_before_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to join the meeting before the host arrives.',
                          }),
                        ),
                        meeting_password_requirement: Schema.optionalKey(
                          Schema.Struct({
                            consecutive_characters_length: Schema.optionalKey(
                              Schema.Literals([0, 4, 5, 6, 7, 8]),
                            ),
                            have_letter: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                              }),
                            ),
                            have_number: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                              }),
                            ),
                            have_special_character: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                              }),
                            ),
                            have_upper_and_lower_characters: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                              }),
                            ),
                            length: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The minimum length that the meeting/webinar password needs to have.',
                              }),
                            ),
                            only_allow_numeric: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must only contain numbers and no other characters.',
                              }),
                            ),
                            weak_enhance_detection: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, users will be informed if the provided password is weak.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          }),
                        ),
                        not_store_meeting_topic: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always display "Zoom Meeting" as the meeting topic.',
                          }),
                        ),
                        participant_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                          }),
                        ),
                        personal_meeting: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          }),
                        ),
                        require_password_for_instant_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          }),
                        ),
                        require_password_for_pmi_meetings: Schema.optionalKey(
                          Schema.Literals(['jbh_only', 'all', 'none']).annotate({
                            description:
                              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          }),
                        ),
                        require_password_for_scheduled_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          }),
                        ),
                        require_password_for_scheduling_new_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          }),
                        ),
                        use_pmi_for_instant_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                          }),
                        ),
                        use_pmi_for_scheduled_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                          }),
                        ),
                      }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
                      security: Schema.optionalKey(
                        Schema.Struct({
                          admin_change_name_pic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Only account administrators can change a user's username and picture.",
                            }),
                          ),
                          hide_billing_info: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Hide billing information.' }),
                          ),
                          import_photos_from_devices: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to import photos from a photo library on a  device.',
                            }),
                          ),
                          password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                                }),
                              ),
                              minimum_password_length: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(8),
                                  Schema.isLessThanOrEqualTo(14),
                                ).annotate({
                                  description:
                                    'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                                }),
                              ),
                            }).annotate({
                              description:
                                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                            }),
                          ),
                          sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                            }),
                          ),
                          sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                            }),
                          ),
                          sign_in_with_two_factor_auth: Schema.optionalKey(
                            Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                              description:
                                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                            }),
                          ),
                          sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                            }),
                          ),
                          sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                        }),
                      ),
                      telephony: Schema.optionalKey(
                        Schema.Struct({
                          audio_conference_info: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Third party audio conference info.',
                            }),
                          ),
                          telephony_regions: Schema.optionalKey(
                            Schema.Struct({
                              allowed_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Telephony region options provided by Zoom to select from.',
                                }),
                              ),
                              selection_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Indicates where most of the participants call into or call from duriing a meeting.',
                            }),
                          ),
                          third_party_audio: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Users can join the meeting using the existing third party audio configuration.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Telephony.' }),
                      ),
                      tsp: Schema.optionalKey(
                        Schema.Struct({
                          call_out: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Call Out' }),
                          ),
                          call_out_countries: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Call Out Countries/Regions',
                            }),
                          ),
                          display_toll_free_numbers: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
                          ),
                          show_international_numbers_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Show international numbers link on the invitation email',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: TSP.' }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          auto_start_stop_scheduled_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Automatic start and stop for scheduled meetings.',
                            }),
                          ),
                          cmr_for_instant_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Cloud recording for instant meetings.',
                            }),
                          ),
                          force_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Shift all meetings to private.',
                            }),
                          ),
                          hide_host_information: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Hide host and meeting ID from private meetings.',
                            }),
                          ),
                          list_meetings_with_calendar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Display meeting list with calendar integration.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start AirPlay service manually.',
                            }),
                          ),
                          ultrasonic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatic direct sharing using an ultrasonic proximity signal.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
                          ),
                          zr_post_meeting_feedback: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Zoom Room post meeting feedback.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
                      ),
                    }),
                    Schema.Union([
                      Schema.Struct({
                        authentication_options: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              default_option: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Authentication default option',
                                }),
                              ),
                              domains: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication domians' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication id' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication name' }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([
                                  'enforce_login',
                                  'enforce_login_with_same_account',
                                  'enforce_login_with_domains',
                                ]).annotate({
                                  description:
                                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                                }),
                              ),
                              visible: Schema.optionalKey(
                                Schema.Boolean.annotate({ description: 'Authentication visible' }),
                              ),
                            }),
                          ).annotate({ description: 'Meeting Authentication Options' }),
                        ),
                        meeting_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only authenticated users can join meetings',
                          }),
                        ),
                      }),
                      Schema.Struct({
                        authentication_options: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              default_option: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Authentication default option',
                                }),
                              ),
                              domains: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication domians' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication id' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication name' }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([
                                  'internally',
                                  'enforce_login',
                                  'enforce_login_with_domains',
                                ]).annotate({ description: 'Authentication type' }),
                              ),
                              visible: Schema.optionalKey(
                                Schema.Boolean.annotate({ description: 'Authentication visible' }),
                              ),
                            }),
                          ),
                        ),
                        recording_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only authenticated users can view cloud recordings',
                          }),
                        ),
                      }),
                    ]),
                    Schema.Struct({
                      admin_change_name_pic: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Only account administrators can change a user's username and picture.",
                        }),
                      ),
                      hide_billing_info: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Hide billing information.' }),
                      ),
                      import_photos_from_devices: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Allow users to import photos from a photo library on a  device.',
                        }),
                      ),
                      password_requirement: Schema.optionalKey(
                        Schema.Struct({
                          consecutive_characters_length: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                            }),
                          ),
                          have_special_character: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                            }),
                          ),
                          minimum_password_length: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(8),
                              Schema.isLessThanOrEqualTo(14),
                            ).annotate({
                              description:
                                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                            }),
                          ),
                          weak_enhance_detection: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                            }),
                          ),
                        }).annotate({
                          description:
                            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                        }),
                      ),
                      sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                        }),
                      ),
                      sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                        }),
                      ),
                      sign_in_with_two_factor_auth: Schema.optionalKey(
                        Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                          description:
                            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                        }),
                      ),
                      sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                        }),
                      ),
                      sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                        }),
                      ),
                    }).annotate({
                      description:
                        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                    }),
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          auto_security: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            }),
                          ),
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                          meeting_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            }),
                          ),
                          meeting_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Literals([0, 4, 5, 6, 7, 8]),
                              ),
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                }),
                              ),
                              have_upper_and_lower_characters: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            }),
                          ),
                          phone_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            }),
                          ),
                          pmi_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            }),
                          ),
                          require_password_for_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for meetings which have already been scheduled.\n',
                            }),
                          ),
                          require_password_for_scheduled_webinar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for webinars which have already been scheduled.\n',
                            }),
                          ),
                          waiting_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            }),
                          ),
                          waiting_room_settings: Schema.optionalKey(
                            Schema.Struct({
                              participants_to_place_in_waiting_room: Schema.optionalKey(
                                Schema.Literals([0, 1, 2]).annotate({
                                  description:
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                }),
                              ),
                              users_who_can_admit_participants_from_waiting_room:
                                Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  }),
                                ),
                              whitelisted_domains_for_waiting_room: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specify the settings to be applied if waiting room is enabled.',
                            }),
                          ),
                          webinar_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      email_notification: Schema.optionalKey(
                        Schema.Struct({
                          alternative_host_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify when an alternative host is set or removed from a meeting.',
                            }),
                          ),
                          cancel_meeting_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host and participants when a meeting is cancelled.',
                            }),
                          ),
                          cloud_recording_avaliable_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify host when cloud recording is available.',
                            }),
                          ),
                          jbh_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host when participants join the meeting before them.',
                            }),
                          ),
                          low_host_count_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Notify user when host licenses are running low.',
                            }),
                          ),
                          schedule_for_reminder: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Notification.' }),
                      ),
                      feature: Schema.optionalKey(
                        Schema.Struct({
                          meeting_capacity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Set the maximum number of participants a host can have in a single meeting.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Feature.' }),
                      ),
                      in_meeting: Schema.Struct({
                        alert_guest_join: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Identify guest participants in a meeting or webinar.',
                          }),
                        ),
                        allow_live_streaming: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
                        ),
                        allow_participants_to_rename: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                          }),
                        ),
                        allow_show_zoom_windows: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Show the Zoom desktop application when sharing screens. ',
                          }),
                        ),
                        annotation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          }),
                        ),
                        anonymous_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow an anonymous Q&A in a webinar.',
                          }),
                        ),
                        attendee_on_hold: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                        }),
                        auto_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                          }),
                        ),
                        auto_saving_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                          }),
                        ),
                        breakout_room: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          }),
                        ),
                        chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow meeting participants to send a message that is visible to all participants.',
                          }),
                        ),
                        closed_caption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                          }),
                        ),
                        co_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow the host to add co-hosts.',
                          }),
                        ),
                        custom_data_center_regions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          }),
                        ),
                        custom_live_streaming_service: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
                        ),
                        custom_service_instructions: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Custom service instructions.' }),
                        ),
                        data_center_regions: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('EU'),
                            Schema.Literal('HK'),
                            Schema.Literal('AU'),
                            Schema.Literal('IN'),
                            Schema.Literal('TY'),
                            Schema.Literal('CN'),
                            Schema.Literal('US'),
                            Schema.Literal('CA'),
                          ]).annotate({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          }),
                        ),
                        dscp_audio: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({ description: 'DSCP audio.' }),
                        ),
                        dscp_marking: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'DSCP marking.' }),
                        ),
                        dscp_video: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1),
                            Schema.isLessThanOrEqualTo(63),
                          ).annotate({ description: 'DSCP video.' }),
                        ),
                        e2e_encryption: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                          }),
                        ),
                        entry_exit_chime: Schema.optionalKey(
                          Schema.Literals(['host', 'all', 'none']).annotate({
                            description:
                              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                          }),
                        ),
                        far_end_camera_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow another user to take control of your camera during a meeting.',
                          }),
                        ),
                        feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                          }),
                        ),
                        file_transfer: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                          }),
                        ),
                        group_hd: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                          }),
                        ),
                        meeting_reactions: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                          }),
                        ),
                        original_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to select original sound in their client settings.',
                          }),
                        ),
                        p2p_connetion: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Peer to peer connection while only two people are in a meeting.',
                          }),
                        ),
                        p2p_ports: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Peer to peer listening ports range.',
                          }),
                        ),
                        polling: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Add "Polls" to the meeting controls.',
                          }),
                        ),
                        ports_range: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('')),
                        ).annotate({
                          description:
                            'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
                        }),
                        post_meeting_feedback: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Display a thumbs up or down survey at the end of each meeting.',
                          }),
                        ),
                        private_chat: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow a meeting participant to send a private message to another participant.',
                          }),
                        ),
                        record_play_own_voice: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Record and play their own voice.',
                          }),
                        ),
                        remote_control: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Allow users to request remote control.',
                          }),
                        ),
                        request_permission_to_unmute: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                          }),
                        ),
                        screen_sharing: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
                        ),
                        sending_default_email_invites: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only show the default email when sending email invites.',
                          }),
                        ),
                        show_a_join_from_your_browser_link: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                          }),
                        ),
                        show_meeting_control_toolbar: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always show the meeting control toolbar.',
                          }),
                        ),
                        stereo_audio: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to select stereo audio in their client settings.',
                          }),
                        ),
                        use_html_format_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Use HTML formatted email for the Outlook plugin.',
                          }),
                        ),
                        virtual_background: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                          }),
                        ),
                        virtual_background_settings: Schema.optionalKey(
                          Schema.Struct({
                            allow_upload_custom: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Allow users to upload custom backgrounds.',
                              }),
                            ),
                            allow_videos: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Allow use of videos for virtual backgrounds.',
                              }),
                            ),
                            enable: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Enable virtual background.',
                              }),
                            ),
                            files: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Unique identifier of the file.',
                                    }),
                                  ),
                                  is_default: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File name.' }),
                                  ),
                                  size: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File size.' }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'File type.' }),
                                  ),
                                }),
                              ),
                            ),
                          }).annotate({ description: 'Settings to manage virtual background.' }),
                        ),
                        watermark: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Add a watermark when viewing a shared screen.',
                          }),
                        ),
                        webinar_question_answer: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
                        ),
                        whiteboard: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          }),
                        ),
                        who_can_share_screen: Schema.optionalKey(
                          Schema.Literals(['host', 'all']).annotate({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          }),
                        ),
                        who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
                          Schema.Literals(['host', 'all']).annotate({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          }),
                        ),
                        workplace_by_facebook: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
                        ),
                      }).annotate({ description: 'Account Settings: In Meeting.' }),
                      integration: Schema.optionalKey(
                        Schema.Struct({
                          box: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Box account.',
                            }),
                          ),
                          dropbox: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                            }),
                          ),
                          google_calendar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Enable meetings to be scheduled using Google Calendar.',
                            }),
                          ),
                          google_drive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                            }),
                          ),
                          kubi: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users to control a connected Kubi device from within a Zoom meeting.',
                            }),
                          ),
                          microsoft_one_drive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Integration.' }),
                      ),
                      profile: Schema.optionalKey(
                        Schema.Struct({
                          recording_storage_location: Schema.optionalKey(
                            Schema.Struct({
                              allowed_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Abbreviated country code.',
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      recording: Schema.optionalKey(
                        Schema.Struct({
                          account_user_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                            }),
                          ),
                          allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                            }),
                          ),
                          archive: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Enable the archiving feature.',
                                }),
                              ),
                              settings: Schema.optionalKey(
                                Schema.Struct({
                                  audio_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include in-meeting and/or in-webinar audio in the archive.',
                                    }),
                                  ),
                                  cc_transcript_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include closed caption or transcript in the archive.',
                                    }),
                                  ),
                                  chat_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'Include in-meeting chat in the archive.',
                                    }),
                                  ),
                                  chat_with_sender_email: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'Include user email in in-meeting chat file.',
                                    }),
                                  ),
                                  video_file: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Include in-meeting and/or in-webinar video in the archive.',
                                    }),
                                  ),
                                }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([1, 2, 3]).annotate({
                                  description:
                                    'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                                }),
                              ),
                            }).annotate({
                              description:
                                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                            }),
                          ),
                          auto_delete_cmr: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                            }),
                          ),
                          auto_delete_cmr_days: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                            }),
                          ),
                          auto_recording: Schema.optionalKey(
                            Schema.Literals(['local', 'cloud', 'none']).annotate({
                              description:
                                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                            }),
                          ),
                          cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts to record and save the meeting in the cloud.',
                            }),
                          ),
                          cloud_recording_download: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
                          ),
                          cloud_recording_download_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Only the host can download cloud recordings.',
                            }),
                          ),
                          host_delete_cloud_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                            }),
                          ),
                          ip_address_access_control: Schema.optionalKey(
                            Schema.Struct({
                              enable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                }),
                              ),
                              ip_addresses_or_ranges: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            }),
                          ),
                          local_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow hosts and participants to record the meeting using a local file.',
                            }),
                          ),
                          prevent_host_access_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                            }),
                          ),
                          record_audio_file: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
                          ),
                          record_gallery_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Record the gallery view with a shared screen.',
                            }),
                          ),
                          record_speaker_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Record the active speaker with a shared screen.',
                            }),
                          ),
                          recording_audio_transcript: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                            }),
                          ),
                          recording_disclaimer: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Show a disclaimer to participants before a recording starts\n',
                            }),
                          ),
                          recording_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain at least one special character(!, @, #..).',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isLessThanOrEqualTo(10),
                                ).annotate({
                                  description: 'Minimum required length for the password.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether or not password must contain only numeric characters.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                            }),
                          ),
                          required_password_for_existing_cloud_recordings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode to access existing cloud recordings.',
                            }),
                          ),
                          save_chat_text: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Save the chat text from the meeting.',
                            }),
                          ),
                          show_timestamp: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Add a timestamp to the recording.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Recording.' }),
                      ),
                      schedule_meeting: Schema.Struct({
                        audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
                          .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                          .annotate({
                            description:
                              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                          }),
                        enforce_login: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only Zoom users who are signed in can join meetings.',
                          }),
                        ),
                        enforce_login_domains: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Only signed in users with a specified domain can join the meeting. ',
                          }),
                        ),
                        enforce_login_with_domains: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Only signed in users with a specific domain can join meetings.',
                          }),
                        ),
                        force_pmi_jbh_password: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for Personal Meetings if attendees can join before host.',
                          }),
                        ),
                        host_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Start meetings with the host video on.',
                          }),
                        ),
                        join_before_host: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow participants to join the meeting before the host arrives.',
                          }),
                        ),
                        meeting_password_requirement: Schema.optionalKey(
                          Schema.Struct({
                            consecutive_characters_length: Schema.optionalKey(
                              Schema.Literals([0, 4, 5, 6, 7, 8]),
                            ),
                            have_letter: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                              }),
                            ),
                            have_number: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                              }),
                            ),
                            have_special_character: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                              }),
                            ),
                            have_upper_and_lower_characters: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                              }),
                            ),
                            length: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The minimum length that the meeting/webinar password needs to have.',
                              }),
                            ),
                            only_allow_numeric: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, the password must only contain numbers and no other characters.',
                              }),
                            ),
                            weak_enhance_detection: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, users will be informed if the provided password is weak.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          }),
                        ),
                        not_store_meeting_topic: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Always display "Zoom Meeting" as the meeting topic.',
                          }),
                        ),
                        participant_video: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                          }),
                        ),
                        personal_meeting: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          }),
                        ),
                        require_password_for_instant_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          }),
                        ),
                        require_password_for_pmi_meetings: Schema.optionalKey(
                          Schema.Literals(['jbh_only', 'all', 'none']).annotate({
                            description:
                              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                          }),
                        ),
                        require_password_for_scheduled_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          }),
                        ),
                        require_password_for_scheduling_new_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                          }),
                        ),
                        use_pmi_for_instant_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                          }),
                        ),
                        use_pmi_for_scheduled_meetings: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                          }),
                        ),
                      }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
                      security: Schema.optionalKey(
                        Schema.Struct({
                          admin_change_name_pic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Only account administrators can change a user's username and picture.",
                            }),
                          ),
                          hide_billing_info: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Hide billing information.' }),
                          ),
                          import_photos_from_devices: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to import photos from a photo library on a  device.',
                            }),
                          ),
                          password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                                }),
                              ),
                              minimum_password_length: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(8),
                                  Schema.isLessThanOrEqualTo(14),
                                ).annotate({
                                  description:
                                    'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                                }),
                              ),
                            }).annotate({
                              description:
                                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                            }),
                          ),
                          sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                            }),
                          ),
                          sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                            }),
                          ),
                          sign_in_with_two_factor_auth: Schema.optionalKey(
                            Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                              description:
                                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                            }),
                          ),
                          sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                            }),
                          ),
                          sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                        }),
                      ),
                      telephony: Schema.optionalKey(
                        Schema.Struct({
                          audio_conference_info: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Third party audio conference info.',
                            }),
                          ),
                          telephony_regions: Schema.optionalKey(
                            Schema.Struct({
                              allowed_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Telephony region options provided by Zoom to select from.',
                                }),
                              ),
                              selection_values: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Indicates where most of the participants call into or call from duriing a meeting.',
                            }),
                          ),
                          third_party_audio: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Users can join the meeting using the existing third party audio configuration.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Telephony.' }),
                      ),
                      tsp: Schema.optionalKey(
                        Schema.Struct({
                          call_out: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Call Out' }),
                          ),
                          call_out_countries: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Call Out Countries/Regions',
                            }),
                          ),
                          display_toll_free_numbers: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
                          ),
                          show_international_numbers_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Show international numbers link on the invitation email',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: TSP.' }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          auto_start_stop_scheduled_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Automatic start and stop for scheduled meetings.',
                            }),
                          ),
                          cmr_for_instant_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Cloud recording for instant meetings.',
                            }),
                          ),
                          force_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Shift all meetings to private.',
                            }),
                          ),
                          hide_host_information: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Hide host and meeting ID from private meetings.',
                            }),
                          ),
                          list_meetings_with_calendar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Display meeting list with calendar integration.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Start AirPlay service manually.',
                            }),
                          ),
                          ultrasonic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatic direct sharing using an ultrasonic proximity signal.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
                          ),
                          zr_post_meeting_feedback: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Zoom Room post meeting feedback.',
                            }),
                          ),
                        }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
                      ),
                    }),
                    Schema.Union([
                      Schema.Struct({
                        authentication_options: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              default_option: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Authentication default option',
                                }),
                              ),
                              domains: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication domians' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication id' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication name' }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([
                                  'enforce_login',
                                  'enforce_login_with_same_account',
                                  'enforce_login_with_domains',
                                ]).annotate({
                                  description:
                                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                                }),
                              ),
                              visible: Schema.optionalKey(
                                Schema.Boolean.annotate({ description: 'Authentication visible' }),
                              ),
                            }),
                          ).annotate({ description: 'Meeting Authentication Options' }),
                        ),
                        meeting_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only authenticated users can join meetings',
                          }),
                        ),
                      }),
                      Schema.Struct({
                        authentication_options: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              default_option: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Authentication default option',
                                }),
                              ),
                              domains: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication domians' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication id' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Authentication name' }),
                              ),
                              type: Schema.optionalKey(
                                Schema.Literals([
                                  'internally',
                                  'enforce_login',
                                  'enforce_login_with_domains',
                                ]).annotate({ description: 'Authentication type' }),
                              ),
                              visible: Schema.optionalKey(
                                Schema.Boolean.annotate({ description: 'Authentication visible' }),
                              ),
                            }),
                          ),
                        ),
                        recording_authentication: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Only authenticated users can view cloud recordings',
                          }),
                        ),
                      }),
                    ]),
                    Schema.Struct({
                      admin_change_name_pic: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Only account administrators can change a user's username and picture.",
                        }),
                      ),
                      hide_billing_info: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Hide billing information.' }),
                      ),
                      import_photos_from_devices: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Allow users to import photos from a photo library on a  device.',
                        }),
                      ),
                      password_requirement: Schema.optionalKey(
                        Schema.Struct({
                          consecutive_characters_length: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                            }),
                          ),
                          have_special_character: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                            }),
                          ),
                          minimum_password_length: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(8),
                              Schema.isLessThanOrEqualTo(14),
                            ).annotate({
                              description:
                                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                            }),
                          ),
                          weak_enhance_detection: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                            }),
                          ),
                        }).annotate({
                          description:
                            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                        }),
                      ),
                      sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                        }),
                      ),
                      sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                        }),
                      ),
                      sign_in_with_two_factor_auth: Schema.optionalKey(
                        Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                          description:
                            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                        }),
                      ),
                      sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                        }),
                      ),
                      sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                        }),
                      ),
                    }).annotate({
                      description:
                        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
                    }),
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          auto_security: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            }),
                          ),
                          embed_password_in_join_link: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            }),
                          ),
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                          meeting_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            }),
                          ),
                          meeting_password_requirement: Schema.optionalKey(
                            Schema.Struct({
                              consecutive_characters_length: Schema.optionalKey(
                                Schema.Literals([0, 4, 5, 6, 7, 8]),
                              ),
                              have_letter: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                }),
                              ),
                              have_number: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                }),
                              ),
                              have_special_character: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                }),
                              ),
                              have_upper_and_lower_characters: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                }),
                              ),
                              length: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                }),
                              ),
                              only_allow_numeric: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                }),
                              ),
                              weak_enhance_detection: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            }),
                          ),
                          phone_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            }),
                          ),
                          pmi_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            }),
                          ),
                          require_password_for_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for meetings which have already been scheduled.\n',
                            }),
                          ),
                          require_password_for_scheduled_webinar: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require a passcode for webinars which have already been scheduled.\n',
                            }),
                          ),
                          waiting_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            }),
                          ),
                          waiting_room_settings: Schema.optionalKey(
                            Schema.Struct({
                              participants_to_place_in_waiting_room: Schema.optionalKey(
                                Schema.Literals([0, 1, 2]).annotate({
                                  description:
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                }),
                              ),
                              users_who_can_admit_participants_from_waiting_room:
                                Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  }),
                                ),
                              whitelisted_domains_for_waiting_room: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specify the settings to be applied if waiting room is enabled.',
                            }),
                          ),
                          webinar_password: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          option: Schema.optionalKey(
            Schema.Literals(['meeting_authentication', 'recording_authentication']),
          ),
          custom_query_fields: Schema.optionalKey(Schema.String),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          option: Schema.optionalKey(
            Schema.Literals([
              'meeting_authentication',
              'recording_authentication',
              'security',
              'meeting_security',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email_notification: Schema.optionalKey(
              Schema.Struct({
                alternative_host_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Notify when an alternative host is set or removed from a meeting.',
                  }),
                ),
                cancel_meeting_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify the host and participants when a meeting is cancelled.',
                  }),
                ),
                cloud_recording_avaliable_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify host when cloud recording is available.',
                  }),
                ),
                jbh_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify the host when participants join the meeting before them.',
                  }),
                ),
                low_host_count_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Notify user when host licenses are running low.',
                  }),
                ),
                schedule_for_reminder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  }),
                ),
              }).annotate({ description: 'Account Settings: Notification.' }),
            ),
            feature: Schema.optionalKey(
              Schema.Struct({
                meeting_capacity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Set the maximum number of participants a host can have in a single meeting.',
                  }),
                ),
              }).annotate({ description: 'Account Settings: Feature.' }),
            ),
            in_meeting: Schema.Struct({
              alert_guest_join: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Identify guest participants in a meeting or webinar.',
                }),
              ),
              allow_live_streaming: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
              ),
              allow_participants_to_rename: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                }),
              ),
              allow_show_zoom_windows: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show the Zoom desktop application when sharing screens. ',
                }),
              ),
              annotation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                }),
              ),
              anonymous_question_answer: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow an anonymous Q&A in a webinar.' }),
              ),
              attendee_on_hold: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              }),
              auto_answer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                }),
              ),
              auto_saving_chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                }),
              ),
              breakout_room: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                }),
              ),
              chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow meeting participants to send a message that is visible to all participants.',
                }),
              ),
              closed_caption: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                }),
              ),
              co_host: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow the host to add co-hosts.' }),
              ),
              custom_data_center_regions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                }),
              ),
              custom_live_streaming_service: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
              ),
              custom_service_instructions: Schema.optionalKey(
                Schema.String.annotate({ description: 'Custom service instructions.' }),
              ),
              data_center_regions: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('EU'),
                  Schema.Literal('HK'),
                  Schema.Literal('AU'),
                  Schema.Literal('IN'),
                  Schema.Literal('TY'),
                  Schema.Literal('CN'),
                  Schema.Literal('US'),
                  Schema.Literal('CA'),
                ]).annotate({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                }),
              ),
              dscp_audio: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(63),
                ).annotate({ description: 'DSCP audio.' }),
              ),
              dscp_marking: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'DSCP marking.' }),
              ),
              dscp_video: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(63),
                ).annotate({ description: 'DSCP video.' }),
              ),
              e2e_encryption: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                }),
              ),
              entry_exit_chime: Schema.optionalKey(
                Schema.Literals(['host', 'all', 'none']).annotate({
                  description:
                    'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                }),
              ),
              far_end_camera_control: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow another user to take control of your camera during a meeting.',
                }),
              ),
              feedback: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                }),
              ),
              file_transfer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                }),
              ),
              group_hd: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                }),
              ),
              meeting_reactions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                }),
              ),
              original_audio: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to select original sound in their client settings.',
                }),
              ),
              p2p_connetion: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Peer to peer connection while only two people are in a meeting.',
                }),
              ),
              p2p_ports: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Peer to peer listening ports range.' }),
              ),
              polling: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Add "Polls" to the meeting controls.' }),
              ),
              ports_range: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('')),
              ).annotate({
                description:
                  'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              }),
              post_meeting_feedback: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Display a thumbs up or down survey at the end of each meeting.',
                }),
              ),
              private_chat: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow a meeting participant to send a private message to another participant.',
                }),
              ),
              record_play_own_voice: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
              ),
              remote_control: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow users to request remote control.' }),
              ),
              request_permission_to_unmute: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                }),
              ),
              screen_sharing: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
              ),
              sending_default_email_invites: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Only show the default email when sending email invites.',
                }),
              ),
              show_a_join_from_your_browser_link: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                }),
              ),
              show_meeting_control_toolbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Always show the meeting control toolbar.',
                }),
              ),
              stereo_audio: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow users to select stereo audio in their client settings.',
                }),
              ),
              use_html_format_email: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Use HTML formatted email for the Outlook plugin.',
                }),
              ),
              virtual_background: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                }),
              ),
              virtual_background_settings: Schema.optionalKey(
                Schema.Struct({
                  allow_upload_custom: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow users to upload custom backgrounds.',
                    }),
                  ),
                  allow_videos: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow use of videos for virtual backgrounds.',
                    }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
                  ),
                  files: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Unique identifier of the file.' }),
                        ),
                        is_default: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether or not this file is the default virtual background file.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'File name.' }),
                        ),
                        size: Schema.optionalKey(
                          Schema.String.annotate({ description: 'File size.' }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ description: 'File type.' }),
                        ),
                      }),
                    ),
                  ),
                }).annotate({ description: 'Settings to manage virtual background.' }),
              ),
              watermark: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Add a watermark when viewing a shared screen.',
                }),
              ),
              webinar_question_answer: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
              ),
              whiteboard: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                }),
              ),
              who_can_share_screen: Schema.optionalKey(
                Schema.Literals(['host', 'all']).annotate({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                }),
              ),
              who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
                Schema.Literals(['host', 'all']).annotate({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                }),
              ),
              workplace_by_facebook: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
              ),
            }).annotate({ description: 'Account Settings: In Meeting.' }),
            integration: Schema.optionalKey(
              Schema.Struct({
                box: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable users who join a meeting from their mobile device to share content from their Box account.',
                  }),
                ),
                dropbox: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                  }),
                ),
                google_calendar: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Enable meetings to be scheduled using Google Calendar.',
                  }),
                ),
                google_drive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                  }),
                ),
                kubi: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable users to control a connected Kubi device from within a Zoom meeting.',
                  }),
                ),
                microsoft_one_drive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                  }),
                ),
              }).annotate({ description: 'Account Settings: Integration.' }),
            ),
            profile: Schema.optionalKey(
              Schema.Struct({
                recording_storage_location: Schema.optionalKey(
                  Schema.Struct({
                    allowed_values: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Abbreviated country code.' }),
                    ),
                  }),
                ),
              }),
            ),
            recording: Schema.optionalKey(
              Schema.Struct({
                account_user_access_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                  }),
                ),
                allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                  }),
                ),
                archive: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable the archiving feature.' }),
                    ),
                    settings: Schema.optionalKey(
                      Schema.Struct({
                        audio_file: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Include in-meeting and/or in-webinar audio in the archive.',
                          }),
                        ),
                        cc_transcript_file: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Include closed caption or transcript in the archive.',
                          }),
                        ),
                        chat_file: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Include in-meeting chat in the archive.',
                          }),
                        ),
                        chat_with_sender_email: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Include user email in in-meeting chat file.',
                          }),
                        ),
                        video_file: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Include in-meeting and/or in-webinar video in the archive.',
                          }),
                        ),
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([1, 2, 3]).annotate({
                        description:
                          'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                      }),
                    ),
                  }).annotate({
                    description:
                      '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                  }),
                ),
                auto_delete_cmr: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                  }),
                ),
                auto_delete_cmr_days: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                  }),
                ),
                auto_recording: Schema.optionalKey(
                  Schema.Literals(['local', 'cloud', 'none']).annotate({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  }),
                ),
                cloud_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Allow hosts to record and save the meeting in the cloud.',
                  }),
                ),
                cloud_recording_download: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
                ),
                cloud_recording_download_host: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Only the host can download cloud recordings.',
                  }),
                ),
                host_delete_cloud_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                  }),
                ),
                ip_address_access_control: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                      }),
                    ),
                    ip_addresses_or_ranges: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  }),
                ),
                local_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow hosts and participants to record the meeting using a local file.',
                  }),
                ),
                prevent_host_access_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                  }),
                ),
                record_audio_file: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
                ),
                record_gallery_view: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Record the gallery view with a shared screen.',
                  }),
                ),
                record_speaker_view: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Record the active speaker with a shared screen.',
                  }),
                ),
                recording_audio_transcript: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                  }),
                ),
                recording_disclaimer: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Show a disclaimer to participants before a recording starts\n',
                  }),
                ),
                recording_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    have_letter: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                      }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                      }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not password must contain at least one special character(!, @, #..).',
                      }),
                    ),
                    length: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
                        description: 'Minimum required length for the password.',
                      }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not password must contain only numeric characters.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                  }),
                ),
                required_password_for_existing_cloud_recordings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Require a passcode to access existing cloud recordings.',
                  }),
                ),
                save_chat_text: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Save the chat text from the meeting.' }),
                ),
                show_timestamp: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Add a timestamp to the recording.' }),
                ),
              }).annotate({ description: 'Account Settings: Recording.' }),
            ),
            schedule_meeting: Schema.Struct({
              audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
                .annotate({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                }),
              enforce_login: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Only Zoom users who are signed in can join meetings.',
                }),
              ),
              enforce_login_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
                }),
              ),
              enforce_login_with_domains: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Only signed in users with a specific domain can join meetings.',
                }),
              ),
              force_pmi_jbh_password: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require a password for Personal Meetings if attendees can join before host.',
                }),
              ),
              host_video: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Start meetings with the host video on.' }),
              ),
              join_before_host: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Allow participants to join the meeting before the host arrives.',
                }),
              ),
              meeting_password_requirement: Schema.optionalKey(
                Schema.Struct({
                  consecutive_characters_length: Schema.optionalKey(
                    Schema.Literals([0, 4, 5, 6, 7, 8]),
                  ),
                  have_letter: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                    }),
                  ),
                  have_number: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                    }),
                  ),
                  have_special_character: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                    }),
                  ),
                  have_upper_and_lower_characters: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, the password must include both uppercase and lowercase characters.',
                    }),
                  ),
                  length: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The minimum length that the meeting/webinar password needs to have.',
                    }),
                  ),
                  only_allow_numeric: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, the password must only contain numbers and no other characters.',
                    }),
                  ),
                  weak_enhance_detection: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set to `true`, users will be informed if the provided password is weak.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                }),
              ),
              not_store_meeting_topic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Always display "Zoom Meeting" as the meeting topic.',
                }),
              ),
              participant_video: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                }),
              ),
              personal_meeting: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                }),
              ),
              require_password_for_instant_meetings: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              require_password_for_pmi_meetings: Schema.optionalKey(
                Schema.Literals(['jbh_only', 'all', 'none']).annotate({
                  description:
                    'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              require_password_for_scheduled_meetings: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require a password for meetings which have already been scheduled\n',
                }),
              ),
              require_password_for_scheduling_new_meetings: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                }),
              ),
              use_pmi_for_instant_meetings: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                }),
              ),
              use_pmi_for_scheduled_meetings: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                }),
              ),
            }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
            security: Schema.optionalKey(
              Schema.Struct({
                admin_change_name_pic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Only account administrators can change a user's username and picture.",
                  }),
                ),
                hide_billing_info: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Hide billing information.' }),
                ),
                import_photos_from_devices: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Allow users to import photos from a photo library on a  device.',
                  }),
                ),
                password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                      }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                      }),
                    ),
                    minimum_password_length: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(8),
                        Schema.isLessThanOrEqualTo(14),
                      ).annotate({
                        description:
                          'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                      }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                      }),
                    ),
                  }).annotate({
                    description:
                      "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                  }),
                ),
                sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                  }),
                ),
                sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                  }),
                ),
                sign_in_with_two_factor_auth: Schema.optionalKey(
                  Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                    description:
                      'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                  }),
                ),
                sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                  }),
                ),
                sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                  }),
                ),
              }).annotate({
                description:
                  '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
              }),
            ),
            telephony: Schema.optionalKey(
              Schema.Struct({
                audio_conference_info: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Third party audio conference info.' }),
                ),
                telephony_regions: Schema.optionalKey(
                  Schema.Struct({
                    selection_values: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Indicates where most of the participants call into or call from duriing a meeting.',
                  }),
                ),
                third_party_audio: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Users can join the meeting using the existing third party audio configuration.',
                  }),
                ),
              }).annotate({ description: 'Account Settings Update: Telephony.' }),
            ),
            tsp: Schema.optionalKey(
              Schema.Struct({
                call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
                call_out_countries: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Call Out Countries/Regions',
                  }),
                ),
                display_toll_free_numbers: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
                ),
                show_international_numbers_link: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Show international numbers link on the invitation email',
                  }),
                ),
              }).annotate({ description: 'Account Settings: TSP.' }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                auto_start_stop_scheduled_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Automatic start and stop for scheduled meetings.',
                  }),
                ),
                cmr_for_instant_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Cloud recording for instant meetings.' }),
                ),
                force_private_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Shift all meetings to private.' }),
                ),
                hide_host_information: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Hide host and meeting ID from private meetings.',
                  }),
                ),
                list_meetings_with_calendar: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Display meeting list with calendar integration.',
                  }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Start AirPlay service manually.' }),
                ),
                ultrasonic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Automatic direct sharing using an ultrasonic proximity signal.',
                  }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
                ),
                zr_post_meeting_feedback: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Zoom Room post meeting feedback.' }),
                ),
              }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
            ),
          }),
          Schema.Union([
            Schema.Struct({
              authentication_option: Schema.optionalKey(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.Literals(['update', 'delete', 'add']).annotate({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    }),
                  ),
                  default_option: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    }),
                  ),
                  domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique name for the authentication option.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'enforce_login',
                      'enforce_login_with_same_account',
                      'enforce_login_with_domains',
                    ]).annotate({
                      description:
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                    }),
                  ),
                }).annotate({ description: 'Meeting Authentication Options' }),
              ),
              meeting_authentication: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                }),
              ),
            }).annotate({
              description:
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            }),
            Schema.Struct({
              authentication_option: Schema.optionalKey(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.Literals(['update', 'delete', 'add']).annotate({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    }),
                  ),
                  default_option: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Specify whether you would like to set this authentication option as the default option or not.',
                    }),
                  ),
                  domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique name for the authentication option.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'internally',
                      'enforce_login',
                      'enforce_login_with_domains',
                    ]).annotate({
                      description:
                        'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                    }),
                  ),
                }).annotate({
                  description: 'Specify the authentication options for this account.',
                }),
              ),
              recording_authentication: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                }),
              ),
            }).annotate({
              description:
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
            }),
          ]),
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                auto_security: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  }),
                ),
                meeting_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  }),
                ),
                meeting_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.Literals([0, 4, 5, 6, 7, 8]),
                    ),
                    have_letter: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                      }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                      }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                      }),
                    ),
                    have_upper_and_lower_characters: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                      }),
                    ),
                    length: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The minimum length that the meeting/webinar passcode needs to have.',
                      }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                      }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  }),
                ),
                phone_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  }),
                ),
                pmi_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  }),
                ),
                require_password_for_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require a passcode for meetings which have already been scheduled.\n',
                  }),
                ),
                require_password_for_scheduled_webinar: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require a passcode for webinars which have already been scheduled.\n',
                  }),
                ),
                waiting_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  }),
                ),
                waiting_room_settings: Schema.optionalKey(
                  Schema.Struct({
                    participants_to_place_in_waiting_room: Schema.optionalKey(
                      Schema.Literals([0, 1, 2]).annotate({
                        description:
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                      }),
                    ),
                    users_who_can_admit_participants_from_waiting_room: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                      }),
                    ),
                    whitelisted_domains_for_waiting_room: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                      }),
                    ),
                  }).annotate({
                    description: 'Specify the settings to be applied if waiting room is enabled.',
                  }),
                ),
                webinar_password: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  }),
                ),
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email_notification: Schema.optionalKey(
              Schema.Struct({
                alternative_host_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Notify when an alternative host is set or removed from a meeting.',
                    }),
                ),
                cancel_meeting_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Notify the host and participants when a meeting is cancelled.',
                    }),
                ),
                cloud_recording_avaliable_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Notify host when cloud recording is available.' }),
                ),
                jbh_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Notify the host when participants join the meeting before them.',
                    }),
                ),
                low_host_count_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Notify user when host licenses are running low.' }),
                ),
                schedule_for_reminder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                    }),
                ),
              }).annotate({ description: 'Account Settings: Notification.' }),
            ),
            feature: Schema.optionalKey(
              Schema.Struct({
                meeting_capacity: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        'Set the maximum number of participants a host can have in a single meeting.',
                    }),
                ),
              }).annotate({ description: 'Account Settings: Feature.' }),
            ),
            in_meeting: Schema.Struct({
              alert_guest_join: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Identify guest participants in a meeting or webinar.',
                  }),
              ),
              allow_live_streaming: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow live streaming.' }),
              ),
              allow_participants_to_rename: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                  }),
              ),
              allow_show_zoom_windows: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Show the Zoom desktop application when sharing screens. ',
                  }),
              ),
              annotation: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow participants to use annotation tools to add information to shared screens.',
                  }),
              ),
              anonymous_question_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow an anonymous Q&A in a webinar.' }),
              ),
              attendee_on_hold: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                .annotate({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                }),
              auto_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                  }),
              ),
              auto_saving_chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                  }),
              ),
              breakout_room: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow host to split meeting participants into separate, smaller rooms.',
                  }),
              ),
              chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow meeting participants to send a message that is visible to all participants.',
                  }),
              ),
              closed_caption: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                  }),
              ),
              co_host: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow the host to add co-hosts.' }),
              ),
              custom_data_center_regions: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                  }),
              ),
              custom_live_streaming_service: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Custom live streaming.' }),
              ),
              custom_service_instructions: Schema.optionalKey(
                Schema.String.annotate({ description: 'Custom service instructions.' }),
              ),
              data_center_regions: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('EU'),
                  Schema.Literal('HK'),
                  Schema.Literal('AU'),
                  Schema.Literal('IN'),
                  Schema.Literal('TY'),
                  Schema.Literal('CN'),
                  Schema.Literal('US'),
                  Schema.Literal('CA'),
                ]).annotate({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                }),
              ),
              dscp_audio: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(63),
                  )
                  .annotate({ description: 'DSCP audio.' }),
              ),
              dscp_marking: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'DSCP marking.' }),
              ),
              dscp_video: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(63),
                  )
                  .annotate({ description: 'DSCP video.' }),
              ),
              e2e_encryption: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                  }),
              ),
              entry_exit_chime: Schema.optionalKey(
                Schema.Literals(['host', 'all', 'none']).annotate({
                  description:
                    'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
                }),
              ),
              far_end_camera_control: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow another user to take control of your camera during a meeting.',
                  }),
              ),
              feedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                  }),
              ),
              file_transfer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                  }),
              ),
              group_hd: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                  }),
              ),
              meeting_reactions: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                  }),
              ),
              original_audio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to select original sound in their client settings.',
                  }),
              ),
              p2p_connetion: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Peer to peer connection while only two people are in a meeting.',
                  }),
              ),
              p2p_ports: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Peer to peer listening ports range.' }),
              ),
              polling: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Add "Polls" to the meeting controls.' }),
              ),
              ports_range: Schema.String.pipe(
                Schema.withDecodingDefaultType(Effect.succeed('')),
              ).annotate({
                description:
                  'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              }),
              post_meeting_feedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Display a thumbs up or down survey at the end of each meeting.',
                  }),
              ),
              private_chat: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow a meeting participant to send a private message to another participant.',
                  }),
              ),
              record_play_own_voice: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Record and play their own voice.' }),
              ),
              remote_control: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow users to request remote control.' }),
              ),
              request_permission_to_unmute: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                  }),
              ),
              screen_sharing: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow screen sharing.' }),
              ),
              sending_default_email_invites: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Only show the default email when sending email invites.',
                  }),
              ),
              show_a_join_from_your_browser_link: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                  }),
              ),
              show_meeting_control_toolbar: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Always show the meeting control toolbar.' }),
              ),
              stereo_audio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow users to select stereo audio in their client settings.',
                  }),
              ),
              use_html_format_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Use HTML formatted email for the Outlook plugin.' }),
              ),
              virtual_background: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                  }),
              ),
              virtual_background_settings: Schema.optionalKey(
                Schema.Struct({
                  allow_upload_custom: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ description: 'Allow users to upload custom backgrounds.' }),
                  ),
                  allow_videos: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ description: 'Enable virtual background.' }),
                  ),
                  files: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Unique identifier of the file.',
                              }),
                            ),
                            is_default: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              )
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Indicates whether or not this file is the default virtual background file.',
                                }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'File name.' }),
                            ),
                            size: Schema.optionalKey(
                              Schema.String.annotate({ description: 'File size.' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'File type.' }),
                            ),
                          }),
                        ),
                      ),
                    ),
                  ),
                }).annotate({ description: 'Settings to manage virtual background.' }),
              ),
              watermark: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Add a watermark when viewing a shared screen.' }),
              ),
              webinar_question_answer: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Allow a Q&A in a webinar.' }),
              ),
              whiteboard: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Allow participants to share a whiteboard that includes annotation tools.',
                  }),
              ),
              who_can_share_screen: Schema.optionalKey(
                Schema.Literals(['host', 'all']).annotate({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                }),
              ),
              who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
                Schema.Literals(['host', 'all']).annotate({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                }),
              ),
              workplace_by_facebook: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Workplace by facebook.' }),
              ),
            }).annotate({ description: 'Account Settings: In Meeting.' }),
            integration: Schema.optionalKey(
              Schema.Struct({
                box: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable users who join a meeting from their mobile device to share content from their Box account.',
                    }),
                ),
                dropbox: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                    }),
                ),
                google_calendar: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Enable meetings to be scheduled using Google Calendar.',
                    }),
                ),
                google_drive: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                    }),
                ),
                kubi: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable users to control a connected Kubi device from within a Zoom meeting.',
                    }),
                ),
                microsoft_one_drive: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                    }),
                ),
              }).annotate({ description: 'Account Settings: Integration.' }),
            ),
            profile: Schema.optionalKey(
              Schema.Struct({
                recording_storage_location: Schema.optionalKey(
                  Schema.Struct({
                    allowed_values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Abbreviated country code.' }),
                    ),
                  }),
                ),
              }),
            ),
            recording: Schema.optionalKey(
              Schema.Struct({
                account_user_access_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                    }),
                ),
                allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                    }),
                ),
                archive: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ description: 'Enable the archiving feature.' }),
                    ),
                    settings: Schema.optionalKey(
                      Schema.Struct({
                        audio_file: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                'Include in-meeting and/or in-webinar audio in the archive.',
                            }),
                        ),
                        cc_transcript_file: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description: 'Include closed caption or transcript in the archive.',
                            }),
                        ),
                        chat_file: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({ description: 'Include in-meeting chat in the archive.' }),
                        ),
                        chat_with_sender_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description: 'Include user email in in-meeting chat file.',
                            }),
                        ),
                        video_file: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                'Include in-meeting and/or in-webinar video in the archive.',
                            }),
                        ),
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                        .annotate({
                          description:
                            'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                        }),
                    ),
                  }).annotate({
                    description:
                      '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
                  }),
                ),
                auto_delete_cmr: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                    }),
                ),
                auto_delete_cmr_days: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                    }),
                ),
                auto_recording: Schema.optionalKey(
                  Schema.Literals(['local', 'cloud', 'none']).annotate({
                    description:
                      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  }),
                ),
                cloud_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Allow hosts to record and save the meeting in the cloud.',
                    }),
                ),
                cloud_recording_download: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Cloud recording downloads.' }),
                ),
                cloud_recording_download_host: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Only the host can download cloud recordings.' }),
                ),
                host_delete_cloud_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
                    }),
                ),
                ip_address_access_control: Schema.optionalKey(
                  Schema.Struct({
                    enable: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        }),
                    ),
                    ip_addresses_or_ranges: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  }),
                ),
                local_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow hosts and participants to record the meeting using a local file.',
                    }),
                ),
                prevent_host_access_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                    }),
                ),
                record_audio_file: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Record an audio only file.' }),
                ),
                record_gallery_view: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Record the gallery view with a shared screen.' }),
                ),
                record_speaker_view: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Record the active speaker with a shared screen.' }),
                ),
                recording_audio_transcript: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                    }),
                ),
                recording_disclaimer: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Show a disclaimer to participants before a recording starts\n',
                    }),
                ),
                recording_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    have_letter: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                        }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                        }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Indicates whether or not password must contain at least one special character(!, @, #..).',
                        }),
                    ),
                    length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
                        .annotate({ description: 'Minimum required length for the password.' }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Indicates whether or not password must contain only numeric characters.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
                  }),
                ),
                required_password_for_existing_cloud_recordings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Require a passcode to access existing cloud recordings.',
                    }),
                ),
                save_chat_text: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Save the chat text from the meeting.' }),
                ),
                show_timestamp: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Add a timestamp to the recording.' }),
                ),
              }).annotate({ description: 'Account Settings: Recording.' }),
            ),
            schedule_meeting: Schema.Struct({
              audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('both')))
                .annotate({
                  description:
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                }),
              enforce_login: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Only Zoom users who are signed in can join meetings.',
                  }),
              ),
              enforce_login_domains: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
                }),
              ),
              enforce_login_with_domains: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Only signed in users with a specific domain can join meetings.',
                  }),
              ),
              force_pmi_jbh_password: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require a password for Personal Meetings if attendees can join before host.',
                  }),
              ),
              host_video: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Start meetings with the host video on.' }),
              ),
              join_before_host: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Allow participants to join the meeting before the host arrives.',
                  }),
              ),
              meeting_password_requirement: Schema.optionalKey(
                Schema.Struct({
                  consecutive_characters_length: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .pipe(Schema.decodeTo(Schema.Literals([0, 4, 5, 6, 7, 8]))),
                  ),
                  have_letter: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                      }),
                  ),
                  have_number: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                      }),
                  ),
                  have_special_character: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                      }),
                  ),
                  have_upper_and_lower_characters: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, the password must include both uppercase and lowercase characters.',
                      }),
                  ),
                  length: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({
                        description:
                          'The minimum length that the meeting/webinar password needs to have.',
                      }),
                  ),
                  only_allow_numeric: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, the password must only contain numbers and no other characters.',
                      }),
                  ),
                  weak_enhance_detection: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'If set to `true`, users will be informed if the provided password is weak.',
                      }),
                  ),
                }).annotate({
                  description:
                    'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                }),
              ),
              not_store_meeting_topic: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
              ),
              participant_video: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                  }),
              ),
              personal_meeting: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                  }),
              ),
              require_password_for_instant_meetings: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                  }),
              ),
              require_password_for_pmi_meetings: Schema.optionalKey(
                Schema.Literals(['jbh_only', 'all', 'none']).annotate({
                  description:
                    'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                }),
              ),
              require_password_for_scheduled_meetings: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require a password for meetings which have already been scheduled\n',
                  }),
              ),
              require_password_for_scheduling_new_meetings: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                  }),
              ),
              use_pmi_for_instant_meetings: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
                  }),
              ),
              use_pmi_for_scheduled_meetings: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                  }),
              ),
            }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
            security: Schema.optionalKey(
              Schema.Struct({
                admin_change_name_pic: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        "Only account administrators can change a user's username and picture.",
                    }),
                ),
                hide_billing_info: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Hide billing information.' }),
                ),
                import_photos_from_devices: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to import photos from a photo library on a  device.',
                    }),
                ),
                password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                        }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                        }),
                    ),
                    minimum_password_length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(8),
                          Schema.isLessThanOrEqualTo(14),
                        )
                        .annotate({
                          description:
                            'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                        }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                        }),
                    ),
                  }).annotate({
                    description:
                      "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
                  }),
                ),
                sign_again_period_for_inactivity_on_client: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                    }),
                ),
                sign_again_period_for_inactivity_on_web: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                    }),
                ),
                sign_in_with_two_factor_auth: Schema.optionalKey(
                  Schema.Literals(['all', 'group', 'role', 'none']).annotate({
                    description:
                      'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
                  }),
                ),
                sign_in_with_two_factor_auth_groups: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description:
                      'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                  }),
                ),
                sign_in_with_two_factor_auth_roles: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description:
                      'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                  }),
                ),
              }).annotate({
                description:
                  '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
              }),
            ),
            telephony: Schema.optionalKey(
              Schema.Struct({
                audio_conference_info: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Third party audio conference info.' }),
                ),
                telephony_regions: Schema.optionalKey(
                  Schema.Struct({
                    selection_values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Indicates where most of the participants call into or call from duriing a meeting.',
                  }),
                ),
                third_party_audio: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Users can join the meeting using the existing third party audio configuration.',
                    }),
                ),
              }).annotate({ description: 'Account Settings Update: Telephony.' }),
            ),
            tsp: Schema.optionalKey(
              Schema.Struct({
                call_out: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Call Out' }),
                ),
                call_out_countries: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.Unknown)),
                  ).annotate({ description: 'Call Out Countries/Regions' }),
                ),
                display_toll_free_numbers: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Display toll-free numbers' }),
                ),
                show_international_numbers_link: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Show international numbers link on the invitation email',
                    }),
                ),
              }).annotate({ description: 'Account Settings: TSP.' }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                auto_start_stop_scheduled_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Automatic start and stop for scheduled meetings.' }),
                ),
                cmr_for_instant_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Cloud recording for instant meetings.' }),
                ),
                force_private_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Shift all meetings to private.' }),
                ),
                hide_host_information: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Hide host and meeting ID from private meetings.' }),
                ),
                list_meetings_with_calendar: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Display meeting list with calendar integration.' }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Start AirPlay service manually.' }),
                ),
                ultrasonic: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Automatic direct sharing using an ultrasonic proximity signal.',
                    }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Upcoming meeting alert.' }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Weekly system restart.' }),
                ),
                zr_post_meeting_feedback: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Zoom Room post meeting feedback.' }),
                ),
              }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
            ),
          }),
          Schema.Union([
            Schema.Struct({
              authentication_option: Schema.optionalKey(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.Literals(['update', 'delete', 'add']).annotate({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    }),
                  ),
                  default_option: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'Specify whether you would like to set this authentication option as the default option or not.',
                      }),
                  ),
                  domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique name for the authentication option.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'enforce_login',
                      'enforce_login_with_same_account',
                      'enforce_login_with_domains',
                    ]).annotate({
                      description:
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                    }),
                  ),
                }).annotate({ description: 'Meeting Authentication Options' }),
              ),
              meeting_authentication: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                  }),
              ),
            }).annotate({
              description:
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            }),
            Schema.Struct({
              authentication_option: Schema.optionalKey(
                Schema.Struct({
                  action: Schema.optionalKey(
                    Schema.Literals(['update', 'delete', 'add']).annotate({
                      description:
                        'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                    }),
                  ),
                  default_option: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'Specify whether you would like to set this authentication option as the default option or not.',
                      }),
                  ),
                  domains: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique name for the authentication option.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals([
                      'internally',
                      'enforce_login',
                      'enforce_login_with_domains',
                    ]).annotate({
                      description:
                        'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                    }),
                  ),
                }).annotate({
                  description: 'Specify the authentication options for this account.',
                }),
              ),
              recording_authentication: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                  }),
              ),
            }).annotate({
              description:
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
            }),
          ]),
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                auto_security: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                    }),
                ),
                embed_password_in_join_link: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                    }),
                ),
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    }),
                ),
                meeting_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                    }),
                ),
                meeting_password_requirement: Schema.optionalKey(
                  Schema.Struct({
                    consecutive_characters_length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .pipe(Schema.decodeTo(Schema.Literals([0, 4, 5, 6, 7, 8]))),
                    ),
                    have_letter: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        }),
                    ),
                    have_number: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        }),
                    ),
                    have_special_character: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        }),
                    ),
                    have_upper_and_lower_characters: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        }),
                    ),
                    length: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'The minimum length that the meeting/webinar passcode needs to have.',
                        }),
                    ),
                    only_allow_numeric: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, the passcode must only contain numbers and no other characters.',
                        }),
                    ),
                    weak_enhance_detection: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'If set to `true`, users will be informed if the provided passcode is weak.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  }),
                ),
                phone_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                    }),
                ),
                pmi_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                    }),
                ),
                require_password_for_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require a passcode for meetings which have already been scheduled.\n',
                    }),
                ),
                require_password_for_scheduled_webinar: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require a passcode for webinars which have already been scheduled.\n',
                    }),
                ),
                waiting_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                    }),
                ),
                waiting_room_settings: Schema.optionalKey(
                  Schema.Struct({
                    participants_to_place_in_waiting_room: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
                        .annotate({
                          description:
                            '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        }),
                    ),
                    users_who_can_admit_participants_from_waiting_room: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        }),
                    ),
                    whitelisted_domains_for_waiting_room: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                      }),
                    ),
                  }).annotate({
                    description: 'Specify the settings to be applied if waiting room is enabled.',
                  }),
                ),
                webinar_password: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                    }),
                ),
              }),
            ),
          }),
        ]),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the file.' }),
                    ),
                    is_default: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not this file is the default virtual background file.',
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
                    size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
                    type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the file.' }),
                    ),
                    is_default: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether or not this file is the default virtual background file.',
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
                    size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
                    type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.String.annotate({ description: "Provide the file's path here." }),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file_ids: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country code.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Two letter country Id.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the country.' }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of records returned.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country code.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Two letter country Id.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the country.' }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of records returned.',
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Country code for Phone number.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the country.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of Call-out countries.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    callout_countries: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Country code for Phone number.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the country.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of Call-out countries.' }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callout_countries: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'Two letter country code of the  call-out country.',
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(30))
            .annotate({ description: 'List of callout countries.' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callout_countries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Two letter country code of the  call-out country.',
                  }),
                }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(30)),
            ),
          ).annotate({ description: 'List of callout countries.' }),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, countryId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    internal_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          allow_for_external_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Control whether the number can be used to attend 3rd party meetings.',
                            }),
                          ),
                          allow_join: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                            }),
                          ),
                          country: Schema.String.annotate({
                            description: 'Two letter country code of the country.',
                          }),
                          display_number: Schema.String.annotate({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                          labels: Schema.String.annotate({
                            description: 'A short description for the phone number.',
                          }),
                          languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                          number: Schema.String.annotate({
                            description: 'Phone number in E164 format.',
                          }),
                          type: Schema.Literals([0, 1]).annotate({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                          visible: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                      .annotate({
                        description:
                          'The number of records that you specified to get in the response per page.',
                      }),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of records returned.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    internal_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          allow_for_external_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Control whether the number can be used to attend 3rd party meetings.',
                            }),
                          ),
                          allow_join: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                            }),
                          ),
                          country: Schema.String.annotate({
                            description: 'Two letter country code of the country.',
                          }),
                          display_number: Schema.String.annotate({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                          labels: Schema.String.annotate({
                            description: 'A short description for the phone number.',
                          }),
                          languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                          number: Schema.String.annotate({
                            description: 'Phone number in E164 format.',
                          }),
                          type: Schema.Literals([0, 1]).annotate({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                          visible: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                      .annotate({
                        description:
                          'The number of records that you specified to get in the response per page.',
                      }),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of records returned.',
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    internal_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          allow_for_external_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Control whether the number can be used to attend 3rd party meetings.',
                            }),
                          ),
                          allow_join: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                            }),
                          ),
                          country: Schema.String.annotate({
                            description: 'Two letter country code of the country.',
                          }),
                          display_number: Schema.String.annotate({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the internal number.',
                            }),
                          ),
                          labels: Schema.String.annotate({
                            description: 'A short description for the phone number.',
                          }),
                          languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                          number: Schema.String.annotate({
                            description: 'Phone number in E164 format.',
                          }),
                          type: Schema.Literals([0, 1]).annotate({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                          visible: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    internal_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          allow_for_external_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Control whether the number can be used to attend 3rd party meetings.',
                            }),
                          ),
                          allow_join: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                            }),
                          ),
                          country: Schema.String.annotate({
                            description: 'Two letter country code of the country.',
                          }),
                          display_number: Schema.String.annotate({
                            description:
                              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                          }),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the internal number.',
                            }),
                          ),
                          labels: Schema.String.annotate({
                            description: 'A short description for the phone number.',
                          }),
                          languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                            description:
                              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                          }),
                          number: Schema.String.annotate({
                            description: 'Phone number in E164 format.',
                          }),
                          type: Schema.Literals([0, 1]).annotate({
                            description:
                              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                          }),
                          visible: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                allow_for_external_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Control whether the number can be used to attend 3rd party meetings.',
                  }),
                ),
                allow_join: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                  }),
                ),
                country: Schema.String.annotate({
                  description: 'Two letter country code of the country.',
                }),
                display_number: Schema.String.annotate({
                  description:
                    'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                }),
                labels: Schema.String.annotate({
                  description: 'A short description for the phone number.',
                }),
                languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                  description:
                    'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                }),
                number: Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                type: Schema.Literals([0, 1]).annotate({
                  description:
                    'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                }),
                visible: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(30)),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_numbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    allow_for_external_meetings: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Control whether the number can be used to attend 3rd party meetings.',
                        }),
                    ),
                    allow_join: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                        }),
                    ),
                    country: Schema.String.annotate({
                      description: 'Two letter country code of the country.',
                    }),
                    display_number: Schema.String.annotate({
                      description:
                        'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                    }),
                    labels: Schema.String.annotate({
                      description: 'A short description for the phone number.',
                    }),
                    languages: Schema.Literals(['en-GB', 'en-US', 'de-DE']).annotate({
                      description:
                        'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                    }),
                    number: Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                    type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
                      .annotate({
                        description:
                          'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                      }),
                    visible: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                        }),
                    ),
                  }),
                ).check(Schema.isMinLength(1), Schema.isMaxLength(30)),
              ),
            ),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, numberId: Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Phone number(s) to be assigned to the sub account.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'Phone number(s) to be assigned to the sub account.' }),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
            }),
          ),
          show_callout_internal_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
            }),
          ),
          show_zoom_provided_callout_countries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
            }),
          ),
          show_zoom_provided_numbers: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description:
                "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
              }),
          ),
          show_callout_internal_number: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
              }),
          ),
          show_zoom_provided_callout_countries: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
              }),
          ),
          show_zoom_provided_numbers: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
              .annotate({
                description:
                  "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
              }),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          dnis: Schema.optionalKey(
                            Schema.String.annotate({ description: 'DNIS of the SIP trunk.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the sip trunk.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name assigned to the SIP trunk.',
                            }),
                          ),
                          number_prefix: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Prefix of the SIP Connected Audio phone number.',
                            }),
                          ),
                          outbound_caller_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Outbound caller Id assigned to the trunk.',
                            }),
                          ),
                          sip_server_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address or domain of the SIP trunk.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of records returned. ',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          dnis: Schema.optionalKey(
                            Schema.String.annotate({ description: 'DNIS of the SIP trunk.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the sip trunk.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name assigned to the SIP trunk.',
                            }),
                          ),
                          number_prefix: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Prefix of the SIP Connected Audio phone number.',
                            }),
                          ),
                          outbound_caller_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Outbound caller Id assigned to the trunk.',
                            }),
                          ),
                          sip_server_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address or domain of the SIP trunk.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of records returned. ',
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          dnis: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'DNIS - identifier for the SIP trunk enabled account.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the SIP trunk.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the SIP trunk.' }),
                          ),
                          number_prefix: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
                            }),
                          ),
                          sip_server_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP Address or domain of the SIP trunk.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sip_trunks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          dnis: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'DNIS - identifier for the SIP trunk enabled account.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the SIP trunk.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the SIP trunk.' }),
                          ),
                          number_prefix: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
                            }),
                          ),
                          sip_server_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP Address or domain of the SIP trunk.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sip_trunks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dnis: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 5, {
                      expected: 'a string of at least 5 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 8, {
                      expected: 'a string of at most 8 characters',
                    }),
                  ).annotate({
                    description:
                      'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                  }),
                ),
                outbound_caller_id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 32, {
                      expected: 'a string of at most 32 characters',
                    }),
                  ).annotate({ description: 'Assign an outbound caller Id to the trunk.' }),
                ),
              }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(30))
              .annotate({ description: 'Array of one or more SIP Trunk objects. ' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sip_trunks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    dnis: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 5, {
                          expected: 'a string of at least 5 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 8, {
                          expected: 'a string of at most 8 characters',
                        }),
                      ).annotate({
                        description:
                          'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                      }),
                    ),
                    outbound_caller_id: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 32, {
                          expected: 'a string of at most 32 characters',
                        }),
                      ).annotate({ description: 'Assign an outbound caller Id to the trunk.' }),
                    ),
                  }),
                ).check(Schema.isMinLength(1), Schema.isMaxLength(30)),
              ),
            ).annotate({ description: 'Array of one or more SIP Trunk objects. ' }),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, trunkId: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    trusted_domains: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'List of trusted domains',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    trusted_domains: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'List of trusted domains',
                      }),
                    ),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The Account ID of the account to which you would like move the user to.',
          }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The Account ID of the account to which you would like move the user to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
