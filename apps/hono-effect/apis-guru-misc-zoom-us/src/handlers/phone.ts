import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Provide a name to help identify the auto receptionist.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Provide a name to help identify the auto receptionist.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ autoReceptionistId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Display name of the auto receptionist.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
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
                  'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Display name of the auto receptionist.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ autoReceptionistId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the Phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in e164 format.' }),
                ),
              }),
            ).annotate({
              description:
                'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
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
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the Phone number.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Phone number in e164 format.' }),
                    ),
                  }),
                ),
              ),
            ).annotate({
              description:
                'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ autoReceptionistId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ autoReceptionistId: Schema.String, phoneNumberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockedListId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockedListId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ blockedListId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_type: Schema.optionalKey(
            Schema.Literals(['inbound', 'outbound']).annotate({
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Schema.optionalKey(
            Schema.Literals(['phoneNumber', 'prefix']).annotate({
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier: Schema.String.annotate({ description: 'Name of the carrier.' }),
          phone_numbers: Schema.Array(Schema.String).annotate({
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier: Schema.String.annotate({ description: 'Name of the carrier.' }),
          phone_numbers: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_logs',
    sValidator(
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
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          next_page_token: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          time_type: Schema.Literals(['startTime', 'endTime']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('startTime')),
          ),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
            }),
          ),
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description:
                          'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Users object. Provide either the id (userId) field or the email address of the user.',
                }),
              ),
            }).annotate({
              description:
                'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Name of the Call Queue.' }),
          site_id: Schema.String.annotate({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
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
                  'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
              }),
          ),
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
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
                    '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                }),
              ),
              users: Schema.optionalKey(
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
                        email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'User Id of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                          }),
                        ),
                      }),
                    ),
                  ),
                ).annotate({
                  description:
                    'Users object. Provide either the id (userId) field or the email address of the user.',
                }),
              ),
            }).annotate({
              description:
                'A list of one or more phone users to be included in the call queue. Provide either users or common area phone(s). Provide at least one user in the users object.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Name of the Call Queue.' }),
          site_id: Schema.String.annotate({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Name of the Call Queue.' }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Description for the Call Queue.' }),
          ),
          extension_number: Schema.optionalKey(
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
                  'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({ description: 'Name of the Call Queue.' }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          member_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          member_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Email address of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User ID: Unique Identifier of the user.',
                      }),
                    ),
                  }),
                ),
              ),
            }).annotate({ description: 'A maximum of 10 members can be added at a time.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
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
                    'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                }),
              ),
              users: Schema.optionalKey(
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
                        email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({ description: 'Email address of the user.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'User ID: Unique Identifier of the user.',
                          }),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
            }).annotate({ description: 'A maximum of 10 members can be added at a time.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ callQueueId: Schema.String, memberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number.' }),
                ),
              }),
            ).annotate({
              description:
                'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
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
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the phone number.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Phone number.' }),
                    ),
                  }),
                ),
              ),
            ).annotate({
              description:
                'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ callQueueId: Schema.String, phoneNumberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callQueueId: Schema.String }))),
    sValidator(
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
  .get('/phone/calling_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone/common_area_phones',
    sValidator(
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/common_area_phones',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description for the common area phone.' }),
          ),
          display_name: Schema.String.annotate({
            description: 'Display name of the Common area phone.',
          }),
          extension_number: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
          }),
          mac_address: Schema.String.annotate({
            description:
              'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
          }),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
            }),
          ),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'Phone device manufacturer name. Refer to the "Manufacturer Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commonAreaPhoneId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commonAreaPhoneId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ commonAreaPhoneId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the common area phone.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number of the phone. If site code is enabled, provide short extension number instead.',
            }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the common area phone.' }),
          ),
          extension_number: Schema.optionalKey(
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
                  'Extension number of the phone. If site code is enabled, provide short extension number instead.',
              }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['assigned', 'unassigned']),
          next_page_token: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Display name of the desk phone.' }),
          mac_address: Schema.String.check(
            Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
          ).annotate({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Model name of the device.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer (brand) name of the device.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Display name of the desk phone.' }),
          mac_address: Schema.String.check(
            Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
          ).annotate({
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
          model: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Model name of the device.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Manufacturer (brand) name of the device.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/devices/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/devices/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Display name of the desk phone.' }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
            ).annotate({
              description:
                "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assigned_to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Display name of the desk phone.' }),
          ),
          mac_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$/),
            ).annotate({
              description:
                "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          quality_type: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ call_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['assigned', 'unassigned', 'all'])),
          extension_type: Schema.optionalKey(
            Schema.Literals(['user', 'callQueue', 'autoReceptionist', 'commonAreaPhone']),
          ),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          number_type: Schema.optionalKey(Schema.Literals(['toll', 'tollfree'])),
          pending_numbers: Schema.optionalKey(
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
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers/:numberId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ numberId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/numbers/:numberId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ numberId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number display name.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(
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
                'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number display name.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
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
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          owner_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          recording_type: Schema.optionalKey(Schema.String),
          site_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('All sites'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          category_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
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
  .get(
    '/phone/setting_templates',
    sValidator(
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
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the template.' }),
          ),
          name: Schema.String.annotate({ description: 'The name of the template.' }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            }),
          ),
          type: Schema.Literals([
            'user',
            'group',
            'autoReceptionist',
            'commonarea',
            'interop',
          ]).annotate({
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the template.' }),
          ),
          name: Schema.String.annotate({ description: 'The name of the template.' }),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            }),
          ),
          type: Schema.Literals([
            'user',
            'group',
            'autoReceptionist',
            'commonarea',
            'interop',
          ]).annotate({
            description:
              'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_query_fields: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the template.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specify the name of the template.' }),
          ),
          policy: Schema.optionalKey(
            Schema.Struct({
              ad_hoc_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow current extension to record and save calls in the cloud.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              auto_call_recording: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Automatic call recording.' }),
                  ),
                  recording_calls: Schema.optionalKey(
                    Schema.Literals(['inbound', 'outbound', 'both']).annotate({
                      description: 'Values: inbound, outbound, both.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              sms: Schema.optionalKey(
                Schema.Struct({
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Allow user to send and receive messages.',
                    }),
                  ),
                  international_sms: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether or not SMS is international.',
                    }),
                  ),
                }),
              ),
              voicemail: Schema.optionalKey(
                Schema.Struct({
                  allow_transcription: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Allow voicemail transcription.' }),
                  ),
                  enable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Allow current extension to access, receive, or share voicemail.',
                    }),
                  ),
                }),
              ),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              area_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the country where the template was created.',
                }),
              ),
            }),
          ),
          user_settings: Schema.optionalKey(
            Schema.Struct({
              audio_prompt_language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Block Calls without Caller ID.' }),
              ),
              call_handling: Schema.optionalKey(
                Schema.Struct({
                  business_hours: Schema.optionalKey(
                    Schema.Struct({
                      business_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      custom_hours: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            from: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            to: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                ),
                              ).annotate({ description: 'Values:<br> \nhh:mm' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals([1, 2]).annotate({
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              }),
                            ),
                            weekday: Schema.optionalKey(
                              Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
                                description: 'Values: 1-7 sun-sat',
                              }),
                            ),
                          }),
                        ),
                      ),
                      ring_type: Schema.optionalKey(
                        Schema.Literals([0, 1]).annotate({
                          description:
                            'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        }),
                      ),
                      ringing_duration: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([1, 2]).annotate({
                          description:
                            'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        }),
                      ),
                    }),
                  ),
                  close_hours: Schema.optionalKey(
                    Schema.Struct({
                      close_hour_action: Schema.optionalKey(
                        Schema.Literals([0, 1, 9, 26, 50]).annotate({
                          description:
                            'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                        }),
                      ),
                      connect_to_operator: Schema.optionalKey(
                        Schema.Struct({
                          enable: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      max_wait_time: Schema.optionalKey(
                        Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]).annotate({
                          description:
                            'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Schema.optionalKey(
                Schema.Struct({
                  pin_code: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Pin code.' }),
                  ),
                }),
              ),
              hold_music: Schema.optionalKey(
                Schema.Literals(['default', 'disable']).annotate({
                  description:
                    'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the template.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specify the name of the template.' }),
          ),
          policy: Schema.optionalKey(
            Schema.Struct({
              ad_hoc_call_recording: Schema.optionalKey(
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
                          'Allow current extension to record and save calls in the cloud.',
                      }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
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
                          'Play a prompt to call participants when the recording has started.',
                      }),
                  ),
                  recording_transcription: Schema.optionalKey(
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
                      .annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              auto_call_recording: Schema.optionalKey(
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
                      .annotate({ description: 'Automatic call recording.' }),
                  ),
                  recording_calls: Schema.optionalKey(
                    Schema.Literals(['inbound', 'outbound', 'both']).annotate({
                      description: 'Values: inbound, outbound, both.',
                    }),
                  ),
                  recording_start_prompt: Schema.optionalKey(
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
                          'Play a prompt to call participants when the recording has started.',
                      }),
                  ),
                  recording_transcription: Schema.optionalKey(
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
                      .annotate({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              sms: Schema.optionalKey(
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
                      .annotate({ description: 'Allow user to send and receive messages.' }),
                  ),
                  international_sms: Schema.optionalKey(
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
                      .annotate({ description: 'Whether or not SMS is international.' }),
                  ),
                }),
              ),
              voicemail: Schema.optionalKey(
                Schema.Struct({
                  allow_transcription: Schema.optionalKey(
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
                      .annotate({ description: 'Allow voicemail transcription.' }),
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
                      .annotate({
                        description:
                          'Allow current extension to access, receive, or share voicemail.',
                      }),
                  ),
                }),
              ),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              area_code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the country where the template was created.',
                }),
              ),
            }),
          ),
          user_settings: Schema.optionalKey(
            Schema.Struct({
              audio_prompt_language: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Schema.optionalKey(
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
                  .annotate({ description: 'Block Calls without Caller ID.' }),
              ),
              call_handling: Schema.optionalKey(
                Schema.Struct({
                  business_hours: Schema.optionalKey(
                    Schema.Struct({
                      business_hour_action: Schema.optionalKey(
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
                          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 9, 26, 50])))
                          .annotate({
                            description:
                              'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                          }),
                      ),
                      connect_to_operator: Schema.optionalKey(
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
                              .annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      custom_hours: Schema.optionalKey(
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
                                from: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                    ),
                                  ).annotate({ description: 'Values:<br> \nhh:mm' }),
                                ),
                                to: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                                    ),
                                  ).annotate({ description: 'Values:<br> \nhh:mm' }),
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
                                    .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
                                    .annotate({
                                      description:
                                        'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                                    }),
                                ),
                                weekday: Schema.optionalKey(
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
                                    .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7])))
                                    .annotate({ description: 'Values: 1-7 sun-sat' }),
                                ),
                              }),
                            ),
                          ),
                        ),
                      ),
                      ring_type: Schema.optionalKey(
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
                          .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
                          .annotate({
                            description:
                              'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                          }),
                      ),
                      ringing_duration: Schema.optionalKey(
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
                          .pipe(
                            Schema.decodeTo(
                              Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]),
                            ),
                          )
                          .annotate({
                            description:
                              'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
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
                          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
                          .annotate({
                            description:
                              'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                          }),
                      ),
                    }),
                  ),
                  close_hours: Schema.optionalKey(
                    Schema.Struct({
                      close_hour_action: Schema.optionalKey(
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
                          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 9, 26, 50])))
                          .annotate({
                            description:
                              'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                          }),
                      ),
                      connect_to_operator: Schema.optionalKey(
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
                              .annotate({ description: 'Enable connect to operator.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'user',
                              'zoomRoom',
                              'commonAreaPhone',
                              'autoReceptionist',
                              'callQueue',
                              'sharedLineGroup',
                            ]).annotate({
                              description:
                                'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Allow callers to press Zero to reach an operator or press One to leave a message, or allow neither of these options.',
                        }),
                      ),
                      max_wait_time: Schema.optionalKey(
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
                          .pipe(
                            Schema.decodeTo(
                              Schema.Literals([15, 20, 25, 30, 35, 40, 45, 50, 55, 60]),
                            ),
                          )
                          .annotate({
                            description:
                              'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                          }),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Schema.optionalKey(
                Schema.Struct({
                  pin_code: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Pin code.' }),
                  ),
                }),
              ),
              hold_music: Schema.optionalKey(
                Schema.Literals(['default', 'disable']).annotate({
                  description:
                    'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                }),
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
    '/phone/shared_line_groups',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Provide a description for the shared line group.' }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'Provide a name to help identify the shared line group.' }),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Provide a description for the shared line group.' }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'Provide a name to help identify the shared line group.' }),
          extension_number: Schema.optionalKey(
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
                  'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
              }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Extension number assigned to the Shared Line Group.',
            }),
          ),
          primary_number: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                }),
              ),
            }).annotate({
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Schema.optionalKey(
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
              .annotate({ description: 'Extension number assigned to the Shared Line Group.' }),
          ),
          primary_number: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Phone Number that you would like to assign as the primary number for this Shared Line Group.',
                }),
              ),
            }).annotate({
              description:
                'If you have multiple direct phone numbers assigned to the shared line group, select a number from those numbers as the primary number. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used. A pending number cannot be used as a Primary Number.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Unique identifier(s) of the Common Area Phone. ',
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email address of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the user.' }),
                    ),
                  }),
                ).annotate({ description: 'Zoom Phone users on the account.' }),
              ),
            }).annotate({
              description:
                'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Struct({
              common_area_phone_ids: Schema.optionalKey(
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
                ).annotate({ description: 'Unique identifier(s) of the Common Area Phone. ' }),
              ),
              users: Schema.optionalKey(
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
                        email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Email address of the user.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Unique identifier of the user.' }),
                        ),
                      }),
                    ),
                  ),
                ).annotate({ description: 'Zoom Phone users on the account.' }),
              ),
            }).annotate({
              description:
                'Members can comprise of users on the account as well as common area phones. You can add a maximum of 10 members at once.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedLineGroupId: Schema.String, memberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sharedLineGroupId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number.' }),
                ),
              }),
            ).annotate({ description: 'Phone number(s) to be assigned to the Shared Line Group.' }),
          ),
        }),
      ),
    ),
    sValidator(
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
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the phone number.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Phone number.' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Phone number(s) to be assigned to the Shared Line Group.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharedLineGroupId: Schema.String, phoneNumberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
    sValidator(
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
    '/phone/sites',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_receptionist_name: Schema.String.annotate({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
          default_emergency_address: Schema.optionalKey(
            Schema.Struct({
              address_line1: Schema.String.annotate({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
              address_line2: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                }),
              ),
              city: Schema.String.annotate({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              country: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ).annotate({
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
              state_code: Schema.String.annotate({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              zip: Schema.String.annotate({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Name of the Site.' }),
          short_extension: Schema.Struct({
            length: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
              .annotate({
                description:
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              }),
          }).annotate({ description: 'Short extension of the phone site.' }),
          site_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Identifier for a site. If site code is enabled, this field is required.\n\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auto_receptionist_name: Schema.String.annotate({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
          default_emergency_address: Schema.optionalKey(
            Schema.Struct({
              address_line1: Schema.String.annotate({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
              address_line2: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                }),
              ),
              city: Schema.String.annotate({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              country: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ).annotate({
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
              state_code: Schema.String.annotate({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              zip: Schema.String.annotate({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Name of the Site.' }),
          short_extension: Schema.Struct({
            length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(3)))
              .annotate({
                description:
                  'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
              }),
          }).annotate({ description: 'Short extension of the phone site.' }),
          site_code: Schema.optionalKey(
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
                  'Identifier for a site. If site code is enabled, this field is required.\n\n',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites/:siteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/sites/:siteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ transfer_site_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the site.' })),
          site_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the site.' })),
          site_code: Schema.optionalKey(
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
                  '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
              }),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            }),
          ),
          site_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/call_logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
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
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['all', 'missed'])),
          next_page_token: Schema.optionalKey(Schema.String),
          phone_number: Schema.optionalKey(Schema.String),
          time_type: Schema.Literals(['startTime', 'endTime']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('startTime')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, callLogId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calling_plans: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calling_plans: Schema.optionalKey(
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
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          '[Type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of the calling plan.',
                      }),
                    ),
                  }),
                ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID for phone number' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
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
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID for phone number' }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Phone number in E164 format.' }),
                    ),
                  }),
                ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, phoneNumberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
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
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, settingType: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the user has download permissions. The default is **false**.',
                }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of a user with whom to share voicemail access permissions. ',
                }),
              ),
              delete: Schema.optionalKey(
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
                      'Specifies whether the user has delete permissions. The default is **false**.',
                  }),
              ),
              download: Schema.optionalKey(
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
                      'Specifies whether the user has download permissions. The default is **false**.',
                  }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, settingType: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ shared_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ settingType: Schema.String, userId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specify whether the user has delete permissions. The default is **false**.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specify whether the user has download permissions. The default is **false**.',
                }),
              ),
              shared_id: Schema.optionalKey(
                Schema.String.annotate({ description: '\nSpecify the ID of the voicemail.' }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_mail: Schema.optionalKey(
            Schema.Struct({
              access_user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Specify the user ID of the user whose voicemail permissions need to be updated.',
                }),
              ),
              delete: Schema.optionalKey(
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
                      'Specify whether the user has delete permissions. The default is **false**.',
                  }),
              ),
              download: Schema.optionalKey(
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
                      'Specify whether the user has download permissions. The default is **false**.',
                  }),
              ),
              shared_id: Schema.optionalKey(
                Schema.String.annotate({ description: '\nSpecify the ID of the voicemail.' }),
              ),
            }).annotate({ description: 'Update the voicemail setting.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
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
          status: Schema.Literals(['all', 'read', 'unread']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ voicemailId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
