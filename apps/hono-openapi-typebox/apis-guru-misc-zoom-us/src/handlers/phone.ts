import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    describeRoute({
      description:
        'Auto receptionists answer calls with a personalized recording and routes calls to a phone user, call queue, common area phone, voicemail or an IVR system. Use this API to add an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-) to a Zoom Phone.<br>\n\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'addAutoReceptionist',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    extension_number: 123,
                    id: 'officdt76ydatat',
                    name: 'HQ Auto Receptionist',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: ' Extension number assigned to the auto receptionist.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description:
                          'Auto receptionist ID. Unique Identifier of the auto receptionist.',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: ' Name of the auto receptionist.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: ' Extension number assigned to the auto receptionist.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description:
                          'Auto receptionist ID. Unique Identifier of the auto receptionist.',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: ' Name of the auto receptionist.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `201` **Created**\n\nAuto receptionist added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` **Validation failed.**<br>\n* Multiple Site is disabled.<br>\n* Site does not exist.\n\n\n',
        },
      },
      summary: 'Add an auto receptionist',
      tags: ['Phone Auto Receptionists'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Provide a name to help identify the auto receptionist.',
          }),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the site where the auto receptionist is to be assigned. This field is required only if you have [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) enabled.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Provide a name to help identify the auto receptionist.',
          }),
          site_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        'An auto receptionist answers calls with a personalized recording and routes calls to a phone user, call queue, common area phone, or voicemail. An auto receptionist can also be set up so that it routes calls to an interactive voice response (IVR) system to allow callers to select the routing options.<br>\nUse this API to [change information](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-#h_1d5ffc56-6ba3-4ce5-9d86-4a1a1ee743f3) such as display name and extension number assigned to the main auto receptionist.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.<br>\n**Scopes:** `phone:write:admin` <br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateAutoReceptionist',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204`<br> **No Content**<br>\nAuto Receptionist details updated sucessfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nExtension Number must be {min} to {max} digits<br>\nValidation Failed. AutoReceptionist does not exist, AutoReceptionistId: {autoReceptionistId}<br><br>\n**Error Code:** `400`<br>\nInvalid short number length.<br>\nInvalid full extension number length.<br><br>\n**Error Code:** `10001`<br>\nNumber {extensionNumber} is a reserved extension number.<br>\nExtension number {extensionNumber} is already used.\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update auto receptionist details',
      tags: ['Phone Auto Receptionists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ autoReceptionistId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          extension_number: Type.Optional(
            Type.Integer({
              description:
                'Extension number to be assigned to the auto receptionist. If site code is enabled, provide the short extension number instead.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 32, description: 'Display name of the auto receptionist.' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 32, description: 'Display name of the auto receptionist.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    describeRoute({
      description:
        'Assign available phone numbers to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). The available numbers can be retrieved using the List Phone Numbers API with `type` query parameter set to "unassigned".\n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'assignPhoneNumbersAutoReceptionist',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers assigned successfully.',
        },
        '400': {
          description:
            '\n**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nUnable to update this number as it is used for outbound caller ID to public safety answering point.<br>\nPhone number does not exist, phonenumberId:{phonenumberId}<br>\nphoneNumber is used, phonenumberId:{phonenumberId}',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `404`<br>\nAutoReceptionist does not exist, AutoReceptionistId: {autoReceptionId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign phone numbers',
      tags: ['Phone Auto Receptionists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ autoReceptionistId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the Phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number in e164 format.' })),
              }),
              {
                description:
                  'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the Phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number in e164 format.' })),
              }),
              {
                description:
                  'Provide either the unique identifier of the Phone Number  in the `id` field or provide the phone number in the `number` field.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    describeRoute({
      description:
        'Unassign all phone numbers that were previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'unassignAllPhoneNumsAutoReceptionist',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers unassigned successfully.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `404`<br>\nAutoReceptionist does not exist, AutoReceptionistId: {autoReceptionId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign all phone numbers',
      tags: ['Phone Auto Receptionists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ autoReceptionistId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    describeRoute({
      description:
        'Unassign a specific phone number that was previously assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-). \n\n**Prerequisites:**\n* Pro or higher account plan with Zoom Phone License\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'unassignAPhoneNumAutoReceptionist',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone number unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nPhone number does not belong to auto receptionist.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Bad Request**<br>\n**Error Code:** `404`<br>\n AutoReceptionist does not exist, AutoReceptionistId: {autoReceptionId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign a phone number',
      tags: ['Phone Auto Receptionists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ autoReceptionistId: Type.String(), phoneNumberId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/blocked_list',
    describeRoute({
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to list all the blocked lists in an acccount.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listBlockedList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    blocked_list: [
                      {
                        block_type: 'inbound',
                        comment: 'Blocked numbers starting with 777',
                        id: '7buyurtKc0Zw',
                        match_type: 'prefix',
                        phone_number: '1777',
                        status: 'active',
                      },
                      {
                        block_type: 'inbound',
                        comment: 'Blocked an unknown caller',
                        id: 'cYDtrtyrgyQw',
                        match_type: 'phoneNumber',
                        phone_number: '600040404',
                        status: 'active',
                      },
                    ],
                    next_page_token: '',
                    page_size: 30,
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    blocked_list: Type.Optional(
                      Type.Array(
                        Type.Object({
                          block_type: Type.Optional(
                            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                              description:
                                'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              maxLength: 255,
                              description:
                                'Provide a comment to help you identify the blocked number or prefix.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the blocked list.' }),
                          ),
                          match_type: Type.Optional(
                            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
                              description:
                                'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              maxLength: 50,
                              description:
                                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description:
                                'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The total number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records found for this query.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    blocked_list: Type.Optional(
                      Type.Array(
                        Type.Object({
                          block_type: Type.Optional(
                            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                              description:
                                'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                            }),
                          ),
                          comment: Type.Optional(
                            Type.String({
                              maxLength: 255,
                              description:
                                'Provide a comment to help you identify the blocked number or prefix.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the blocked list.' }),
                          ),
                          match_type: Type.Optional(
                            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
                              description:
                                'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              maxLength: 50,
                              description:
                                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description:
                                'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The total number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records found for this query.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nBlocked list returned successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List blocked lists',
      tags: ['Phone Blocked List'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          next_page_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/blocked_list',
    describeRoute({
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to create a blocked list and add a number to that blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addAnumberToBlockedList',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'dhfhfhnim' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the blocked list.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the blocked list.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `201` **Created**<br>\nNumber added to the blocked list successfully.',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409` **Conflict**<br><br>\nBlocked number already exists.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a blocked list',
      tags: ['Phone Blocked List'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          block_type: Type.Optional(
            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Type.Optional(
            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          block_type: Type.Optional(
            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Type.Optional(
            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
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
    describeRoute({
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to get information about a specific blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getABlockedList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    block_type: 'inbound',
                    comment: 'Blocked all numbers starting with 0001',
                    id: '7bR_Ix4KSJS_heuPPKc0Zw',
                    match_type: 'prefix',
                    phone_number: '0001',
                    status: 'active',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    block_type: Type.Optional(
                      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                        description:
                          'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                      }),
                    ),
                    comment: Type.Optional(
                      Type.String({
                        maxLength: 255,
                        description:
                          'Provide a comment to help you identify the blocked number or prefix.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the blocked list.' }),
                    ),
                    match_type: Type.Optional(
                      Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
                        description:
                          'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                      }),
                    ),
                    phone_number: Type.Optional(
                      Type.String({
                        maxLength: 50,
                        description:
                          'The phone number or the prefix number that is blocked based on the `match_type`.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description:
                          'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    block_type: Type.Optional(
                      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                        description:
                          'Block type.<br>\n`inbound`: The blocked number or numbers with the specifie prefix are prevented from calling in to phone users.<br><br>\n`outbound`: The phone users  are prevented from calling the blocked number or numbers with the specified prefix.',
                      }),
                    ),
                    comment: Type.Optional(
                      Type.String({
                        maxLength: 255,
                        description:
                          'Provide a comment to help you identify the blocked number or prefix.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the blocked list.' }),
                    ),
                    match_type: Type.Optional(
                      Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
                        description:
                          'Indicates the match type for the blocked list. The values can be one of the following:<br>\n`phoneNumber`: Indicates that only a specific phone number that is shown in the `phone_number` field is blocked.<br><br>\n`prefix`: Indicates that all numbers starting with prefix that is shown in the `phone_number` field are blocked.',
                      }),
                    ),
                    phone_number: Type.Optional(
                      Type.String({
                        maxLength: 50,
                        description:
                          'The phone number or the prefix number that is blocked based on the `match_type`.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description:
                          'Indicates whether the blocking is active or inactive. <br>\n`active`: The blocked list is active.<br>\n`inactive`: The blocked list is inactive.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nBlocked list retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nBlocked number (Id: {blockedListId}) does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get blocked list details',
      tags: ['Phone Blocked List'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockedListId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    describeRoute({
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers).\n<br>Use this API to delete a blocked list and therefore removing the associated number from the blocked list. The number will be unblocked after the deletion.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteABlockedList',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nBlocked list deleted successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation Failed. Blocked number (Id: {blockedListId}) does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a blocked list',
      tags: ['Phone Blocked List'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockedListId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    describeRoute({
      description:
        "A Zoom account owner or a user with admin privilege can block phone numbers for phone users in an account. Blocked numbers can be inbound (numbers will be blocked from calling in) and outbound (phone users in your account won't be able to dial those numbers). Blocked callers will hear a generic message stating that the person they are calling is not available.<br>Use this API to update information on the blocked list.<br>\n**Prerequisites:**\n* Pro or higher account plan with Zoom phone license<br>\n**Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'updateBlockedList',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nBlocked list updated successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\nBlocked number (Id: {blockedListId}) does not exist.\n',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409` **Conflict**<br><br>\nBlocked number already exists.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a blocked list',
      tags: ['Phone Blocked List'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ blockedListId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          block_type: Type.Optional(
            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Type.Optional(
            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description:
                'Enable or disable the blocking. One of the following values are allowed:<br>\n`active`: Keep the blocking active.<br>\n`inactive`: Disable the blocking.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          block_type: Type.Optional(
            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
              description:
                'State whether you want the block type to be inbound or outbound.<br>\n`inbound`: Pass this value to prevent the blocked number or prefix from calling in to phone users.<br>\n`outbound`: Pass this value to prevent phone users from calling the blocked number or prefix.',
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a comment to help you identify the blocked number or prefix.',
            }),
          ),
          match_type: Type.Optional(
            Type.Union([Type.Literal('phoneNumber'), Type.Literal('prefix')], {
              description:
                'Specify the match type for the blocked list. The values can be one of the following:<br><br>\n`phoneNumber`: Choose this option (Phone Number Match) if you want to block a specific phone number. Then, in the `phone_number` field, provide the phone number along with the country code.<br><br>\n`prefix`: Choose this option (Prefix Match) if you want to block all numbers with a specific country code and area code. Next, in the `phone_number` field, enter a country code as part of the prefix. For example, entering 1907 blocks numbers with country code 1 and area code 907.',
            }),
          ),
          phone_number: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The phone number to be blocked if you passed "phoneNumber" as the value for the `match_type` field. If you passed "prefix" as the value for the `match_type` field, provide the prefix of the phone number here including the country code. For example, entering 1905 blocks numbers with country code 1 and area code 905. ',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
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
    describeRoute({
      description:
        'Use this API to add BYOC phone numbers(provided to you by your carrier) to Zoom.\n\n**Scope:** `phone:write:admin` or `phone:write` or `phone:master`\n\n**Prerequisites:**<br>\n* The account must hold a business or enterprise plan and Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
      operationId: 'addBYOCNumber',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { phone_numbers: [{ id: 'incididunt', number: '+123456789' }] },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone number.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in e164 format.' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone number.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in e164 format.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created**',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`\n\nValidation failed. Adding batch phone numbers are limited to 50 per request.\n\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad request**\n\nBYOC phone numbers are not enabled for this account.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**\n\n**Error Code:** `124` Account does not exist: {accountId}. ',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**\n\nThe following account carrier does not exist: {0}.',
        },
        '429': {
          description:
            '**HTTP Status Code:** `429` **Too Many Requests**\n\n You have reached the maximum number of concurrent requests for this account’s BYOC phone numbers.',
        },
      },
      summary: 'Add BYOC phone numbers',
      tags: ['Phone'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          carrier: Type.String({ description: 'Name of the carrier.' }),
          phone_numbers: Type.Array(Type.String(), {
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the site. This field is only required if you have enabled multiple sites in the account. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) or [Adding a site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15) for details.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          carrier: Type.String({ description: 'Name of the carrier.' }),
          phone_numbers: Type.Array(Type.String(), {
            description: 'Phone number(s) to be added to Zoom. The value should be in e164 format.',
          }),
          site_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        'Retrieve [call logs](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-Call-Logs) for an account. \n\n**Scopes**: `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:**<br>\n1. Business or Enterprise account<br>\n2. A Zoom Phone license<br>\n3. Account Owner and a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) with Zoom Phone Management<br>',
      operationId: 'accountCallLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_logs: [
                      {
                        call_type: 'voip',
                        callee_name: 'somename',
                        callee_number: '34567889',
                        callee_number_type: '2',
                        caller_name: 'ullamconame',
                        caller_number: '12345678',
                        caller_number_type: '1',
                        date_time: '2019-05-19T20:00:00Z',
                        direction: 'inbound',
                        duration: 18677470,
                        id: 'sjbkfdsbfsdf',
                        owner: {
                          extension_number: 1009,
                          id: '29QVgYBGRmOM5VlC0DmLgg',
                          name: 'Not_Delete_CallQueue_Recording',
                          type: 'callQueue',
                        },
                        result: 'no_answer',
                      },
                    ],
                    from: '2019-05-19',
                    page_count: 0,
                    page_number: 1,
                    page_size: 30,
                    to: '2019-05-20',
                    total_records: 0,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      call_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            answer_start_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
                              }),
                            ),
                            call_id: Type.Optional(
                              Type.String({ description: 'Unique identifier of the phone call.' }),
                            ),
                            call_type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('voip'),
                                  Type.Literal('pstn'),
                                  Type.Literal('tollfree'),
                                  Type.Literal('international'),
                                  Type.Literal('contactCenter'),
                                ],
                                {
                                  description:
                                    'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                                },
                              ),
                            ),
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            charge: Type.Optional(
                              Type.String({ description: 'Billing charge for the call.' }),
                            ),
                            client_code: Type.Optional(
                              Type.String({ description: 'Client code.' }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Start time of the call' }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            duration: Type.Optional(
                              Type.Integer({ description: 'Duration of the call in seconds.' }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Call Log ID' })),
                            owner: Type.Optional(
                              Type.Object({
                                extension_number: Type.Optional(
                                  Type.Integer({ description: "The owner's extension number." }),
                                ),
                                id: Type.Optional(Type.String({ description: 'The owner ID.' })),
                                name: Type.Optional(
                                  Type.String({ description: 'The owner name.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('user'),
                                      Type.Literal('callQueue'),
                                      Type.Literal('autoReceptionist'),
                                      Type.Literal('commonAreaPhone'),
                                      Type.Literal('sharedLineGroup'),
                                    ],
                                    {
                                      description:
                                        'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                                    },
                                  ),
                                ),
                              }),
                            ),
                            path: Type.Optional(Type.String({ description: 'Path of the call. ' })),
                            rate: Type.Optional(
                              Type.String({ description: 'Billing rate for the call.' }),
                            ),
                            recording_id: Type.Optional(
                              Type.String({
                                description: 'Unique identifier of the call recording.',
                              }),
                            ),
                            recording_type: Type.Optional(
                              Type.Union([Type.Literal(1), Type.Literal(2)], {
                                description:
                                  'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
                              }),
                            ),
                            result: Type.Optional(
                              Type.String({
                                description:
                                  'Result of the call. "call_connected" | "recorded" | "no_answer"',
                              }),
                            ),
                            site: Type.Optional(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the site where the phone number is assigned.',
                                  }),
                                ),
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({ description: 'User ID of the call log owner.' }),
                            ),
                            waiting_time: Type.Optional(
                              Type.String({
                                description:
                                  'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
                              }),
                            ),
                          }),
                          { description: 'Call Log' },
                        ),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description: 'Date from which you would like to view the logs.',
                        }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description: 'Date up to which you would like to view the phone log.',
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Account Call Logs' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      call_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            answer_start_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  "GMT date and time at which the inbound call was answered. The value of this field is in `yyyy-MM-dd'T'HH:mm:ss'Z'` format.\n\t\t",
                              }),
                            ),
                            call_id: Type.Optional(
                              Type.String({ description: 'Unique identifier of the phone call.' }),
                            ),
                            call_type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('voip'),
                                  Type.Literal('pstn'),
                                  Type.Literal('tollfree'),
                                  Type.Literal('international'),
                                  Type.Literal('contactCenter'),
                                ],
                                {
                                  description:
                                    'The type of call:\n*`voip` (Voice over IP)\n*`pstn` (Public Switched Telephone Network)\n*`tollfree`\n*`international`\n*`contactCenter`',
                                },
                              ),
                            ),
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            charge: Type.Optional(
                              Type.String({ description: 'Billing charge for the call.' }),
                            ),
                            client_code: Type.Optional(
                              Type.String({ description: 'Client code.' }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Start time of the call' }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            duration: Type.Optional(
                              Type.Integer({ description: 'Duration of the call in seconds.' }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Call Log ID' })),
                            owner: Type.Optional(
                              Type.Object({
                                extension_number: Type.Optional(
                                  Type.Integer({ description: "The owner's extension number." }),
                                ),
                                id: Type.Optional(Type.String({ description: 'The owner ID.' })),
                                name: Type.Optional(
                                  Type.String({ description: 'The owner name.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('user'),
                                      Type.Literal('callQueue'),
                                      Type.Literal('autoReceptionist'),
                                      Type.Literal('commonAreaPhone'),
                                      Type.Literal('sharedLineGroup'),
                                    ],
                                    {
                                      description:
                                        'The owner type:\n*`user`\n*`callQueue`\n*`autoReceptionist`\n*`commonAreaPhone`\n*`sharedLineGroup`',
                                    },
                                  ),
                                ),
                              }),
                            ),
                            path: Type.Optional(Type.String({ description: 'Path of the call. ' })),
                            rate: Type.Optional(
                              Type.String({ description: 'Billing rate for the call.' }),
                            ),
                            recording_id: Type.Optional(
                              Type.String({
                                description: 'Unique identifier of the call recording.',
                              }),
                            ),
                            recording_type: Type.Optional(
                              Type.Union([Type.Literal(1), Type.Literal(2)], {
                                description:
                                  'Type of call recording:<br>\n`1` OnDemand<br>\n`2` Automatic',
                              }),
                            ),
                            result: Type.Optional(
                              Type.String({
                                description:
                                  'Result of the call. "call_connected" | "recorded" | "no_answer"',
                              }),
                            ),
                            site: Type.Optional(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the site where the phone number is assigned.',
                                  }),
                                ),
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({ description: 'User ID of the call log owner.' }),
                            ),
                            waiting_time: Type.Optional(
                              Type.String({
                                description:
                                  'Duration that a  **call queue member** takes to answer a call from the time it started ringing. The value of the duration is in seconds.\n\t\t\t',
                              }),
                            ),
                          }),
                          { description: 'Call Log' },
                        ),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description: 'Date from which you would like to view the logs.',
                        }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description: 'Date up to which you would like to view the phone log.',
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Account Call Logs' },
                  ),
                ),
              ),
            },
          },
          description: "**HTTP Status Code:** `200`<br>\nAccount's call logs returned.",
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nError retrieving call logs.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get account's call logs",
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          next_page_token: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          time_type: Type.Optional(
            Type.Union([Type.Literal('startTime'), Type.Literal('endTime')], {
              default: 'startTime',
            }),
          ),
          site_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues',
    describeRoute({
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to list Call queues.<br><br>\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'listCallQueues',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_queues: [
                      {
                        extension_number: 1011,
                        id: 'gdfgd4fg',
                        name: 'My test call queue',
                        phone_numbers: [{ id: '01', number: '875489', source: 'internal' }],
                        site: { id: 'vCESddfg_ixWA', name: 'Main Site' },
                        status: 'active',
                      },
                    ],
                    next_page_token: 'nisidfyolore',
                    page_size: 1,
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_queues: Type.Optional(
                      Type.Array(
                        Type.Object({
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number assigned to the queue.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the Call Queue.' }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique Identifier of the Phone number assigned.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number.' }),
                                ),
                                source: Type.Optional(
                                  Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                                    description: 'Source',
                                  }),
                                ),
                              }),
                              { description: 'Phone number(s) assigned to the call queue.' },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                                }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description:
                                'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned from a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records found for this query.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_queues: Type.Optional(
                      Type.Array(
                        Type.Object({
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number assigned to the queue.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the Call Queue.' }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique Identifier of the Phone number assigned.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number.' }),
                                ),
                                source: Type.Optional(
                                  Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                                    description: 'Source',
                                  }),
                                ),
                              }),
                              { description: 'Phone number(s) assigned to the call queue.' },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned. ',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                                }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description:
                                'Status of the Call Queue.<br>`active`: Call queue is enabled and active.<br>`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned from a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records found for this query.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nCall Queues listed successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List call queues',
      tags: ['Phone Call Queues'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          next_page_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues',
    describeRoute({
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to [create a call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_e81faeeb-9184-429a-aaea-df49ff5ff413).<br> You can add phone users or common area phones to call queues.\n\n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'createCallQueue',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    extension_number: 10201,
                    id: 'SujgNzKq-w',
                    name: 'testing123',
                    status: 'active',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: 'Extension number assigned for the Call Queue.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Call Queue.' })),
                    status: Type.Optional(
                      Type.String({
                        description:
                          'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: 'Extension number assigned for the Call Queue.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Call Queue.' })),
                    status: Type.Optional(
                      Type.String({
                        description:
                          'Status of the Call Queue.<br>\n`active`: Call queue is enabled and active.<br>\n`inactive`: Call queue is inactive. Inactive call queues cannot be called but will retain its settings and appear in the [Call Queues](https://zoom.us/pbx/page/telephone/groups#/groups) page.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `201` **Created**<br>\nCall Queue created successfully.',
        },
        '400': {
          description:
            '\n**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed.<br>\nMultiple Site is disabled.<br>\nSite does not exist.<br> {extensionNumber} is out of range<br> Exceeded the maximum number to add members per time<br><br>\n**Error Code:** `400`<br> Invalid short number length.<br> Extension number {extensionNumber} is already used.<br>\n**Error Code:** `412` The maximum number of Call Queue members is up to {maxSize}.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\n User not found: {userId}\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a call queue',
      tags: ['Phone Call Queues'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
          ),
          extension_number: Type.Optional(
            Type.Integer({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number..',
            }),
          ),
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description:
                            'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                        }),
                      ),
                      id: Type.Optional(
                        Type.String({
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
          name: Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'Name of the Call Queue.',
          }),
          site_id: Type.String({
            description:
              'Unique identifier of the site. Required only if [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) have been enabled. This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
          }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
          ),
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      '**Optional**<br>\nUnique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). This can be retrieved from the List Common Area Phones API.',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description:
                            'Email address of the user. This can be retrieved from the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
                        }),
                      ),
                      id: Type.Optional(
                        Type.String({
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
          name: Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'Name of the Call Queue.',
          }),
          site_id: Type.String({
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
    describeRoute({
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to get information on a specific Call Queue.<br><br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getACallQueue',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    extension_number: 10001,
                    id: 'jIfhghXFA',
                    members: {
                      users: [
                        {
                          id: 'z8hfgh8uQ',
                          level: 'manager',
                          name: 'Lisa Yankowski',
                          receive_call: true,
                        },
                      ],
                    },
                    name: 'Test-Callqueue',
                    site: { id: 'CcvcvnWA', name: 'Main Site' },
                    status: 'active',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({ description: 'Extension number assigned to the Call Queue.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                    ),
                    members: Type.Optional(
                      Type.Object({
                        common_area_phones: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                                }),
                              ),
                            }),
                          ),
                        ),
                        users: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description: 'User ID: Unique Identifier of the user.',
                                }),
                              ),
                              level: Type.Optional(
                                Type.Union([Type.Literal('manager'), Type.Literal('user')], {
                                  description:
                                    'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the user.' }),
                              ),
                              receive_call: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Determines whether the user can receive calls or not.',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Call Queue.' })),
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the number.' }),
                          ),
                          number: Type.Optional(Type.String({ description: 'Phone number.' })),
                          source: Type.Optional(
                            Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                              description: 'Source',
                            }),
                          ),
                        }),
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                          }),
                        ),
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description: 'Status of the Call Queue.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    extension_number: Type.Optional(
                      Type.Integer({ description: 'Extension number assigned to the Call Queue.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Call Queue.' }),
                    ),
                    members: Type.Optional(
                      Type.Object({
                        common_area_phones: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).',
                                }),
                              ),
                            }),
                          ),
                        ),
                        users: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description: 'User ID: Unique Identifier of the user.',
                                }),
                              ),
                              level: Type.Optional(
                                Type.Union([Type.Literal('manager'), Type.Literal('user')], {
                                  description:
                                    'Level of the user. The value can be one of the following:<br>\n`manager`: A call queue manager has the privilege to change call queue settings, policy settings and manage recordings and voicemail inbox. There can only be one manager for each call queue.<br><br>\n`user`: Regular user without the privileges of a manager.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the user.' }),
                              ),
                              receive_call: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Determines whether the user can receive calls or not.',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Call Queue.' })),
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the number.' }),
                          ),
                          number: Type.Optional(Type.String({ description: 'Phone number.' })),
                          source: Type.Optional(
                            Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                              description: 'Source',
                            }),
                          ),
                        }),
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                          }),
                        ),
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description: 'Status of the Call Queue.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nCall Queue details retrieved successfully. ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\n The group does not exist, groupId:{callQueueId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get call queue details',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    describeRoute({
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to delete a Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'deleteACallQueue',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nCall Queue deleted successfully. ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `400`<br>\nThe group does not exist, groupId:{callQueueId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a call queue',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    describeRoute({
      description:
        'Call queues allow you to route incoming calls to a group of users. For instance, you can use call queues to route calls to various departments in your organization such as sales, engineering, billing, customer service etc.<br> Use this API to update information of a specific Call Queue.<br> \n**Prerequisites:**<br>\n* Pro, Business, or Education account\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'updateCallQueue',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nCall Queue details updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{groupId}<br>\nTimezone not found in the system.<br><br>\n**Error Code:** `400`<br>\nUnable to update this call queue as it is used for internal safety response team.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update call queue details',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
          ),
          extension_number: Type.Optional(
            Type.Integer({
              description:
                'Phone extension number for the site.<br>\n\nIf a site code has been [assigned](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number instead of the original extension number.',
            }),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 32, description: 'Name of the Call Queue.' }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description:
                'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            }),
          ),
          timezone: Type.Optional(
            Type.String({
              description:
                '[Timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) of the Call Queue.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ maxLength: 32, description: 'Description for the Call Queue.' }),
          ),
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({ maxLength: 32, description: 'Name of the Call Queue.' }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) where the Call Queue is assigned.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description:
                'Status of the Call Queue. Allowed values:<br>\n`active`<br>\n`inactive`',
            }),
          ),
          timezone: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        "A call queue manager has the privileges to maanage the call queue's voicemail inbox and recordings, change all call queue settings and call queue policy settings.<br><br> Use this API to to set another phone user as the [call queue manager](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues#h_db06854b-e6a3-4afe-ba15-baf58f31f90c).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'changeCallQueueManager',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nCall queue manager changed successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{callQueueId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser not found: {userId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Change call queue manager',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          member_id: Type.Optional(
            Type.String({
              description:
                'Unique Identifier (userId) or email address of the user who will be the new call queue manager.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          member_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        'Add phone users and/or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) as members to a specific Call Queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addMembersToCallQueue',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '**HTTP Status Code:** `201` **Created**<br>\nMembers added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{callQueueId}.<br>\nExceeded the maximum number to add members per time.<br><br>\n**Error Code:** `412`<br>\nThe maximum number of Call Queue members is up to {maxSize}.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1001`<br>\nUser not found: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add members to a call queue',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({ format: 'email', description: 'Email address of the user.' }),
                      ),
                      id: Type.Optional(
                        Type.String({ description: 'User ID: Unique Identifier of the user.' }),
                      ),
                    }),
                  ),
                ),
              },
              { description: 'A maximum of 10 members can be added at a time.' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Array of one or more Common Area Phone Ids of the Common Area Phone(s) that you would like to add to the Call Queue.',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({ format: 'email', description: 'Email address of the user.' }),
                      ),
                      id: Type.Optional(
                        Type.String({ description: 'User ID: Unique Identifier of the user.' }),
                      ),
                    }),
                  ),
                ),
              },
              { description: 'A maximum of 10 members can be added at a time.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    describeRoute({
      description:
        'Use this API to remove all members from a Call Queue who were previously assigned to that Call Queue. The members could be phone users or [common area phones](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones).\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'unassignAllMembers',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nMember unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{callQueueId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign all members',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    describeRoute({
      description:
        'Use this API to remove a member from a Call Queue who was previously added to that Call Queue. The member could be a phone user or a [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). A member who is a Call Queue Manager cannot be unassigned from the Call Queue using this API. \n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'unassignMemberFromCallQueue',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nMember unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{callQueueId}.\n**Error Code:** `400`<br>Unable to delete manager<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\nUnable to find group member',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign a member',
      tags: ['Phone Call Queues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ callQueueId: Type.String(), memberId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    describeRoute({
      description:
        'After [buying phone number(s)](https://support.zoom.us/hc/en-us/articles/360020808292#h_007ec8c2-0914-4265-8351-96ab23efa3ad), you can assign it, allowing callers to directly dial a number to reach a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions\n* Zoom Phone license<br>\n**Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'assignPhoneToCallQueue',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '**HTTP Status Code:** `204` **No Content**<br>\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign numbers to a call queue',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number.' })),
              }),
              {
                description:
                  'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
              },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number.' })),
              }),
              {
                description:
                  'Provide either the `id` or the `number` field. Only a max of 5 numbers can be assigned to a call queue at a time.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    describeRoute({
      description:
        'Use this API to unbind all phone numbers that are assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues) After successful unbinding, the numbers will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br> If you only need to unassign a specific phone number, use the Unassign a Phone Number API instead. <br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'unassignAPhoneNumCallQueue',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone numbers unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed. The group does not exist, groupId:{callQueueId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign all phone numbers',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    describeRoute({
      description:
        "After assigning a phone number, you can unbind it if you don't want it to be assigned to a [Call Queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues). Use this API to unbind a phone number from a Call Queue. After successful unbinding, the number will appear in the [Unassigned tab](https://zoom.us/signin#/numbers/unassigned).<br><br>\n**Prerequisites:**\n* Pro or higher account palan\n* Account owner or admin permissions\n* Zoom Phone license <br> **Scopes:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n",
      operationId: 'unAssignPhoneNumCallQueue',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone Number unassigned successfuly.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation failed. The group does not exist, groupId:{callQueueId}.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `404`<br>\nPhone number not belong to call queue.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign a phone number',
      tags: ['Phone Call Queues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ callQueueId: Type.String(), phoneNumberId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    describeRoute({
      description:
        'Use this API to view [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091#h_cbc9f2a3-e06c-4daa-83d4-ddbceef9c77b) from the call queue.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account with Zoom Phone license.\n* [Automatic call recordings](https://support.zoom.us/hc/en-us/articles/360033511872#h_fcb297bb-14e8-4094-91ca-dc61e1a18734) must be enabled in the Policy Settings for call queues. <br> **Scope:** `phone:read:admin`<br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n\n\n',
      operationId: 'getCallQueueRecordings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'fg4t65hy',
                    page_size: 1,
                    recordings: [
                      {
                        callee_name: 'dfhjdvf',
                        callee_number: '900138752313210',
                        callee_number_type: 'internal',
                        caller_name: 'idvdfdf',
                        caller_number: '+900138732313213',
                        caller_number_type: 'internal',
                        date_time: '2026-08-11',
                        direction: 'outbound',
                        download_url: 'sjhgkdfg.fdghfb/fdgfdg',
                        duration: 20,
                        id: 'dvfv5gg',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    from: Type.Optional(Type.String({ description: 'Start date.' })),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    recordings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          callee_name: Type.Optional(
                            Type.String({ description: 'Contact name of the callee.' }),
                          ),
                          callee_number: Type.Optional(
                            Type.String({ description: 'Name of the callee.' }),
                          ),
                          callee_number_type: Type.Optional(
                            Type.String({
                              description:
                                'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
                            }),
                          ),
                          caller_name: Type.Optional(
                            Type.String({ description: 'Name of the caller.' }),
                          ),
                          caller_number: Type.Optional(
                            Type.String({ description: 'Phone number of the caller.' }),
                          ),
                          caller_number_type: Type.Optional(
                            Type.String({
                              description:
                                'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
                            }),
                          ),
                          date_time: Type.Optional(
                            Type.String({ format: 'date', description: 'Date of the recording.' }),
                          ),
                          direction: Type.Optional(
                            Type.String({
                              description:
                                'Direction of call. The value of this field can be either `outbound` or `inbound`.',
                            }),
                          ),
                          download_url: Type.Optional(
                            Type.String({
                              description: 'URL using which the recording can be downloaded.',
                            }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Duration of the call.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the recording.' }),
                          ),
                        }),
                      ),
                    ),
                    to: Type.Optional(Type.String({ description: 'End date.' })),
                    total_records: Type.Optional(
                      Type.String({
                        description: 'The total number of records returned for this API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    from: Type.Optional(Type.String({ description: 'Start date.' })),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    recordings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          callee_name: Type.Optional(
                            Type.String({ description: 'Contact name of the callee.' }),
                          ),
                          callee_number: Type.Optional(
                            Type.String({ description: 'Name of the callee.' }),
                          ),
                          callee_number_type: Type.Optional(
                            Type.String({
                              description:
                                'Phone number type of the callee.<br>`1`- Internal<br>`2`- External',
                            }),
                          ),
                          caller_name: Type.Optional(
                            Type.String({ description: 'Name of the caller.' }),
                          ),
                          caller_number: Type.Optional(
                            Type.String({ description: 'Phone number of the caller.' }),
                          ),
                          caller_number_type: Type.Optional(
                            Type.String({
                              description:
                                'Phone number type of the caller.<br>`1`- Internal<br>`2`- External',
                            }),
                          ),
                          date_time: Type.Optional(
                            Type.String({ format: 'date', description: 'Date of the recording.' }),
                          ),
                          direction: Type.Optional(
                            Type.String({
                              description:
                                'Direction of call. The value of this field can be either `outbound` or `inbound`.',
                            }),
                          ),
                          download_url: Type.Optional(
                            Type.String({
                              description: 'URL using which the recording can be downloaded.',
                            }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Duration of the call.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the recording.' }),
                          ),
                        }),
                      ),
                    ),
                    to: Type.Optional(Type.String({ description: 'End date.' })),
                    total_records: Type.Optional(
                      Type.String({
                        description: 'The total number of records returned for this API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get call queue recordings',
      tags: ['Phone Call Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callQueueId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          from: Type.Optional(Type.String({ format: 'date' })),
          to: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/calling_plans',
    describeRoute({
      description:
        'List all Zoom Phone [calling plans](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that are enabled for a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom phone license. <br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listCallingPlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    calling_plans: [
                      {
                        assigned: 1,
                        available: 9,
                        name: 'US/Canada metered calling plan',
                        subscribed: 10,
                        type: 100,
                      },
                      {
                        assigned: 2,
                        available: 2,
                        name: 'Australia/New Zealand metered calling plan',
                        subscribed: 4,
                        type: 101,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    calling_plans: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assigned: Type.Optional(
                            Type.Integer({ description: 'Total number of plan used.' }),
                          ),
                          available: Type.Optional(
                            Type.Integer({
                              description:
                                'Remaining number of calling plans that can be assigned.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the plan.' })),
                          subscribed: Type.Optional(
                            Type.Integer({
                              description: 'Total number of plan subscriptions bought.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Integer({
                              description:
                                'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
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
                toStandardSchemaV1(
                  Type.Object({
                    calling_plans: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assigned: Type.Optional(
                            Type.Integer({ description: 'Total number of plan used.' }),
                          ),
                          available: Type.Optional(
                            Type.Integer({
                              description:
                                'Remaining number of calling plans that can be assigned.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the plan.' })),
                          subscribed: Type.Optional(
                            Type.Integer({
                              description: 'Total number of plan subscriptions bought.',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Integer({
                              description:
                                'Plan type. Refer to the Plan Number section [here](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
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
            '**HTTP Status Code:** `200` **OK**<br>\nCalling plans listed successfully.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List calling plans',
      tags: ['Phone'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/common_area_phones',
    describeRoute({
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [list all common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br><br>\n**Scope:** `phone:read:admin`<br> \n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listCommonAreaPhones',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    common_area_phones: [
                      {
                        calling_plans: [{ name: 'string', type: 'string' }],
                        device_type: 'string',
                        display_name: 'string',
                        id: 'string',
                        mac_address: 'string',
                        phone_numbers: [{ id: 'string', number: 'string', source: 'string' }],
                        site: { id: 'string', name: 'string' },
                        status: 'string',
                      },
                    ],
                    next_page_token: 'string',
                    page_size: 'integer',
                    total_records: 'integer',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    common_area_phones: Type.Optional(
                      Type.Array(
                        Type.Object({
                          calling_plans: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(Type.String({ description: 'Plan name.' })),
                                type: Type.Optional(
                                  Type.String({
                                    description:
                                      '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          device_type: Type.Optional(
                            Type.String({
                              description:
                                'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
                            }),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'Display name of the common area phone.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the common area phone.',
                            }),
                          ),
                          mac_address: Type.Optional(
                            Type.String({ description: ' Mac address or serial number.' }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique Identifier of the Phone number.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number.' }),
                                ),
                                source: Type.Optional(
                                  Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                                    description:
                                      'Phone number source. The value can be either `internal` or `external`.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                'Status of the common area phone. It can be either `online` or `offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'Total number of records returned from a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'Total number of records found for this query.',
                        default: 30,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    common_area_phones: Type.Optional(
                      Type.Array(
                        Type.Object({
                          calling_plans: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(Type.String({ description: 'Plan name.' })),
                                type: Type.Optional(
                                  Type.String({
                                    description:
                                      '[Plan Number](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans).',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          device_type: Type.Optional(
                            Type.String({
                              description:
                                'Type of device (manufacturer name + model name). Refer to the table here for a list of [supported devices](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice).',
                            }),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'Display name of the common area phone.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the common area phone.',
                            }),
                          ),
                          mac_address: Type.Optional(
                            Type.String({ description: ' Mac address or serial number.' }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique Identifier of the Phone number.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number.' }),
                                ),
                                source: Type.Optional(
                                  Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                                    description:
                                      'Phone number source. The value can be either `internal` or `external`.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                'Status of the common area phone. It can be either `online` or `offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'Total number of records returned from a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'Total number of records found for this query.',
                        default: 30,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nList of Common Area Phones retrieved successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List common area phones',
      tags: ['Common Area Phones'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/common_area_phones',
    describeRoute({
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to [add a common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones#h_2d0da347-c35a-4993-9771-e21aaa568deb).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scope:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addCommonAreaPhone',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { display_name: 'Common Area Phone - lobby', id: 'comfgfd45um' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    display_name: Type.Optional(
                      Type.String({ description: 'Display name of the common area phone.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the common area phone.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    display_name: Type.Optional(
                      Type.String({ description: 'Display name of the common area phone.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the common area phone.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `201` **Created**<br>\n\nCommon area phone added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation failed.<br>\n* Phone manufacturer does not exist.\n* Phone model does not exist.\n* Phone manufacturer is not supported.<br><br>\n**Error Code:** `400`<br>\nThe MAC Address is invalid.\n',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409`<br>\n**Error Code:** `409`<br>\nThe MAC Address already exists in the system.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add a common area phone',
      tags: ['Common Area Phones'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'Description for the common area phone.' }),
          ),
          display_name: Type.String({ description: 'Display name of the Common area phone.' }),
          extension_number: Type.Integer({
            description:
              'Extension number assigned to the common area phone. If site code is enabled, provide the short extension number instead.',
          }),
          mac_address: Type.String({
            description:
              'Mac Address (serial number) of the common area desk phone. These examples show the formats supported: `64-16-7f-37-90-92` or `64167f379092`',
          }),
          model: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Device Model name. Refer to the "Model Name" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/zoomphone-supporteddevice) table.',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672). This can be retrieved from the [List Phone Sites](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/listphonesites) API.',
            }),
          ),
          time_zone: Type.Optional(
            Type.String({
              description:
                '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists) for the common area phone.',
            }),
          ),
          type: Type.String({
            minLength: 1,
            maxLength: 50,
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
    describeRoute({
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to get details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br>For the `commonAreaPhoneId`, use the unique identifier or the Mac address of the common area phone. The Mac address can be hyphenated (00-04-f2-5e-ec-3c) or not hyphenated (0004f25eec3c).<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getACommonAreaPhone',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    device_type: 'Cisco cp7821',
                    display_name: 'testcommonareaphone',
                    id: 'd6dfgdfgfdgiglw',
                    mac_address: '105f11123456',
                    provision: {
                      sip_accounts: [
                        {
                          authorization_id: '1234567894',
                          outbound_proxy: 'abcd.zoom.us:1001',
                          password: 'SomeRandomPasswordValue',
                          sip_domain: 'abc.zoomcloudpbx.com',
                          user_name: '71600000002730',
                        },
                      ],
                      type: 'manual',
                    },
                    site: { id: 'CEdfdfgdgixWA', name: 'Main Site' },
                    status: 'offline',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    device_type: Type.Optional(
                      Type.String({
                        description: 'Type of device (manufacturer name + model name).',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the common area phone.' }),
                    ),
                    mac_address: Type.Optional(
                      Type.String({ description: ' Mac address or serial number.' }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'Display name of the common area phone.' }),
                    ),
                    provision: Type.Optional(
                      Type.Object(
                        {
                          sip_accounts: Type.Optional(
                            Type.Array(
                              Type.Object({
                                authorization_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Authorization ID of the SIP account provided in the provisioning process.',
                                  }),
                                ),
                                outbound_proxy: Type.Optional(
                                  Type.String({
                                    description:
                                      'Outbound proxy provided in the provisioning process.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password entered during the  provisioning process. ',
                                  }),
                                ),
                                sip_domain: Type.Optional(
                                  Type.String({
                                    description:
                                      'SIP Domain provided in the provisioning process.<br> \n ',
                                  }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('assisted'),
                                Type.Literal('ztp'),
                                Type.Literal('manual'),
                              ],
                              {
                                description:
                                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                              },
                            ),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                            }),
                          ),
                        },
                        { description: 'Provisioning information of the common area phone.' },
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Name of the site.' })),
                      }),
                    ),
                    status: Type.Optional(
                      Type.String({
                        description:
                          'Status of the common area phone. It can be either `online` or `offline`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    device_type: Type.Optional(
                      Type.String({
                        description: 'Type of device (manufacturer name + model name).',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the common area phone.' }),
                    ),
                    mac_address: Type.Optional(
                      Type.String({ description: ' Mac address or serial number.' }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'Display name of the common area phone.' }),
                    ),
                    provision: Type.Optional(
                      Type.Object(
                        {
                          sip_accounts: Type.Optional(
                            Type.Array(
                              Type.Object({
                                authorization_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Authorization ID of the SIP account provided in the provisioning process.',
                                  }),
                                ),
                                outbound_proxy: Type.Optional(
                                  Type.String({
                                    description:
                                      'Outbound proxy provided in the provisioning process.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password entered during the  provisioning process. ',
                                  }),
                                ),
                                sip_domain: Type.Optional(
                                  Type.String({
                                    description:
                                      'SIP Domain provided in the provisioning process.<br> \n ',
                                  }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('assisted'),
                                Type.Literal('ztp'),
                                Type.Literal('manual'),
                              ],
                              {
                                description:
                                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                              },
                            ),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                            }),
                          ),
                        },
                        { description: 'Provisioning information of the common area phone.' },
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Name of the site.' })),
                      }),
                    ),
                    status: Type.Optional(
                      Type.String({
                        description:
                          'Status of the common area phone. It can be either `online` or `offline`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nCommon Area Phone details returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nDevice does not exist in the system.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get common area phone details',
      tags: ['Common Area Phones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ commonAreaPhoneId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    describeRoute({
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to remove the [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) from Zoom Phone System in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteCommonAreaPhone',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nCommon Area Phone deleted successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\nValidation Failed<br>\nDevice does not exist in the system.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a common area phone',
      tags: ['Common Area Phones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ commonAreaPhoneId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    describeRoute({
      description:
        "A common area phone can be provisioned by a Zoom account owner or a Zoom admin so that anyone in an organization can use it. For example, if your office has shared desks that don't belong to a specific employees, you could add a common area phone so that any person can use it.<br> Use this API to update details on a specific [common area phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones) in an account.<br><br>**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license.\n* Account owner or admin permissions.\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'updateCommonAreaPhone',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nCommon Area Phone information updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed. Device does not exist in the system.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update common area phone',
      tags: ['Common Area Phones'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ commonAreaPhoneId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Display name of the common area phone.' }),
          ),
          extension_number: Type.Optional(
            Type.Integer({
              description:
                'Extension number of the phone. If site code is enabled, provide short extension number instead.',
            }),
          ),
          mac_address: Type.Optional(
            Type.String({
              description:
                ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) to which the common area desk phone is assigned.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Display name of the common area phone.' }),
          ),
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          mac_address: Type.Optional(
            Type.String({
              description:
                ' Mac address or serial number of the device. Examples of supported format: "64-16-7f-37-90-92" or "64167f379092".',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        "The [main company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users in your account as their caller ID while making calls.<br><br> Use this API to [change the main company number](https://support.zoom.us/hc/en-us/articles/360028553691#h_82414c34-9df2-428a-85a4-efcf7f9e0d72) of an account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher account plan.\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'changeMainCompanyNumber',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nMain company number updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br><br>\nTarget phone number can not be set as main company number.<br>\nUnable to update this number as it is used for outbound caller ID to public safety answering point.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `404`\nphoneNumber does not exist, phonenumberId:{phonenumberId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Change main company number',
      tags: ['Phone'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          phone_number: Type.Optional(
            Type.String({
              description:
                'Provide either the unique identifier of the phone number (id) or the phone number itself in e164 format (e.g: +199955500123).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          phone_number: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        'List all the [desk phone devices](https://support.zoom.us/hc/en-us/articles/360021119092) that are configured with Zoom Phone on an account. To view devices that have not yet been assigned to a user, set the value of the `type` query parameter as `unassigned` and to view devices that have been assigned, set the value as `assigned`.<br><br>\n**Scopes:** `phone:read:admin`\n <br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPhoneDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    devices: [
                      {
                        assignee: { extension_number: 123, id: 'i242djsgrg', name: 'Pooja' },
                        device_type: 'AudioCodes405',
                        display_name: "Pooja's Phone",
                        id: '1234324',
                        mac_address: '203a07240534',
                        site: { id: 'sdfdgdg32', name: 'HQ site' },
                        status: 'online',
                      },
                    ],
                    next_page_token: 'proident in o',
                    page_size: 80839828,
                    total_records: 'qui sunt esse',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    devices: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assignee: Type.Optional(
                            Type.Object({
                              extension_number: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Extension number of the Zoom Phone used by the user.',
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'User ID of the user to whom the device has been assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the user.' }),
                              ),
                            }),
                          ),
                          device_type: Type.Optional(
                            Type.String({
                              description: 'Includes manufacturer name and the model name.',
                            }),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'Display name of the device.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Device ID - Unique Identifier of the Device.',
                            }),
                          ),
                          mac_address: Type.Optional(
                            Type.String({
                              description: 'MAC address or serial number of the device.',
                            }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                                }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('online'), Type.Literal('offline')], {
                              description:
                                'Status of the device. The value is either `online` or `offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned with a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.String({
                        description:
                          'The total number of records found for the query across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    devices: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assignee: Type.Optional(
                            Type.Object({
                              extension_number: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Extension number of the Zoom Phone used by the user.',
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'User ID of the user to whom the device has been assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the user.' }),
                              ),
                            }),
                          ),
                          device_type: Type.Optional(
                            Type.String({
                              description: 'Includes manufacturer name and the model name.',
                            }),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'Display name of the device.' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Device ID - Unique Identifier of the Device.',
                            }),
                          ),
                          mac_address: Type.Optional(
                            Type.String({
                              description: 'MAC address or serial number of the device.',
                            }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                                }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('online'), Type.Literal('offline')], {
                              description:
                                'Status of the device. The value is either `online` or `offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned with a single API call.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.String({
                        description:
                          'The total number of records found for the query across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nDevices listed successfully. ',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List devices',
      tags: ['Phone Devices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('assigned'), Type.Literal('unassigned')]),
          next_page_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/devices',
    describeRoute({
      description:
        'By default, all Zoom Phone users can make and receive calls using the Zoom desktop and mobile applications. Additionally, if a desk phone is required, use this API to [add a desk phone and assign it](https://support.zoom.us/hc/en-us/articles/360021119092#h_5ca07504-68a8-4c3d-ad0e-c1d3594436da) to a user.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* [Supported device](https://support.zoom.us/hc/en-us/articles/360001299063-Zoom-Voice-Supported-Devices)<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addPhoneDevice',
      responses: {
        '201': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `201` **Created**<br>\nDevice added successfully.  ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` **Validation failed.**<br>\nPhone manufacturer does not exist.<br>\nPhone model does not exist.<br>\nPhone manufacturer is not supported.<br><br>\n**Error Code:** `400`<br>\nThe MAC Address is invalid.<br>\nThe MAC Address already exists in the system.<br>\nEach user can be assigned up to three desk phones.<br>\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser not found: {userId}\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add a device',
      tags: ['Phone Devices'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assigned_to: Type.Optional(
            Type.String({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Type.String({
            maxLength: 255,
            description: 'Display name of the desk phone.',
          }),
          mac_address: Type.String({
            pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
          model: Type.Optional(
            Type.String({ maxLength: 50, description: 'Model name of the device.' }),
          ),
          type: Type.Optional(
            Type.String({ maxLength: 50, description: 'Manufacturer (brand) name of the device.' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          assigned_to: Type.Optional(
            Type.String({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Type.String({
            maxLength: 255,
            description: 'Display name of the desk phone.',
          }),
          mac_address: Type.String({
            pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
            description:
              "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
          }),
          model: Type.Optional(
            Type.String({ maxLength: 50, description: 'Model name of the device.' }),
          ),
          type: Type.Optional(
            Type.String({ maxLength: 50, description: 'Manufacturer (brand) name of the device.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/devices/:deviceId',
    describeRoute({
      description:
        'Get detailed information about a specific [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getADevice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assignee: { extension_number: 123, id: 'i242djsgrg', name: 'Pooja' },
                    device_type: 'Ribbon EdgeMarc302',
                    display_name: "Pooja's Phone",
                    id: '1234324',
                    mac_address: '203a07240534',
                    provision: {
                      sip_accounts: [
                        {
                          authorization_id: '123123',
                          outbound_proxy: '123123',
                          password: '1123',
                          shared_line: {
                            line_subscription: { display_name: 'Pooja', extension_number: 123123 },
                            outbound_caller_id: '+123123123',
                          },
                          sip_domain: '123.zoom.us',
                          user_name: '123123',
                        },
                      ],
                      type: 'manual',
                    },
                    site: { id: '123123', name: 'Main Site' },
                    status: 'offline',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    assignee: Type.Optional(
                      Type.Object(
                        {
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number of the Zoom Phone used by the user.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'User ID of the user to whom the device has been assigned.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the user.' })),
                        },
                        { description: 'User to whom the device has been assigned.' },
                      ),
                    ),
                    device_type: Type.Optional(
                      Type.String({
                        description: 'Includes manufacturer name and the model name.',
                      }),
                    ),
                    display_name: Type.Optional(
                      Type.String({ description: 'Display name of the device.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Device ID - Unique Identifier of the Device.' }),
                    ),
                    mac_address: Type.Optional(
                      Type.String({ description: 'MAC address or serial number of the device.' }),
                    ),
                    provision: Type.Optional(
                      Type.Object(
                        {
                          sip_accounts: Type.Optional(
                            Type.Array(
                              Type.Object({
                                authorization_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Authorization ID of the SIP account provided in the provisioning process.',
                                  }),
                                ),
                                outbound_proxy: Type.Optional(
                                  Type.String({
                                    description:
                                      'Outbound proxy provided in the provisioning process.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password entered during the  provisioning process. ',
                                  }),
                                ),
                                shared_line: Type.Optional(
                                  Type.Object(
                                    {
                                      alias: Type.Optional(Type.String({ description: 'Alias.' })),
                                      line_subscription: Type.Optional(
                                        Type.Object(
                                          {
                                            display_name: Type.Optional(
                                              Type.String({ description: 'Display name.' }),
                                            ),
                                            extension_number: Type.Optional(
                                              Type.Integer({ description: 'Extension number.' }),
                                            ),
                                            phone_number: Type.Optional(
                                              Type.String({ description: 'Phone number.' }),
                                            ),
                                          },
                                          { description: 'Line subscription.' },
                                        ),
                                      ),
                                      outbound_caller_id: Type.Optional(
                                        Type.String({ description: 'Outbound caller ID.' }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Return additional provisioning information with generic device SIP credentials.',
                                    },
                                  ),
                                ),
                                sip_domain: Type.Optional(
                                  Type.String({
                                    description:
                                      'SIP Domain provided in the provisioning process.<br> \n ',
                                  }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('assisted'),
                                Type.Literal('ztp'),
                                Type.Literal('manual'),
                              ],
                              {
                                description:
                                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                              },
                            ),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                            }),
                          ),
                        },
                        { description: 'Provisioning information of a device.' },
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                          }),
                        ),
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('online'), Type.Literal('offline')], {
                        description:
                          'Status of the device. The value is either `online` or `offline`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    assignee: Type.Optional(
                      Type.Object(
                        {
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number of the Zoom Phone used by the user.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description:
                                'User ID of the user to whom the device has been assigned.',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the user.' })),
                        },
                        { description: 'User to whom the device has been assigned.' },
                      ),
                    ),
                    device_type: Type.Optional(
                      Type.String({
                        description: 'Includes manufacturer name and the model name.',
                      }),
                    ),
                    display_name: Type.Optional(
                      Type.String({ description: 'Display name of the device.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Device ID - Unique Identifier of the Device.' }),
                    ),
                    mac_address: Type.Optional(
                      Type.String({ description: 'MAC address or serial number of the device.' }),
                    ),
                    provision: Type.Optional(
                      Type.Object(
                        {
                          sip_accounts: Type.Optional(
                            Type.Array(
                              Type.Object({
                                authorization_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Authorization ID of the SIP account provided in the provisioning process.',
                                  }),
                                ),
                                outbound_proxy: Type.Optional(
                                  Type.String({
                                    description:
                                      'Outbound proxy provided in the provisioning process.',
                                  }),
                                ),
                                password: Type.Optional(
                                  Type.String({
                                    description:
                                      'Password entered during the  provisioning process. ',
                                  }),
                                ),
                                shared_line: Type.Optional(
                                  Type.Object(
                                    {
                                      alias: Type.Optional(Type.String({ description: 'Alias.' })),
                                      line_subscription: Type.Optional(
                                        Type.Object(
                                          {
                                            display_name: Type.Optional(
                                              Type.String({ description: 'Display name.' }),
                                            ),
                                            extension_number: Type.Optional(
                                              Type.Integer({ description: 'Extension number.' }),
                                            ),
                                            phone_number: Type.Optional(
                                              Type.String({ description: 'Phone number.' }),
                                            ),
                                          },
                                          { description: 'Line subscription.' },
                                        ),
                                      ),
                                      outbound_caller_id: Type.Optional(
                                        Type.String({ description: 'Outbound caller ID.' }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Return additional provisioning information with generic device SIP credentials.',
                                    },
                                  ),
                                ),
                                sip_domain: Type.Optional(
                                  Type.String({
                                    description:
                                      'SIP Domain provided in the provisioning process.<br> \n ',
                                  }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({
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
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('assisted'),
                                Type.Literal('ztp'),
                                Type.Literal('manual'),
                              ],
                              {
                                description:
                                  '[Provisioning type](https://support.zoom.us/hc/en-us/articles/360033223411). The value can be one of the following:\n\n* `ztp` : Zero touch provisioning.\n* `assisted`: Assisted provisioning.\n* `manual`: Manual provisioning. \n\n',
                              },
                            ),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                'Provisioning URL. This field will only be returned for devices that were provisioned via `assisted` provisioning type.',
                            }),
                          ),
                        },
                        { description: 'Provisioning information of a device.' },
                      ),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'The [site](https://support.zoom.us/hc/en-us/articles/360020809672) of the phone user.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                          }),
                        ),
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('online'), Type.Literal('offline')], {
                        description:
                          'Status of the device. The value is either `online` or `offline`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nDevice information retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nDevice does not exist in the system.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get device details',
      tags: ['Phone Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/devices/:deviceId',
    describeRoute({
      description:
        'Remove a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092) from the Zoom Phone System Management.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions\n* Device must not have been assigned to a user.<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteADevice',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nDevice deleted successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` **Vaidation Failed.**<br>\nDevice does not exist in the system.\nOnly unassigned device can be deleted.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a device',
      tags: ['Phone Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/devices/:deviceId',
    describeRoute({
      description:
        'Update information of a [desk phone device](https://support.zoom.us/hc/en-us/articles/360021119092).<br><br>\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Phone license\n* Account owner or admin permissions<br>\n**Scopes:** `phone:write:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateADevice',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nDevice updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` <br>\nValidation failed. Device does not exist in the system.<br>\nInvalid userId.<br>\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1001`<br>\nUser not found: {userId}<br>\nThe user extension does not exist, extensionId: {extensionId}.\n',
        },
        '429': {
          description:
            '**HTTP Status Code:** `429` **Too Many Requests**<br>\n**Error Code:** `429`<br>\nEach user can be assigned up to three desk phones.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a device',
      tags: ['Phone Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assigned_to: Type.Optional(
            Type.String({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Type.Optional(
            Type.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
          ),
          mac_address: Type.Optional(
            Type.String({
              pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
              description:
                "The MAC address of the desk phone.<br> \nNote: If you're using a wireless phone, enter the wired MAC address, not the wireless MAC address.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          assigned_to: Type.Optional(
            Type.String({
              description:
                'User ID or email address of the user to whom this device is to be assigned. The User ID and the email of the user can be retrieved using the [List Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/users) API.',
            }),
          ),
          display_name: Type.Optional(
            Type.String({ maxLength: 255, description: 'Display name of the desk phone.' }),
          ),
          mac_address: Type.Optional(
            Type.String({
              pattern: '^([0-9A-Fa-f]{2}[:-]?){5}([0-9A-Fa-f]{2})$',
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
    describeRoute({
      description:
        'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list monthly call logs metrics. You can use query parameters to filter the response by date, site and MOS(Mean Opinion Score) of the call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Heavy`',
      operationId: 'listCallLogsMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_logs: [
                      {
                        call_id: '600097',
                        callee: {
                          codec: 'opus',
                          device_type: 'Windows_Client 5.2.42619.0804',
                          extension_number: '1003',
                          headset: 'Logitech USB Headset H340',
                          isp: 'other',
                          microphone: 'Logitech USB Headset H340',
                          phone_number: '+1200009995',
                          site_id: '8f71O86ghjIFAdQ',
                        },
                        caller: {
                          codec: 'opus',
                          device_type: 'Windows_Client 5.2.42619.0804',
                          extension_number: '1021',
                          headset: 'Logitech USB Headset H340',
                          isp: 'other',
                          microphone: 'Logitech USB Headset H340',
                          phone_number: '+100006180',
                          site_id: '8f71O6rWT8KFUGQmJIFAdQ',
                        },
                        date_time: '2020-09-11T05:38:53Z',
                        direction: 'internal',
                        duration: 75,
                        mos: '1.0',
                      },
                      {
                        call_id: '687000062',
                        callee: {
                          codec: 'opus',
                          device_type: 'Windows_Client 5.2.42619.0804',
                          extension_number: '1003',
                          headset: 'Logitech USB Headset H340',
                          isp: 'other',
                          microphone: 'Logitech USB Headset H340',
                          phone_number: '+120123435',
                          site_id: '8f87cgmJIFAdQ',
                        },
                        caller: {
                          codec: 'opus',
                          device_type: 'Windows_Client 5.2.42619.0804',
                          extension_number: '1021',
                          headset: 'Logitech USB Headset H340',
                          isp: 'other',
                          microphone: 'Logitech USB Headset H340',
                          phone_number: '+100003330',
                          site_id: '8f9586mJIFAdQ',
                        },
                        date_time: '2020-09-11T05:35:41Z',
                        direction: 'internal',
                        duration: 71,
                        mos: '1.0',
                      },
                      {
                        call_id: '68798685701826',
                        callee: { extension_number: '10006', site_id: 'DS8YB6B6TYSN8BKo0P-5ug' },
                        caller: {
                          codec: 'opus',
                          device_type: 'Windows_Client 5.2.42619.0804',
                          extension_number: '1021',
                          headset: 'Logitech USB Headset H340',
                          isp: 'other',
                          microphone: 'Logitech USB Headset H340',
                          phone_number: '+12099990',
                          site_id: '8f71O6rWT8KFUGQmJIFAdQ',
                        },
                        date_time: '2020-09-11T05:30:49Z',
                        direction: 'internal',
                        duration: 67,
                        mos: '1.0',
                      },
                    ],
                    from: '2020-03-11',
                    next_page_token: 'Dhgnfxcnxzerz',
                    page_size: 10,
                    to: '2020-09-11',
                    total_records: 3,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_logs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          call_id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone call.' }),
                          ),
                          callee: Type.Optional(
                            Type.Object(
                              {
                                codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                                device_type: Type.Optional(
                                  Type.String({ description: 'Device type.' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({
                                    description: 'Full extension number of the callee.',
                                  }),
                                ),
                                headset: Type.Optional(
                                  Type.String({
                                    description: 'Headset used for the call by the callee.',
                                  }),
                                ),
                                isp: Type.Optional(Type.String({ description: 'ISP.' })),
                                microphone: Type.Optional(
                                  Type.String({
                                    description: 'Microphone used for the call by the callee.',
                                  }),
                                ),
                                phone_number: Type.Optional(
                                  Type.String({
                                    description: 'Phone number of the callee in E164 format.',
                                  }),
                                ),
                                site_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                                  }),
                                ),
                              },
                              { description: 'Callee object contains information of the calee.' },
                            ),
                          ),
                          caller: Type.Optional(
                            Type.Object(
                              {
                                codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                                device_type: Type.Optional(
                                  Type.String({ description: 'Device type.' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({
                                    description: 'Full extension number of the caller.',
                                  }),
                                ),
                                headset: Type.Optional(
                                  Type.String({
                                    description: 'Headset used for the call by the caller.',
                                  }),
                                ),
                                isp: Type.Optional(Type.String({ description: 'ISP.' })),
                                microphone: Type.Optional(
                                  Type.String({
                                    description: 'Microphone used for the call by the caller.',
                                  }),
                                ),
                                phone_number: Type.Optional(
                                  Type.String({
                                    description: 'Phone number of the caller in E164 format.',
                                  }),
                                ),
                                site_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                                  }),
                                ),
                              },
                              { description: 'Caller object contains information of the caller.' },
                            ),
                          ),
                          date_time: Type.Optional(
                            Type.String({
                              description: 'Date and time at which the call started.',
                            }),
                          ),
                          direction: Type.Optional(
                            Type.String({
                              description:
                                'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                            }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Duration of the call in seconds.' }),
                          ),
                          mos: Type.Optional(
                            Type.String({
                              description:
                                'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                            }),
                          ),
                        }),
                        { description: 'Call logs.' },
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({
                        description: 'Start date for the report in `yyyy-mm-dd` format.',
                      }),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single call.',
                      }),
                    ),
                    to: Type.Optional(
                      Type.String({
                        description: 'End date for the report in `yyyy-mm-dd` format.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_logs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          call_id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone call.' }),
                          ),
                          callee: Type.Optional(
                            Type.Object(
                              {
                                codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                                device_type: Type.Optional(
                                  Type.String({ description: 'Device type.' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({
                                    description: 'Full extension number of the callee.',
                                  }),
                                ),
                                headset: Type.Optional(
                                  Type.String({
                                    description: 'Headset used for the call by the callee.',
                                  }),
                                ),
                                isp: Type.Optional(Type.String({ description: 'ISP.' })),
                                microphone: Type.Optional(
                                  Type.String({
                                    description: 'Microphone used for the call by the callee.',
                                  }),
                                ),
                                phone_number: Type.Optional(
                                  Type.String({
                                    description: 'Phone number of the callee in E164 format.',
                                  }),
                                ),
                                site_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                                  }),
                                ),
                              },
                              { description: 'Callee object contains information of the calee.' },
                            ),
                          ),
                          caller: Type.Optional(
                            Type.Object(
                              {
                                codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                                device_type: Type.Optional(
                                  Type.String({ description: 'Device type.' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({
                                    description: 'Full extension number of the caller.',
                                  }),
                                ),
                                headset: Type.Optional(
                                  Type.String({
                                    description: 'Headset used for the call by the caller.',
                                  }),
                                ),
                                isp: Type.Optional(Type.String({ description: 'ISP.' })),
                                microphone: Type.Optional(
                                  Type.String({
                                    description: 'Microphone used for the call by the caller.',
                                  }),
                                ),
                                phone_number: Type.Optional(
                                  Type.String({
                                    description: 'Phone number of the caller in E164 format.',
                                  }),
                                ),
                                site_id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                                  }),
                                ),
                              },
                              { description: 'Caller object contains information of the caller.' },
                            ),
                          ),
                          date_time: Type.Optional(
                            Type.String({
                              description: 'Date and time at which the call started.',
                            }),
                          ),
                          direction: Type.Optional(
                            Type.String({
                              description:
                                'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                            }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'Duration of the call in seconds.' }),
                          ),
                          mos: Type.Optional(
                            Type.String({
                              description:
                                'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                            }),
                          ),
                        }),
                        { description: 'Call logs.' },
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({
                        description: 'Start date for the report in `yyyy-mm-dd` format.',
                      }),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single call.',
                      }),
                    ),
                    to: Type.Optional(
                      Type.String({
                        description: 'End date for the report in `yyyy-mm-dd` format.',
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'List call logs',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          quality_type: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    describeRoute({
      description:
        'Get call quality of service(QoS) data for a call made or received by a Zoom phone user in the account. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`',
      operationId: 'getCallQoS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_id: '6738888828',
                    callee_qos: {
                      receiving: [
                        {
                          date_time: '2019-09-05T02:22:35Z',
                          qos: {
                            avg_loss: '1.8%',
                            bitrate: '26.25kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '248',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:23:40Z',
                          qos: {
                            avg_loss: '1.1%',
                            bitrate: '26.14kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '252',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:24:40Z',
                          qos: {
                            avg_loss: '1.3%',
                            bitrate: '26.66kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '248',
                          },
                        },
                      ],
                      sending: [
                        {
                          date_time: '2019-09-05T02:22:33Z',
                          qos: {
                            avg_loss: '0.03%',
                            bitrate: '18.23kbps',
                            jitter: '0ms',
                            max_loss: '0.55%',
                            mos: '4.5',
                            network_delay: '0',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:23:34Z',
                          qos: {
                            avg_loss: '0%',
                            bitrate: '18.28kbps',
                            jitter: '2.52ms',
                            max_loss: '0%',
                            mos: '4.5',
                            network_delay: '0',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:24:34Z',
                          qos: {
                            avg_loss: '0%',
                            bitrate: '19.16kbps',
                            jitter: '0.48ms',
                            max_loss: '0%',
                            mos: '4.5',
                            network_delay: '0',
                          },
                        },
                      ],
                    },
                    caller_qos: {
                      receiving: [
                        {
                          date_time: '2019-09-05T02:22:35Z',
                          qos: {
                            avg_loss: '1.8%',
                            bitrate: '26.25kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '248',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:23:40Z',
                          qos: {
                            avg_loss: '1.1%',
                            bitrate: '26.14kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '252',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:24:40Z',
                          qos: {
                            avg_loss: '1.3%',
                            bitrate: '26.66kbps',
                            jitter: '1.0ms',
                            max_loss: '',
                            mos: '3.9',
                            network_delay: '248',
                          },
                        },
                      ],
                      sending: [
                        {
                          date_time: '2019-09-05T02:22:27Z',
                          qos: {
                            avg_loss: '0.03%',
                            bitrate: '28.4kbps',
                            jitter: '0ms',
                            max_loss: '0.4%',
                            mos: '4.0',
                            network_delay: '252',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:23:27Z',
                          qos: {
                            avg_loss: '0.03%',
                            bitrate: '27.15kbps',
                            jitter: '0ms',
                            max_loss: '0.4%',
                            mos: '4.0',
                            network_delay: '251',
                          },
                        },
                        {
                          date_time: '2019-09-05T02:24:27Z',
                          qos: {
                            avg_loss: '0%',
                            bitrate: '37.25kbps',
                            jitter: '0.55ms',
                            max_loss: '0%',
                            mos: '4.0',
                            network_delay: '249',
                          },
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the phone call.' }),
                    ),
                    callee_qos: Type.Optional(
                      Type.Object({
                        receiving: Type.Optional(
                          Type.Array(
                            Type.Object({
                              date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Date and time at which the QoS was received.',
                                }),
                              ),
                              qos: Type.Optional(
                                Type.Object({
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second in kbps that can be transmitted along a digital network.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  mos: Type.Optional(
                                    Type.String({
                                      description:
                                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                    }),
                                  ),
                                  network_delay: Type.Optional(
                                    Type.String({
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
                        sending: Type.Optional(
                          Type.Array(
                            Type.Object({
                              date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Date and time at which the QoS was delivered.',
                                }),
                              ),
                              qos: Type.Optional(
                                Type.Object({
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  mos: Type.Optional(
                                    Type.String({
                                      description:
                                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                    }),
                                  ),
                                  network_delay: Type.Optional(
                                    Type.String({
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
                    caller_qos: Type.Optional(
                      Type.Object(
                        {
                          receiving: Type.Optional(
                            Type.Array(
                              Type.Object({
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'Date and time at which the QoS was received.',
                                  }),
                                ),
                                qos: Type.Optional(
                                  Type.Object({
                                    avg_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    bitrate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                                      }),
                                    ),
                                    jitter: Type.Optional(
                                      Type.String({
                                        description:
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                      }),
                                    ),
                                    max_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    mos: Type.Optional(
                                      Type.String({
                                        description:
                                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                      }),
                                    ),
                                    network_delay: Type.Optional(
                                      Type.String({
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
                          sending: Type.Optional(
                            Type.Array(
                              Type.Object({
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'Date and time at which the QoS was delivered.',
                                  }),
                                ),
                                qos: Type.Optional(
                                  Type.Object({
                                    avg_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    bitrate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                                      }),
                                    ),
                                    jitter: Type.Optional(
                                      Type.String({
                                        description:
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                      }),
                                    ),
                                    max_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    mos: Type.Optional(
                                      Type.String({
                                        description:
                                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                      }),
                                    ),
                                    network_delay: Type.Optional(
                                      Type.String({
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
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the phone call.' }),
                    ),
                    callee_qos: Type.Optional(
                      Type.Object({
                        receiving: Type.Optional(
                          Type.Array(
                            Type.Object({
                              date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Date and time at which the QoS was received.',
                                }),
                              ),
                              qos: Type.Optional(
                                Type.Object({
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second in kbps that can be transmitted along a digital network.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  mos: Type.Optional(
                                    Type.String({
                                      description:
                                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                    }),
                                  ),
                                  network_delay: Type.Optional(
                                    Type.String({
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
                        sending: Type.Optional(
                          Type.Array(
                            Type.Object({
                              date_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Date and time at which the QoS was delivered.',
                                }),
                              ),
                              qos: Type.Optional(
                                Type.Object({
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second expressed in kbps that can be transmitted along a digital network.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                  mos: Type.Optional(
                                    Type.String({
                                      description:
                                        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                    }),
                                  ),
                                  network_delay: Type.Optional(
                                    Type.String({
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
                    caller_qos: Type.Optional(
                      Type.Object(
                        {
                          receiving: Type.Optional(
                            Type.Array(
                              Type.Object({
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'Date and time at which the QoS was received.',
                                  }),
                                ),
                                qos: Type.Optional(
                                  Type.Object({
                                    avg_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    bitrate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                                      }),
                                    ),
                                    jitter: Type.Optional(
                                      Type.String({
                                        description:
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                      }),
                                    ),
                                    max_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    mos: Type.Optional(
                                      Type.String({
                                        description:
                                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                      }),
                                    ),
                                    network_delay: Type.Optional(
                                      Type.String({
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
                          sending: Type.Optional(
                            Type.Array(
                              Type.Object({
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'Date and time at which the QoS was delivered.',
                                  }),
                                ),
                                qos: Type.Optional(
                                  Type.Object({
                                    avg_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    bitrate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of bits per second in kbps that can be transmitted along a digital network.',
                                      }),
                                    ),
                                    jitter: Type.Optional(
                                      Type.String({
                                        description:
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds.',
                                      }),
                                    ),
                                    max_loss: Type.Optional(
                                      Type.String({
                                        description:
                                          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
                                      }),
                                    ),
                                    mos: Type.Optional(
                                      Type.String({
                                        description:
                                          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
                                      }),
                                    ),
                                    network_delay: Type.Optional(
                                      Type.String({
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
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get call QoS',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ callId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    describeRoute({
      description:
        'Call logs provide a record of all incoming and outgoing calls over Zoom Phone in an account. \n\nUse this API to list call log details of a specific call. \n\n**Prerequisites:**\n* Business, or Education account\n* Zoom Phone license <br><br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`<br>\n**Rate Limit Label:** `Light`\n',
      operationId: 'getCallLogMetricsDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_id: '687100000600397',
                    callee: {
                      codec: 'opus',
                      device_type: 'Windows_Client 5.2.42619.0804',
                      display_name: 'Shrijana',
                      extension_number: '1003',
                      extension_type: 'user',
                      headset: 'Logitech USB Headset H340',
                      id: 'DnE46573vvzjgojw',
                      isp: 'other',
                      microphone: 'Logitech USB Headset H340',
                      phone_number: '+12066753735',
                      route: [
                        {
                          display_name: 'asfdfsdg3_214',
                          extension_number: '10006',
                          extension_type: 'callQueue',
                          id: '8M756763533A',
                        },
                      ],
                      site_id: '8f71O66543IFAdQ',
                    },
                    caller: {
                      codec: 'opus',
                      device_type: 'Windows_Client 5.2.42619.0804',
                      display_name: 'Abcde',
                      extension_number: '1021',
                      extension_type: 'user',
                      headset: 'Logitech USB Headset H340',
                      id: 'Y40bbbbgGh0V1Ul_Q',
                      isp: 'other',
                      microphone: 'Logitech USB Headset H340',
                      phone_number: '+120997086780',
                      site_id: '8f71986768JIFAdQ',
                    },
                    date_time: '2020-09-11T05:38:53Z',
                    direction: 'internal',
                    duration: 75,
                    mos: '1.0',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the phone call.' }),
                    ),
                    callee: Type.Optional(
                      Type.Object(
                        {
                          codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                          device_type: Type.Optional(Type.String({ description: 'Device type.' })),
                          extension_number: Type.Optional(
                            Type.String({ description: 'Full extension number of the callee.' }),
                          ),
                          headset: Type.Optional(
                            Type.String({
                              description: 'Headset used for the call by the callee.',
                            }),
                          ),
                          isp: Type.Optional(Type.String({ description: 'ISP.' })),
                          microphone: Type.Optional(
                            Type.String({
                              description: 'Microphone used for the call by the callee.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              description: 'Phone number of the callee in E164 format.',
                            }),
                          ),
                          site_id: Type.Optional(
                            Type.String({
                              description:
                                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                            }),
                          ),
                        },
                        { description: 'Callee object contains information of the calee.' },
                      ),
                    ),
                    caller: Type.Optional(
                      Type.Object(
                        {
                          codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                          device_type: Type.Optional(Type.String({ description: 'Device type.' })),
                          extension_number: Type.Optional(
                            Type.String({ description: 'Full extension number of the caller.' }),
                          ),
                          headset: Type.Optional(
                            Type.String({
                              description: 'Headset used for the call by the caller.',
                            }),
                          ),
                          isp: Type.Optional(Type.String({ description: 'ISP.' })),
                          microphone: Type.Optional(
                            Type.String({
                              description: 'Microphone used for the call by the caller.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              description: 'Phone number of the caller in E164 format.',
                            }),
                          ),
                          site_id: Type.Optional(
                            Type.String({
                              description:
                                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                            }),
                          ),
                        },
                        { description: 'Caller object contains information of the caller.' },
                      ),
                    ),
                    date_time: Type.Optional(
                      Type.String({ description: 'Date and time at which the call started.' }),
                    ),
                    direction: Type.Optional(
                      Type.String({
                        description:
                          'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                      }),
                    ),
                    duration: Type.Optional(
                      Type.Integer({ description: 'Duration of the call in seconds.' }),
                    ),
                    mos: Type.Optional(
                      Type.String({
                        description:
                          'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    call_id: Type.Optional(
                      Type.String({ description: 'Unique identifier of the phone call.' }),
                    ),
                    callee: Type.Optional(
                      Type.Object(
                        {
                          codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                          device_type: Type.Optional(Type.String({ description: 'Device type.' })),
                          extension_number: Type.Optional(
                            Type.String({ description: 'Full extension number of the callee.' }),
                          ),
                          headset: Type.Optional(
                            Type.String({
                              description: 'Headset used for the call by the callee.',
                            }),
                          ),
                          isp: Type.Optional(Type.String({ description: 'ISP.' })),
                          microphone: Type.Optional(
                            Type.String({
                              description: 'Microphone used for the call by the callee.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              description: 'Phone number of the callee in E164 format.',
                            }),
                          ),
                          site_id: Type.Optional(
                            Type.String({
                              description:
                                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                            }),
                          ),
                        },
                        { description: 'Callee object contains information of the calee.' },
                      ),
                    ),
                    caller: Type.Optional(
                      Type.Object(
                        {
                          codec: Type.Optional(Type.String({ description: 'Audio codec.' })),
                          device_type: Type.Optional(Type.String({ description: 'Device type.' })),
                          extension_number: Type.Optional(
                            Type.String({ description: 'Full extension number of the caller.' }),
                          ),
                          headset: Type.Optional(
                            Type.String({
                              description: 'Headset used for the call by the caller.',
                            }),
                          ),
                          isp: Type.Optional(Type.String({ description: 'ISP.' })),
                          microphone: Type.Optional(
                            Type.String({
                              description: 'Microphone used for the call by the caller.',
                            }),
                          ),
                          phone_number: Type.Optional(
                            Type.String({
                              description: 'Phone number of the caller in E164 format.',
                            }),
                          ),
                          site_id: Type.Optional(
                            Type.String({
                              description:
                                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites).',
                            }),
                          ),
                        },
                        { description: 'Caller object contains information of the caller.' },
                      ),
                    ),
                    date_time: Type.Optional(
                      Type.String({ description: 'Date and time at which the call started.' }),
                    ),
                    direction: Type.Optional(
                      Type.String({
                        description:
                          'Direction of the call. The value of this field can be either `internal` or `outbound`.',
                      }),
                    ),
                    duration: Type.Optional(
                      Type.Integer({ description: 'Duration of the call in seconds.' }),
                    ),
                    mos: Type.Optional(
                      Type.String({
                        description:
                          'Zoom uses Mean Opinion Score (MOS) as the main measurement to report on voice quality. MOS measures voice quality on a scale of 1 to 5. A score of 1 indicates unacceptable voice quality for all users. A score of 5 is the best voice quality.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get call details from call log',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers',
    describeRoute({
      description:
        'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to list all Zoom Phone numbers in a Zoom account. You can filter the response based on your needs by using query parameters.\n\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listAccountPhoneNumbers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_size: 30,
                    phone_numbers: [
                      {
                        assignee: {
                          extension_number: 12,
                          id: 'cgfdgfghghim',
                          name: 'Peter Jenner',
                          type: 'user',
                        },
                        capability: ['incoming', 'outgoing'],
                        display_name: 'abc',
                        id: 'execvbfgbgr',
                        location: 'Milpitas,California,United States',
                        number: '0000111100',
                        number_type: 'tollfree',
                        site: { id: 'sdfsdfgrg', name: 'SF office' },
                        source: 'internal',
                        status: 'pending',
                      },
                      {
                        assignee: {
                          extension_number: 1,
                          id: 'dfgdfghdfhgh',
                          name: 'Receptionist',
                          type: 'autoReceptionist',
                        },
                        id: 'fdgfdgfdh',
                        location: 'San Jose,California,United States',
                        number: '111111111',
                        number_type: 'toll',
                        site: { id: 'jhdfsdghfdg', name: 'San Jose office' },
                        source: 'external',
                        status: 'available',
                      },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assignee: Type.Optional(
                            Type.Object({
                              extension_number: Type.Optional(
                                Type.Integer({ description: 'Extension number of the Phone.' }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the user to whom the number has been assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the user to whom the number has been assigned.',
                                }),
                              ),
                              type: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('user'),
                                    Type.Literal('callQueue'),
                                    Type.Literal('autoReceptionist'),
                                    Type.Literal('commonAreaPhone'),
                                  ],
                                  {
                                    description:
                                      'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                                  },
                                ),
                              ),
                            }),
                          ),
                          capability: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                            }),
                          ),
                          carrier: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(
                                  Type.String({ description: 'The carrier code.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the carrier to which the phone number is assigned.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Displayed when the `type` request parameter is `byoc`.',
                              },
                            ),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'The display name for the phone number.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the Phone Number.' }),
                          ),
                          location: Type.Optional(
                            Type.String({
                              description:
                                'Location (city, state and country) where the Phone number is assigned.',
                            }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in E164 format.' }),
                          ),
                          number_type: Type.Optional(
                            Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                              description:
                                'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                            }),
                          ),
                          sip_group: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the SIP group for which the phone number is assigned.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Displayed when the `type` request parameter is `byoc`.',
                              },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the site where the phone number is assigned.',
                                }),
                              ),
                            }),
                          ),
                          source: Type.Optional(
                            Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                              description: 'Source of phone number.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                              description: 'Status of the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.)',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          assignee: Type.Optional(
                            Type.Object({
                              extension_number: Type.Optional(
                                Type.Integer({ description: 'Extension number of the Phone.' }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the user to whom the number has been assigned.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the user to whom the number has been assigned.',
                                }),
                              ),
                              type: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('user'),
                                    Type.Literal('callQueue'),
                                    Type.Literal('autoReceptionist'),
                                    Type.Literal('commonAreaPhone'),
                                  ],
                                  {
                                    description:
                                      'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                                  },
                                ),
                              ),
                            }),
                          ),
                          capability: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                            }),
                          ),
                          carrier: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(
                                  Type.String({ description: 'The carrier code.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the carrier to which the phone number is assigned.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Displayed when the `type` request parameter is `byoc`.',
                              },
                            ),
                          ),
                          display_name: Type.Optional(
                            Type.String({ description: 'The display name for the phone number.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the Phone Number.' }),
                          ),
                          location: Type.Optional(
                            Type.String({
                              description:
                                'Location (city, state and country) where the Phone number is assigned.',
                            }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in E164 format.' }),
                          ),
                          number_type: Type.Optional(
                            Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                              description:
                                'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                            }),
                          ),
                          sip_group: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'The ID of the SIP group. See the **Creating SIP groups** section in [Creating a shared directory of external contacts](https://support.zoom.us/hc/en-us/articles/360037050092-Creating-a-shared-directory-of-external-contacts) for details.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the SIP group for which the phone number is assigned.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Displayed when the `type` request parameter is `byoc`.',
                              },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of the site where the phone number is assigned.',
                                }),
                              ),
                            }),
                          ),
                          source: Type.Optional(
                            Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                              description: 'Source of phone number.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                              description: 'Status of the number.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nPhone numbers listed successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List phone numbers',
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          next_page_token: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([Type.Literal('assigned'), Type.Literal('unassigned'), Type.Literal('all')]),
          ),
          extension_type: Type.Optional(
            Type.Union([
              Type.Literal('user'),
              Type.Literal('callQueue'),
              Type.Literal('autoReceptionist'),
              Type.Literal('commonAreaPhone'),
            ]),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          number_type: Type.Optional(Type.Union([Type.Literal('toll'), Type.Literal('tollfree')])),
          pending_numbers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          site_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/numbers/:numberId',
    describeRoute({
      description:
        'A Zoom account owner or admin can purchase phone numbers and assign them to Zoom phone users. Use this API to get details on a specific Phone number in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br> \n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getPhoneNumberDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assignee: {
                      extension_number: 10000,
                      name: 'Main Auto Receptionist',
                      type: 'autoReceptionist',
                    },
                    capability: ['incoming', 'outgoing'],
                    display_name: 'abc',
                    id: 'Hfdgdfgdfg1ew',
                    location: 'Milpitas,California,United States',
                    number: '+140000007',
                    number_type: 'toll',
                    site: { id: 'CEfdfdfgA', name: 'Main Site' },
                    source: 'internal',
                    status: 'available',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    assignee: Type.Optional(
                      Type.Object({
                        extension_number: Type.Optional(
                          Type.Integer({ description: 'Extension number of the Phone.' }),
                        ),
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique Identifier of the user to whom the number has been assigned.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Name of the user to whom the number has been assigned.',
                          }),
                        ),
                        type: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('user'),
                              Type.Literal('callQueue'),
                              Type.Literal('autoReceptionist'),
                              Type.Literal('commonAreaPhone'),
                            ],
                            {
                              description:
                                'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                            },
                          ),
                        ),
                      }),
                    ),
                    capability: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                      }),
                    ),
                    display_name: Type.Optional(
                      Type.String({ description: 'The display name for the phone number.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Phone Number.' }),
                    ),
                    location: Type.Optional(
                      Type.String({
                        description:
                          'Location (city, state and country) where the Phone number is assigned.',
                      }),
                    ),
                    number: Type.Optional(
                      Type.String({ description: 'Phone number in E164 format.' }),
                    ),
                    number_type: Type.Optional(
                      Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                        description:
                          'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                      }),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Name of the site where the phone number is assigned.',
                          }),
                        ),
                      }),
                    ),
                    source: Type.Optional(
                      Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                        description: 'Source of phone number.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                        description: 'Status of the number.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    assignee: Type.Optional(
                      Type.Object({
                        extension_number: Type.Optional(
                          Type.Integer({ description: 'Extension number of the Phone.' }),
                        ),
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Unique Identifier of the user to whom the number has been assigned.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Name of the user to whom the number has been assigned.',
                          }),
                        ),
                        type: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('user'),
                              Type.Literal('callQueue'),
                              Type.Literal('autoReceptionist'),
                              Type.Literal('commonAreaPhone'),
                            ],
                            {
                              description:
                                'Indicates who the phone number belongs to.<br>\n`user`: Number has been assigned to an existing phone user allowing them to receive calls through their extension number or direct phone number.<br> `callQueue`: Phone number has been assigned to a [call queue](https://support.zoom.us/hc/en-us/articles/360021524831-Managing-Call-Queues).<br> `commonAreaPhone`: Phone number has been assigned to a [ provisioned common area desk phone](https://support.zoom.us/hc/en-us/articles/360021119092-Provisioning-Phones-and-Devices).<br>\n`autoReceptionist`: Phone number has been assigned to an [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-).<br>',
                            },
                          ),
                        ),
                      }),
                    ),
                    capability: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The capability for the phone number, whether it can take incoming calls, make outgoing calls, or both. Values include `incoming`, `outgoing`, or both of these values.',
                      }),
                    ),
                    display_name: Type.Optional(
                      Type.String({ description: 'The display name for the phone number.' }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Phone Number.' }),
                    ),
                    location: Type.Optional(
                      Type.String({
                        description:
                          'Location (city, state and country) where the Phone number is assigned.',
                      }),
                    ),
                    number: Type.Optional(
                      Type.String({ description: 'Phone number in E164 format.' }),
                    ),
                    number_type: Type.Optional(
                      Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                        description:
                          'The type of number. Values can be one of the following:<br>\n`toll`, `tollfree`',
                      }),
                    ),
                    site: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Name of the site where the phone number is assigned.',
                          }),
                        ),
                      }),
                    ),
                    source: Type.Optional(
                      Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                        description: 'Source of phone number.',
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                        description: 'Status of the number.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nPhone number details retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nPhone number does not exist, phonenumberId:{phoneNumberId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get phone number details',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ numberId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/numbers/:numberId',
    describeRoute({
      description:
        'Update phone number details.\n\n**Scopes:**\n* `phone:write` `phone:write:admin`\n* `phone:master`\n\n**Prerequisite:**\n* Paid account\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updatePhoneNumberDetails',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nNo Content',
        },
        '400': {
          description:
            '**HTTP Response Code:** `400`<br>\n\n**Error Code:** `300`<br>\nThe value of capability is invalid. Provide a valid capability and try again.',
        },
        '404': {
          description: '**HTTP Status Code:** `404` <br>\nPhone number does not exist: {numberId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update phone number details',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ numberId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          capability: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            }),
          ),
          display_name: Type.Optional(Type.String({ description: 'Phone number display name.' })),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          capability: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Phone number capability. Values: `outgoing` or `incoming`. Add one or both.',
            }),
          ),
          display_name: Type.Optional(Type.String({ description: 'Phone number display name.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/recordings',
    describeRoute({
      description:
        'List [call recordings](https://support.zoom.us/hc/en-us/articles/360038521091-Accessing-and-sharing-call-recordings) of an account.<br>\n\n**Scopes:**<br>\n* `phone:read:admin` `phone:write:admin`\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges.\n\n',
      operationId: 'getPhoneRecordings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '3',
                    page_size: '2',
                    recordings: [
                      {
                        callee_name: 'johndoe',
                        callee_number: '4087778888',
                        callee_number_type: 'external',
                        caller_name: 'janedoe',
                        caller_number: '4085552222',
                        caller_number_type: 'internal',
                        date_time: '2020-11-03T14:31:41Z',
                        direction: 'inbound',
                        download_url:
                          'https://zoom.us/v2/phone/recording/download/6FHBshghfd3t7-45476zKrw',
                        duration: 50,
                        id: 'test',
                        owner: {
                          extension_number: '43765674',
                          id: '123',
                          name: 'Tracy',
                          type: 'user',
                        },
                        recording_type: 'OnDemand',
                        site: { id: 'dfhg35273d', name: 'string' },
                      },
                    ],
                    total_records: '1',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({ description: 'The current page number of returned records.' }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
                      }),
                    ),
                    recordings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          callee_name: Type.Optional(
                            Type.String({ description: 'The contact name of the callee.' }),
                          ),
                          callee_number: Type.Optional(
                            Type.String({ description: 'The phone number of the callee.' }),
                          ),
                          callee_number_type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description:
                                "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
                            }),
                          ),
                          caller_name: Type.Optional(
                            Type.String({ description: 'The contact name of the caller.' }),
                          ),
                          caller_number: Type.Optional(
                            Type.String({
                              description: 'The phone number associated to the caller.',
                            }),
                          ),
                          caller_number_type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description:
                                'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
                            }),
                          ),
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date and time when the recording was received.',
                            }),
                          ),
                          direction: Type.Optional(
                            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                              description:
                                'The direction of the call. Values: `inbound` or `outbound`.',
                            }),
                          ),
                          download_url: Type.Optional(
                            Type.String({ description: 'The download URL for the recording.' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'The duration of the recording.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the recording.' }),
                          ),
                          owner: Type.Optional(
                            Type.Object(
                              {
                                extension_number: Type.Optional(
                                  Type.String({
                                    description:
                                      'The extension number associated to the call number.',
                                  }),
                                ),
                                id: Type.Optional(Type.String({ description: "The owner's ID." })),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the owner.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal('user'), Type.Literal('call queue')], {
                                    description: 'The owner type: `user` or `call queue`.',
                                  }),
                                ),
                              },
                              { description: 'The owner of the recording.' },
                            ),
                          ),
                          recording_type: Type.Optional(
                            Type.String({
                              description:
                                'The recording type. The allowed values are `OnDemand` or `Automatic`.',
                            }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(Type.String({ description: 'The site ID.' })),
                              name: Type.Optional(Type.String({ description: 'The site name.' })),
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'Total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({ description: 'The current page number of returned records.' }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
                      }),
                    ),
                    recordings: Type.Optional(
                      Type.Array(
                        Type.Object({
                          callee_name: Type.Optional(
                            Type.String({ description: 'The contact name of the callee.' }),
                          ),
                          callee_number: Type.Optional(
                            Type.String({ description: 'The phone number of the callee.' }),
                          ),
                          callee_number_type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description:
                                "Specifies the callee' number type.<br>\n`1` - internal<br>\n`2` - external<br>",
                            }),
                          ),
                          caller_name: Type.Optional(
                            Type.String({ description: 'The contact name of the caller.' }),
                          ),
                          caller_number: Type.Optional(
                            Type.String({
                              description: 'The phone number associated to the caller.',
                            }),
                          ),
                          caller_number_type: Type.Optional(
                            Type.Union([Type.Literal(1), Type.Literal(2)], {
                              description:
                                'Specifies the type of the caller number.<br>\n\n`1` - internal<br>\n`2` - external<br>',
                            }),
                          ),
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date and time when the recording was received.',
                            }),
                          ),
                          direction: Type.Optional(
                            Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                              description:
                                'The direction of the call. Values: `inbound` or `outbound`.',
                            }),
                          ),
                          download_url: Type.Optional(
                            Type.String({ description: 'The download URL for the recording.' }),
                          ),
                          duration: Type.Optional(
                            Type.Integer({ description: 'The duration of the recording.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the recording.' }),
                          ),
                          owner: Type.Optional(
                            Type.Object(
                              {
                                extension_number: Type.Optional(
                                  Type.String({
                                    description:
                                      'The extension number associated to the call number.',
                                  }),
                                ),
                                id: Type.Optional(Type.String({ description: "The owner's ID." })),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the owner.' }),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal('user'), Type.Literal('call queue')], {
                                    description: 'The owner type: `user` or `call queue`.',
                                  }),
                                ),
                              },
                              { description: 'The owner of the recording.' },
                            ),
                          ),
                          recording_type: Type.Optional(
                            Type.String({
                              description:
                                'The recording type. The allowed values are `OnDemand` or `Automatic`.',
                            }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(Type.String({ description: 'The site ID.' })),
                              name: Type.Optional(Type.String({ description: 'The site name.' })),
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'Total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code** `200`<br>\nOK.',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Response Code:** `400`<br>\nThe template name you entered already exists. Provide a new name for the template and try again.<br>\n\n**Error Code:** `300`<br>\nValidation failed. You provided an incorrect value for the template type. Provide a valid value and try again.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get call recordings',
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          owner_type: Type.Optional(Type.String({ default: 'all' })),
          recording_type: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String({ default: 'All sites' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/reports/operationlogs',
    describeRoute({
      description:
        'The **Phone System operation logs report** allows account owners and admins to view monthly Zoom phone related admin operation details. \n\nUse this API to retrieve the **Phone System Operation Logs Report**. Account owners and admins can also access this information by logging into their Zoom accounts and navigating to [Phone System Operation Logs](https://zoom.us/pbx/page/report/operations#/report/operation-logs).<br><br> **Scopes:** `phone:read:admin`, `phone:write:admin` <br> **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n<br> **Prerequisites:** <br>\n* Account must be enrollled in Pro or a higher plan\n* Account must be enrolled in a [Zoom Phone](https://zoom.us/pricing/zoom-phone) plan\n\n',
      operationId: 'getPSOperationLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2020-08-01',
                    next_page_token: 'abcD3944YsoYPB12',
                    operation_logs: [
                      {
                        action: 'UPDATE',
                        category_type: 'Phone Number',
                        operation_detail:
                          'Unbind Phone Number +1112222 From Not_Delete_CallQueue_Recording',
                        operator: 'apbchd@mail123a.com',
                        time: '2020-08-24T06:15:12Z',
                      },
                      {
                        action: 'DELETE',
                        category_type: 'Phone Number',
                        operation_detail: 'Delete Phone Number +123456 From abc.zoom.us',
                        operator: 'apbchd@mail123a.com',
                        time: '2020-08-24T06:13:30Z',
                      },
                      {
                        action: 'ADD',
                        category_type: 'Device',
                        operation_detail: 'Add Device testDevice',
                        operator: 'apbcdef@mail123a.com',
                        time: '2020-08-11T03:13:17Z',
                      },
                      {
                        action: 'UPDATE',
                        category_type: 'Phone Number',
                        operation_detail:
                          'Assign Phone Number +120000123 to Sam Mendes(abcdaccount@someaccount.com)',
                        operator: 'apapbchd@mail123a.com',
                        time: '2020-08-06T08:29:45Z',
                      },
                    ],
                    page_size: 15,
                    to: '2020-08-30',
                    total_records: 16,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        next_page_token: Type.Optional(
                          Type.String({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          }),
                        ),
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The amount of records returns within a single API call. ',
                            default: 30,
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      operation_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            action: Type.Optional(
                              Type.String({ description: 'Action that was performed.' }),
                            ),
                            category_type: Type.Optional(
                              Type.String({ description: 'Category type of the operation.' }),
                            ),
                            operation_detail: Type.Optional(
                              Type.String({ description: 'Operation detail.' }),
                            ),
                            operator: Type.Optional(
                              Type.String({ description: 'The user who performed the operation.' }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The time at which the operation was performed.',
                              }),
                            ),
                          }),
                          { description: 'Array of operation log objects' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        next_page_token: Type.Optional(
                          Type.String({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          }),
                        ),
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The amount of records returns within a single API call. ',
                            default: 30,
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      operation_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            action: Type.Optional(
                              Type.String({ description: 'Action that was performed.' }),
                            ),
                            category_type: Type.Optional(
                              Type.String({ description: 'Category type of the operation.' }),
                            ),
                            operation_detail: Type.Optional(
                              Type.String({ description: 'Operation detail.' }),
                            ),
                            operator: Type.Optional(
                              Type.String({ description: 'The user who performed the operation.' }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The time at which the operation was performed.',
                              }),
                            ),
                          }),
                          { description: 'Array of operation log objects' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nReport returned.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code**: `124`<br> Account does not exist: {accountId}.',
        },
      },
      summary: 'Get operation logs report',
      tags: ['Phone Reports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          category_type: Type.Optional(Type.String({ default: 'all' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates',
    describeRoute({
      description:
        'This API lets you retrieve a list of all the phone template settings previously created. \n<br>\n**Scope**:<br>\n* `phone:read:admin` or `phone:read`\n<br>**Prerequisites**: <br>\n1. Business or enterprise Account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'listSettingTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '3',
                    page_size: '30',
                    templates: [
                      { description: 'string', id: '12345', name: 'namename', type: '2' },
                    ],
                    total_records: '200',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
                      }),
                    ),
                    templates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.Optional(
                            Type.String({ description: 'Template description.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the template.' }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Template name.' })),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('group'),
                                Type.Literal('autReceptionist'),
                                Type.Literal('commonArea'),
                                Type.Literal('zr'),
                                Type.Literal('interop'),
                              ],
                              {
                                description:
                                  'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30** and the maximum is **300**.',
                      }),
                    ),
                    templates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.Optional(
                            Type.String({ description: 'Template description.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the template.' }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Template name.' })),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('user'),
                                Type.Literal('group'),
                                Type.Literal('autReceptionist'),
                                Type.Literal('commonArea'),
                                Type.Literal('zr'),
                                Type.Literal('interop'),
                              ],
                              {
                                description:
                                  'Template type.<br>\nThe value of this field can be one of the following:<br>\n* `user`<br>\n* `group`<br>\n* `autReceptionist`<br>\n* `commonArea`<br>\n* `zr`<br>\n* `interop`<br>',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nOK',
        },
        '400': {
          description:
            '**HTTP Response Code:** `400`<br>\n\n**Error Code:** `300`<br>\nMultiple Sites option has been disabled. Enable it and try again.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nSite does not exist.' },
      },
      security: [{ OAuth: [] }],
      summary: 'List setting templates',
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/setting_templates',
    describeRoute({
      description:
        'This API lets you create a Zoom Phone setting template for an account. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. Settings include profile, policy and user settings. After creating a phone template, the settings defined via this request will become the default settings for an account.\n<br><br>\n**Scope**: \n* `phone:write:admin` `phone:write`\n\n\n**Prerequisites**:\n1. Business or enterprise Zoom account\n2. A Zoom Phone license\n\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n<br>',
      operationId: 'addSettingTemplate',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: 'A description here...',
                    id: '123456',
                    name: 'Name name',
                    type: 'user',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Template description.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Template ID.' })),
                    name: Type.Optional(Type.String({ description: 'Template name.' })),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'Template description.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Template ID.' })),
                    name: Type.Optional(Type.String({ description: 'Template name.' })),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type of template. Values include: `user`, `group`, `autoReceptionist`, `commonArea`, `zr`, or `interop`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nCreated Successfully.',
        },
        '400': {
          description:
            '**HTTP Response Code:** `400`<br>\nThe template name you entered already exists. Provide a new name for the template and try again.<br>\n\n**Error Code:** `300`<br>\nValidation failed. You provided an incorrect value for the template type. Provide a valid value and try again.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.',
        },
      },
      summary: 'Add a setting template',
      tags: ['Phone'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'A description of the template.' }),
          ),
          name: Type.String({ description: 'The name of the template.' }),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            }),
          ),
          type: Type.Union(
            [
              Type.Literal('user'),
              Type.Literal('group'),
              Type.Literal('autoReceptionist'),
              Type.Literal('commonarea'),
              Type.Literal('interop'),
            ],
            {
              description:
                'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
            },
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'A description of the template.' }),
          ),
          name: Type.String({ description: 'The name of the template.' }),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the site. Required only when multiple sites are enabled. See [Managing multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) for details.',
            }),
          ),
          type: Type.Union(
            [
              Type.Literal('user'),
              Type.Literal('group'),
              Type.Literal('autoReceptionist'),
              Type.Literal('commonarea'),
              Type.Literal('interop'),
            ],
            {
              description:
                'The type of template. Values include `user`, `group`, `autoReceptionist`, `commonarea`, or `interop`.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/setting_templates/:templateId',
    describeRoute({
      description:
        'This API lets you retrieve a specific account phone template previously created. <br>\n\n**Scope**: <br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'getSettingTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    description: 'string',
                    id: 'string',
                    name: 'string',
                    policy: {
                      ad_hoc_call_recording: {
                        enable: 'boolean',
                        recording_start_prompt: 'boolean',
                        recording_transcription: 'boolean',
                      },
                      auto_call_recording: {
                        enable: 'boolean',
                        recording_calls: 'string',
                        recording_start_prompt: 'boolean',
                        recording_transcription: 'boolean',
                      },
                      sms: { enable: 'boolean', international_sms: 'boolean' },
                      voicemail: { allow_transcription: 'boolean', enable: 'boolean' },
                    },
                    profile: { area_code: 'string', country: 'string' },
                    type: 'string',
                    user_settings: {
                      audio_prompt_language: 'string',
                      block_calls_without_caller_id: 'boolean',
                      call_handling: {
                        business_hours: {
                          business_hour_action: 'integer',
                          connect_to_operator: { enable: 'boolean', id: 'string', type: 'string' },
                          custom_hours: [
                            { from: 'string', to: 'string', type: 'integer', weekday: 'integer' },
                          ],
                          ring_type: 'string',
                          ringing_duration: 'string',
                          type: 'integer',
                        },
                        close_hours: {
                          close_hour_action: 'integer',
                          connect_to_operator: { enable: 'boolean', id: 'string', type: 'string' },
                          max_wait_time: 'string',
                        },
                      },
                      desk_phone: { pin_code: 'string' },
                      hold_music: 'string',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'The description of the template.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Specify the template ID.' })),
                    name: Type.Optional(
                      Type.String({ description: 'Specify the name of the template.' }),
                    ),
                    policy: Type.Optional(
                      Type.Object({
                        ad_hoc_call_recording: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Allow current extension to record and save calls in the cloud.',
                              }),
                            ),
                            recording_start_prompt: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Play a prompt to call participants when the recording has started.',
                              }),
                            ),
                            recording_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow call recording transcription.' }),
                            ),
                          }),
                        ),
                        auto_call_recording: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({ description: 'Enable automatic call recording.' }),
                            ),
                            recording_calls: Type.Optional(
                              Type.String({ description: 'Values: inbound, outbound, both.' }),
                            ),
                            recording_start_prompt: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Play a prompt to call participants when the recording has started.',
                              }),
                            ),
                            recording_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow call recording transcription.' }),
                            ),
                          }),
                        ),
                        sms: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({
                                description: 'Allow user to send and receive messages.',
                              }),
                            ),
                            international_sms: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        voicemail: Type.Optional(
                          Type.Object({
                            allow_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow voicemail transcription.' }),
                            ),
                            enable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Allow current extension to access, receive, or share voicemail.',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    profile: Type.Optional(
                      Type.Object({
                        area_code: Type.Optional(
                          Type.String({
                            description: 'The area code from which the phone account was created.',
                          }),
                        ),
                        country: Type.Optional(
                          Type.String({
                            description: 'Name of the country where the template was created.',
                          }),
                        ),
                      }),
                    ),
                    type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('user'),
                          Type.Literal('group'),
                          Type.Literal('autoReceptionist'),
                          Type.Literal('commonArea'),
                          Type.Literal('zr'),
                          Type.Literal('interop'),
                        ],
                        {
                          description:
                            'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
                        },
                      ),
                    ),
                    user_settings: Type.Optional(
                      Type.Object({
                        audio_prompt_language: Type.Optional(
                          Type.String({
                            description:
                              'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                          }),
                        ),
                        block_calls_without_caller_id: Type.Optional(
                          Type.Boolean({ description: 'Block Calls without Caller ID.' }),
                        ),
                        call_handling: Type.Optional(
                          Type.Object({
                            business_hours: Type.Optional(
                              Type.Object({
                                business_hour_action: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(0),
                                      Type.Literal(1),
                                      Type.Literal(9),
                                      Type.Literal(26),
                                      Type.Literal(50),
                                    ],
                                    {
                                      description:
                                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                                    },
                                  ),
                                ),
                                connect_to_operator: Type.Optional(
                                  Type.Object(
                                    {
                                      enable: Type.Optional(
                                        Type.Boolean({
                                          description: 'Enable connect to operator.',
                                        }),
                                      ),
                                      id: Type.Optional(
                                        Type.String({
                                          description:
                                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('user'),
                                            Type.Literal('zoomRoom'),
                                            Type.Literal('commonAreaPhone'),
                                            Type.Literal('autoReceptionist'),
                                            Type.Literal('callQueue'),
                                            Type.Literal('sharedLineGroup'),
                                          ],
                                          {
                                            description:
                                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                                custom_hours: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      from: Type.Optional(
                                        Type.String({
                                          format: 'time',
                                          description: 'Values:<br> \nhh:mm',
                                        }),
                                      ),
                                      to: Type.Optional(
                                        Type.String({
                                          format: 'time',
                                          description: 'Values:<br> \nhh:mm',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union([Type.Literal(1), Type.Literal(2)], {
                                          description:
                                            'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                                        }),
                                      ),
                                      weekday: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal(1),
                                            Type.Literal(2),
                                            Type.Literal(3),
                                            Type.Literal(4),
                                            Type.Literal(5),
                                            Type.Literal(6),
                                            Type.Literal(7),
                                          ],
                                          { description: 'Values: 1-7 sun-sat' },
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                ring_type: Type.Optional(
                                  Type.Union([Type.Literal(0), Type.Literal(1)], {
                                    description:
                                      'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                                  }),
                                ),
                                ringing_duration: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(15),
                                      Type.Literal(20),
                                      Type.Literal(25),
                                      Type.Literal(30),
                                      Type.Literal(35),
                                      Type.Literal(40),
                                      Type.Literal(45),
                                      Type.Literal(50),
                                      Type.Literal(55),
                                      Type.Literal(60),
                                    ],
                                    {
                                      description:
                                        'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                                    },
                                  ),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal(1), Type.Literal(2)], {
                                    description:
                                      'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                                  }),
                                ),
                              }),
                            ),
                            close_hours: Type.Optional(
                              Type.Object({
                                close_hour_action: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(0),
                                      Type.Literal(1),
                                      Type.Literal(9),
                                      Type.Literal(26),
                                      Type.Literal(50),
                                    ],
                                    {
                                      description:
                                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                                    },
                                  ),
                                ),
                                connect_to_operator: Type.Optional(
                                  Type.Object(
                                    {
                                      enable: Type.Optional(Type.Boolean()),
                                      id: Type.Optional(
                                        Type.String({
                                          description:
                                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('user'),
                                            Type.Literal('zoomRoom'),
                                            Type.Literal('commonAreaPhone'),
                                            Type.Literal('autoReceptionist'),
                                            Type.Literal('callQueue'),
                                            Type.Literal('sharedLineGroup'),
                                          ],
                                          {
                                            description:
                                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                                max_wait_time: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(15),
                                      Type.Literal(20),
                                      Type.Literal(25),
                                      Type.Literal(30),
                                      Type.Literal(35),
                                      Type.Literal(40),
                                      Type.Literal(45),
                                      Type.Literal(50),
                                      Type.Literal(55),
                                      Type.Literal(60),
                                    ],
                                    {
                                      description:
                                        'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                                    },
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                        desk_phone: Type.Optional(
                          Type.Object({
                            pin_code: Type.Optional(Type.String({ description: 'Pin code.' })),
                          }),
                        ),
                        hold_music: Type.Optional(
                          Type.Union([Type.Literal('default'), Type.Literal('disable')], {
                            description:
                              'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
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
                toStandardSchemaV1(
                  Type.Object({
                    description: Type.Optional(
                      Type.String({ description: 'The description of the template.' }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Specify the template ID.' })),
                    name: Type.Optional(
                      Type.String({ description: 'Specify the name of the template.' }),
                    ),
                    policy: Type.Optional(
                      Type.Object({
                        ad_hoc_call_recording: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Allow current extension to record and save calls in the cloud.',
                              }),
                            ),
                            recording_start_prompt: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Play a prompt to call participants when the recording has started.',
                              }),
                            ),
                            recording_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow call recording transcription.' }),
                            ),
                          }),
                        ),
                        auto_call_recording: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({ description: 'Enable automatic call recording.' }),
                            ),
                            recording_calls: Type.Optional(
                              Type.String({ description: 'Values: inbound, outbound, both.' }),
                            ),
                            recording_start_prompt: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Play a prompt to call participants when the recording has started.',
                              }),
                            ),
                            recording_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow call recording transcription.' }),
                            ),
                          }),
                        ),
                        sms: Type.Optional(
                          Type.Object({
                            enable: Type.Optional(
                              Type.Boolean({
                                description: 'Allow user to send and receive messages.',
                              }),
                            ),
                            international_sms: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        voicemail: Type.Optional(
                          Type.Object({
                            allow_transcription: Type.Optional(
                              Type.Boolean({ description: 'Allow voicemail transcription.' }),
                            ),
                            enable: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Allow current extension to access, receive, or share voicemail.',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    profile: Type.Optional(
                      Type.Object({
                        area_code: Type.Optional(
                          Type.String({
                            description: 'The area code from which the phone account was created.',
                          }),
                        ),
                        country: Type.Optional(
                          Type.String({
                            description: 'Name of the country where the template was created.',
                          }),
                        ),
                      }),
                    ),
                    type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('user'),
                          Type.Literal('group'),
                          Type.Literal('autoReceptionist'),
                          Type.Literal('commonArea'),
                          Type.Literal('zr'),
                          Type.Literal('interop'),
                        ],
                        {
                          description:
                            'The type of template being queried. Values: `user`, `group`, `auto receptionist` `common area`,`zr`, `interop`.',
                        },
                      ),
                    ),
                    user_settings: Type.Optional(
                      Type.Object({
                        audio_prompt_language: Type.Optional(
                          Type.String({
                            description:
                              'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                          }),
                        ),
                        block_calls_without_caller_id: Type.Optional(
                          Type.Boolean({ description: 'Block Calls without Caller ID.' }),
                        ),
                        call_handling: Type.Optional(
                          Type.Object({
                            business_hours: Type.Optional(
                              Type.Object({
                                business_hour_action: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(0),
                                      Type.Literal(1),
                                      Type.Literal(9),
                                      Type.Literal(26),
                                      Type.Literal(50),
                                    ],
                                    {
                                      description:
                                        'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                                    },
                                  ),
                                ),
                                connect_to_operator: Type.Optional(
                                  Type.Object(
                                    {
                                      enable: Type.Optional(
                                        Type.Boolean({
                                          description: 'Enable connect to operator.',
                                        }),
                                      ),
                                      id: Type.Optional(
                                        Type.String({
                                          description:
                                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('user'),
                                            Type.Literal('zoomRoom'),
                                            Type.Literal('commonAreaPhone'),
                                            Type.Literal('autoReceptionist'),
                                            Type.Literal('callQueue'),
                                            Type.Literal('sharedLineGroup'),
                                          ],
                                          {
                                            description:
                                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                                custom_hours: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      from: Type.Optional(
                                        Type.String({
                                          format: 'time',
                                          description: 'Values:<br> \nhh:mm',
                                        }),
                                      ),
                                      to: Type.Optional(
                                        Type.String({
                                          format: 'time',
                                          description: 'Values:<br> \nhh:mm',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union([Type.Literal(1), Type.Literal(2)], {
                                          description:
                                            'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                                        }),
                                      ),
                                      weekday: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal(1),
                                            Type.Literal(2),
                                            Type.Literal(3),
                                            Type.Literal(4),
                                            Type.Literal(5),
                                            Type.Literal(6),
                                            Type.Literal(7),
                                          ],
                                          { description: 'Values: 1-7 sun-sat' },
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                ring_type: Type.Optional(
                                  Type.Union([Type.Literal(0), Type.Literal(1)], {
                                    description:
                                      'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                                  }),
                                ),
                                ringing_duration: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(15),
                                      Type.Literal(20),
                                      Type.Literal(25),
                                      Type.Literal(30),
                                      Type.Literal(35),
                                      Type.Literal(40),
                                      Type.Literal(45),
                                      Type.Literal(50),
                                      Type.Literal(55),
                                      Type.Literal(60),
                                    ],
                                    {
                                      description:
                                        'Ringing Duration for Each Device in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                                    },
                                  ),
                                ),
                                type: Type.Optional(
                                  Type.Union([Type.Literal(1), Type.Literal(2)], {
                                    description:
                                      'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                                  }),
                                ),
                              }),
                            ),
                            close_hours: Type.Optional(
                              Type.Object({
                                close_hour_action: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(0),
                                      Type.Literal(1),
                                      Type.Literal(9),
                                      Type.Literal(26),
                                      Type.Literal(50),
                                    ],
                                    {
                                      description:
                                        'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                                    },
                                  ),
                                ),
                                connect_to_operator: Type.Optional(
                                  Type.Object(
                                    {
                                      enable: Type.Optional(Type.Boolean()),
                                      id: Type.Optional(
                                        Type.String({
                                          description:
                                            'Phone extension ID of the user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup.',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('user'),
                                            Type.Literal('zoomRoom'),
                                            Type.Literal('commonAreaPhone'),
                                            Type.Literal('autoReceptionist'),
                                            Type.Literal('callQueue'),
                                            Type.Literal('sharedLineGroup'),
                                          ],
                                          {
                                            description:
                                              'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                                max_wait_time: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal(15),
                                      Type.Literal(20),
                                      Type.Literal(25),
                                      Type.Literal(30),
                                      Type.Literal(35),
                                      Type.Literal(40),
                                      Type.Literal(45),
                                      Type.Literal(50),
                                      Type.Literal(55),
                                      Type.Literal(60),
                                    ],
                                    {
                                      description:
                                        'Max Wait Time in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                                    },
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                        desk_phone: Type.Optional(
                          Type.Object({
                            pin_code: Type.Optional(Type.String({ description: 'Pin code.' })),
                          }),
                        ),
                        hold_music: Type.Optional(
                          Type.Union([Type.Literal('default'), Type.Literal('disable')], {
                            description:
                              'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nOK',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.',
        },
        '404': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `404`<br>\nSite does not exist. Settings template does not exist: {templateId}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get setting template details',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ templateId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ custom_query_fields: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/setting_templates/:templateId',
    describeRoute({
      description:
        "Use this API to update or modify profile settings for the phone template. Template type includes **User**, **Auto Receptionist**, or **Call Queue**. After you've modified a template, click **User Settings** to set up settings for Call Handling, Desk Phone, and Others. <br>\n\n**Scope**:<br>\n* `phone:write:admin` or `phone:write`\n\n**Prerequisites**: <br>\n1. Business or Enterprise Account\n2. A Zoom Phone license\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n",
      operationId: 'updateSettingTemplate',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nNo Content. Request was successful.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `300`<br>\nThe country code you entered is invalid. Provide a valid country code and try again.<br>\nThe area code you entered is invalid. Provide a valid area code with a length between 0 to 6 digits and try again.<br>\nThe value you entered for the audio prompt language code is invalid.\nPIN code could only include numbers.<br>\nInvalid PIN code. PIN code must be {0} digits long.<br>\nInvalid PIN code. PIN code must be {0} to {1} digits long.<br>\nInvalid PIN code. Your PIN code must not be the same as the extension number.<br>\nInvalid PIN code. The PIN code must not contain a group of repeated digits.<br>\nPIN code cannot be an ascending or descending group of digits.\nConnect to operator type error.<br>\nYou provided an invalid value for call handling ring type. The value of this field must either be “simultaneous” or “sequential”.<br>\nYou provided an invalid value for business hours type field. The value of this field must either be 1 or 2.<br>\nYou provided an invalid value for the business hours action field.<br>\nYou provided an invalid value for the close hours action field.<br>',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401`<br>\n\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nSite does not exist. Settings template does not exist: {templateId}.\nOperator was not found for the following id: {0}.\nExternal contact was not found for the following id: {0}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a setting template',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ templateId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'The description of the template.' }),
          ),
          name: Type.Optional(Type.String({ description: 'Specify the name of the template.' })),
          policy: Type.Optional(
            Type.Object({
              ad_hoc_call_recording: Type.Optional(
                Type.Object({
                  enable: Type.Optional(
                    Type.Boolean({
                      description: 'Allow current extension to record and save calls in the cloud.',
                    }),
                  ),
                  recording_start_prompt: Type.Optional(
                    Type.Boolean({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Type.Optional(
                    Type.Boolean({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              auto_call_recording: Type.Optional(
                Type.Object({
                  enable: Type.Optional(Type.Boolean({ description: 'Automatic call recording.' })),
                  recording_calls: Type.Optional(
                    Type.Union(
                      [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
                      { description: 'Values: inbound, outbound, both.' },
                    ),
                  ),
                  recording_start_prompt: Type.Optional(
                    Type.Boolean({
                      description:
                        'Play a prompt to call participants when the recording has started.',
                    }),
                  ),
                  recording_transcription: Type.Optional(
                    Type.Boolean({ description: 'Allow call recording transcription.' }),
                  ),
                }),
              ),
              sms: Type.Optional(
                Type.Object({
                  enable: Type.Optional(
                    Type.Boolean({ description: 'Allow user to send and receive messages.' }),
                  ),
                  international_sms: Type.Optional(
                    Type.Boolean({ description: 'Whether or not SMS is international.' }),
                  ),
                }),
              ),
              voicemail: Type.Optional(
                Type.Object({
                  allow_transcription: Type.Optional(
                    Type.Boolean({ description: 'Allow voicemail transcription.' }),
                  ),
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        'Allow current extension to access, receive, or share voicemail.',
                    }),
                  ),
                }),
              ),
            }),
          ),
          profile: Type.Optional(
            Type.Object({
              area_code: Type.Optional(
                Type.String({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Type.Optional(
                Type.String({ description: 'Name of the country where the template was created.' }),
              ),
            }),
          ),
          user_settings: Type.Optional(
            Type.Object({
              audio_prompt_language: Type.Optional(
                Type.String({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Type.Optional(
                Type.Boolean({ description: 'Block Calls without Caller ID.' }),
              ),
              call_handling: Type.Optional(
                Type.Object({
                  business_hours: Type.Optional(
                    Type.Object({
                      business_hour_action: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(0),
                            Type.Literal(1),
                            Type.Literal(9),
                            Type.Literal(26),
                            Type.Literal(50),
                          ],
                          {
                            description:
                              'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                          },
                        ),
                      ),
                      connect_to_operator: Type.Optional(
                        Type.Object(
                          {
                            enable: Type.Optional(
                              Type.Boolean({ description: 'Enable connect to operator.' }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('user'),
                                  Type.Literal('zoomRoom'),
                                  Type.Literal('commonAreaPhone'),
                                  Type.Literal('autoReceptionist'),
                                  Type.Literal('callQueue'),
                                  Type.Literal('sharedLineGroup'),
                                ],
                                {
                                  description:
                                    'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                      custom_hours: Type.Optional(
                        Type.Array(
                          Type.Object({
                            from: Type.Optional(
                              Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                            ),
                            to: Type.Optional(
                              Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                            ),
                            type: Type.Optional(
                              Type.Union([Type.Literal(1), Type.Literal(2)], {
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              }),
                            ),
                            weekday: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(1),
                                  Type.Literal(2),
                                  Type.Literal(3),
                                  Type.Literal(4),
                                  Type.Literal(5),
                                  Type.Literal(6),
                                  Type.Literal(7),
                                ],
                                { description: 'Values: 1-7 sun-sat' },
                              ),
                            ),
                          }),
                        ),
                      ),
                      ring_type: Type.Optional(
                        Type.Union([Type.Literal(0), Type.Literal(1)], {
                          description:
                            'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        }),
                      ),
                      ringing_duration: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(15),
                            Type.Literal(20),
                            Type.Literal(25),
                            Type.Literal(30),
                            Type.Literal(35),
                            Type.Literal(40),
                            Type.Literal(45),
                            Type.Literal(50),
                            Type.Literal(55),
                            Type.Literal(60),
                          ],
                          {
                            description:
                              'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                          },
                        ),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2)], {
                          description:
                            'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        }),
                      ),
                    }),
                  ),
                  close_hours: Type.Optional(
                    Type.Object({
                      close_hour_action: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(0),
                            Type.Literal(1),
                            Type.Literal(9),
                            Type.Literal(26),
                            Type.Literal(50),
                          ],
                          {
                            description:
                              'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                          },
                        ),
                      ),
                      connect_to_operator: Type.Optional(
                        Type.Object(
                          {
                            enable: Type.Optional(
                              Type.Boolean({ description: 'Enable connect to operator.' }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('user'),
                                  Type.Literal('zoomRoom'),
                                  Type.Literal('commonAreaPhone'),
                                  Type.Literal('autoReceptionist'),
                                  Type.Literal('callQueue'),
                                  Type.Literal('sharedLineGroup'),
                                ],
                                {
                                  description:
                                    'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                      max_wait_time: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(15),
                            Type.Literal(20),
                            Type.Literal(25),
                            Type.Literal(30),
                            Type.Literal(35),
                            Type.Literal(40),
                            Type.Literal(45),
                            Type.Literal(50),
                            Type.Literal(55),
                            Type.Literal(60),
                          ],
                          {
                            description:
                              'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                          },
                        ),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Type.Optional(
                Type.Object({ pin_code: Type.Optional(Type.String({ description: 'Pin code.' })) }),
              ),
              hold_music: Type.Optional(
                Type.Union([Type.Literal('default'), Type.Literal('disable')], {
                  description:
                    'The value of this field can be either `default` or `disable`.\n\n* `default`: This means that the hold music can be set using the [audio library](https://support.zoom.us/hc/en-us/articles/360028212652-Using-the-audio-library-to-customize-greetings-and-hold-music).\n\n* `disable`: This means that the hold music is disabled.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'The description of the template.' }),
          ),
          name: Type.Optional(Type.String({ description: 'Specify the name of the template.' })),
          policy: Type.Optional(
            Type.Object({
              ad_hoc_call_recording: Type.Optional(
                Type.Object({
                  enable: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  recording_start_prompt: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  recording_transcription: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ),
              auto_call_recording: Type.Optional(
                Type.Object({
                  enable: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  recording_calls: Type.Optional(
                    Type.Union(
                      [Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('both')],
                      { description: 'Values: inbound, outbound, both.' },
                    ),
                  ),
                  recording_start_prompt: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  recording_transcription: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ),
              sms: Type.Optional(
                Type.Object({
                  enable: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  international_sms: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ),
              voicemail: Type.Optional(
                Type.Object({
                  allow_transcription: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  enable: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
              ),
            }),
          ),
          profile: Type.Optional(
            Type.Object({
              area_code: Type.Optional(
                Type.String({
                  description: 'The area code from which the phone account was created.',
                }),
              ),
              country: Type.Optional(
                Type.String({ description: 'Name of the country where the template was created.' }),
              ),
            }),
          ),
          user_settings: Type.Optional(
            Type.Object({
              audio_prompt_language: Type.Optional(
                Type.String({
                  description:
                    'Audio prompt language code.<br> American English: `en-US`<br>\nBritish English: `en-GB`<br>\nEspañol americano: `es-US`<br>\nFrançais canadien: `fr-CA`<br>\nDansk: `da-DK`<br>\nDeutsch: `de-DE`<br>\nEspañol: `es-ES`<br>\nFrançais: `fr-FR`<br>\nItaliano: `it-IT`<br>\nNederlands: `nl-NL`<br>\nPortugues portugal: `pt-PT`<br>\nJapanese: `ja-JP`<br>\nKorean: `ko-KO`<br>\nPortugues brasil: `pt-BR`<br>\nChinese: `zh-CN`<br>\nTaiwanese: `zh-TW`<br>',
                }),
              ),
              block_calls_without_caller_id: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              call_handling: Type.Optional(
                Type.Object({
                  business_hours: Type.Optional(
                    Type.Object({
                      business_hour_action: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(0),
                            Type.Literal(1),
                            Type.Literal(9),
                            Type.Literal(26),
                            Type.Literal(50),
                          ],
                          {
                            description:
                              'When a call is not answered:<br>\n0-Forward to voicemail;<br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension',
                          },
                        ),
                      ),
                      connect_to_operator: Type.Optional(
                        Type.Object(
                          {
                            enable: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('user'),
                                  Type.Literal('zoomRoom'),
                                  Type.Literal('commonAreaPhone'),
                                  Type.Literal('autoReceptionist'),
                                  Type.Literal('callQueue'),
                                  Type.Literal('sharedLineGroup'),
                                ],
                                {
                                  description:
                                    'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                      custom_hours: Type.Optional(
                        Type.Array(
                          Type.Object({
                            from: Type.Optional(
                              Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                            ),
                            to: Type.Optional(
                              Type.String({ format: 'time', description: 'Values:<br> \nhh:mm' }),
                            ),
                            type: Type.Optional(
                              Type.Union([Type.Literal(1), Type.Literal(2)], {
                                description: 'Values:<br>\n1-24 Hours,<br>\n2-customized hours',
                              }),
                            ),
                            weekday: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(1),
                                  Type.Literal(2),
                                  Type.Literal(3),
                                  Type.Literal(4),
                                  Type.Literal(5),
                                  Type.Literal(6),
                                  Type.Literal(7),
                                ],
                                { description: 'Values: 1-7 sun-sat' },
                              ),
                            ),
                          }),
                        ),
                      ),
                      ring_type: Type.Optional(
                        Type.Union([Type.Literal(0), Type.Literal(1)], {
                          description:
                            'Call Handling Ring Mode:<br>\n0-Simultaneous,<br>\n1-Sequential',
                        }),
                      ),
                      ringing_duration: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(15),
                            Type.Literal(20),
                            Type.Literal(25),
                            Type.Literal(30),
                            Type.Literal(35),
                            Type.Literal(40),
                            Type.Literal(45),
                            Type.Literal(50),
                            Type.Literal(55),
                            Type.Literal(60),
                          ],
                          {
                            description:
                              'Ringing Duration for Each Device, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                          },
                        ),
                      ),
                      type: Type.Optional(
                        Type.Union([Type.Literal(1), Type.Literal(2)], {
                          description:
                            'Values:<br>\n1-24 Hours, 7 Days a Week;<br>\n2-Custom Hours',
                        }),
                      ),
                    }),
                  ),
                  close_hours: Type.Optional(
                    Type.Object({
                      close_hour_action: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(0),
                            Type.Literal(1),
                            Type.Literal(9),
                            Type.Literal(26),
                            Type.Literal(50),
                          ],
                          {
                            description:
                              'Action to take when a call is not answered:<br>\n0-Forward to voicemail; <br>\n1-Play a message, then disconnect; <br>\n9-Disconnect; <br>\n26-Forward to External Contacts; <br>\n50-Forward to another extension\n',
                          },
                        ),
                      ),
                      connect_to_operator: Type.Optional(
                        Type.Object(
                          {
                            enable: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Extension ID of user, zoomRoom, commonAreaPhone, autoReceptionist, callQueue or sharedLineGroup. This ID is passed along with the `type` if the `close_hour_action` was not set with a value of *26*.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('user'),
                                  Type.Literal('zoomRoom'),
                                  Type.Literal('commonAreaPhone'),
                                  Type.Literal('autoReceptionist'),
                                  Type.Literal('callQueue'),
                                  Type.Literal('sharedLineGroup'),
                                ],
                                {
                                  description:
                                    'Values:<br>\n1-user,<br>\n2-callQueue, <br>\n3-autoReceptionist,<br>\n4-commonAreaPhone,<br>\n5-zoomRoom, <br>\n7-sharedLineGroup',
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
                      max_wait_time: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(15),
                            Type.Literal(20),
                            Type.Literal(25),
                            Type.Literal(30),
                            Type.Literal(35),
                            Type.Literal(40),
                            Type.Literal(45),
                            Type.Literal(50),
                            Type.Literal(55),
                            Type.Literal(60),
                          ],
                          {
                            description:
                              'Maximum wait time, in seconds. Values:<br>\n15,20,25,30,35,40,45,50,55,60',
                          },
                        ),
                      ),
                    }),
                  ),
                }),
              ),
              desk_phone: Type.Optional(
                Type.Object({ pin_code: Type.Optional(Type.String({ description: 'Pin code.' })) }),
              ),
              hold_music: Type.Optional(
                Type.Union([Type.Literal('default'), Type.Literal('disable')], {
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
    describeRoute({
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges  <br>\n\n**Scopes:** `phone:read:admin`, `phone:write:admin`\n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'listSharedLineGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'hkdsfghdj3hef',
                    page_size: 30,
                    shared_line_groups: [
                      {
                        display_name: 'Test Shared Line Group',
                        extension_number: 123,
                        id: 'sdgfhdser83velit',
                        phone_numbers: [
                          { id: 'min4glt', number: '46835635784', status: 'available' },
                        ],
                        site: { id: 'dgfgfgh433', name: 'San Jose Site' },
                        status: 'active',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned within a single API call.',
                        default: 30,
                      }),
                    ),
                    shared_line_groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          display_name: Type.Optional(
                            Type.String({ description: 'Display Name of the Shared Line Group.' }),
                          ),
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number assigned to the Shared Line Group.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the Shared Line Group.',
                            }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique identifier of the phone number.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number in E164 format.' }),
                                ),
                                status: Type.Optional(
                                  Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                                    description: 'Status of the number.',
                                  }),
                                ),
                              }),
                              { description: 'Phone Numbers Assigned to the Shared Line Group.' },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the Site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description: 'Status of the Shared Line Group.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'Total records found in the response for this request.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned within a single API call.',
                        default: 30,
                      }),
                    ),
                    shared_line_groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          display_name: Type.Optional(
                            Type.String({ description: 'Display Name of the Shared Line Group.' }),
                          ),
                          extension_number: Type.Optional(
                            Type.Integer({
                              description: 'Extension number assigned to the Shared Line Group.',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the Shared Line Group.',
                            }),
                          ),
                          phone_numbers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description: 'Unique identifier of the phone number.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({ description: 'Phone number in E164 format.' }),
                                ),
                                status: Type.Optional(
                                  Type.Union([Type.Literal('pending'), Type.Literal('available')], {
                                    description: 'Status of the number.',
                                  }),
                                ),
                              }),
                              { description: 'Phone Numbers Assigned to the Shared Line Group.' },
                            ),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the Site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                              description: 'Status of the Shared Line Group.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'Total records found in the response for this request.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK** <br>\nShared Line Groups returned.',
        },
      },
      summary: 'List shared line groups',
      tags: ['Phone Shared Line Groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups',
    describeRoute({
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to create a shared line group.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'createASharedLineGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `200` **OK** <br>\nShared Line Group created successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `300` **Validation Failed** <br>\n* Multiple Site has not been enabled for this account.<br>\n* Site does not exist. <br><br>\n**Error Code:** `400` <br>\nExtension number {extensionNumber} is already used.<br><br>\n**Error Code:** `409` <br>\nInvalid short number length. <br>\nNumber {extensionNumber} is a reserved extension number.\n\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a description for the shared line group.',
            }),
          ),
          display_name: Type.String({
            maxLength: 200,
            description: 'Provide a name to help identify the shared line group.',
          }),
          extension_number: Type.Optional(
            Type.Integer({
              description:
                'Extension number to be assigned to the shared line group. If a [site code has been assigned](https://support.zoom.us/hc/en-us/articles/360020809672#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b) to the site, provide the short extension number ',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) that you would like to use for the shared line group. You will only be able to add members that belong to this site to the shared line group.\n\nThis field is required only if the [multiple sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-multiple-sites) option has been enabled for the account.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'Provide a description for the shared line group.',
            }),
          ),
          display_name: Type.String({
            maxLength: 200,
            description: 'Provide a name to help identify the shared line group.',
          }),
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          site_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to list all the Shared Line Groups.\n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:read:admin` or `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'getASharedLineGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    display_name: 'Bay Area Shared Line Group',
                    extension_number: 123,
                    id: 'jsehdfrrg4',
                    members: {
                      common_area_phones: [{ id: 'eu34gcogfft5nsectetur', name: 'Lobby Phone' }],
                      users: [
                        { id: 'gdfsx57ytcfgg', name: 'ipsum reprehenderit' },
                        { id: 'nisi3t5hgvsed', name: 'dolore sed' },
                      ],
                    },
                    phone_numbers: [
                      { id: 'dsfdg3r', number: '1365435426' },
                      { id: 'hfgdcfhjj', number: '5673856375' },
                    ],
                    primary_number: '5673856375',
                    site: { id: 'dhfdhsf4', name: 'Engineering Site' },
                    status: 'active',
                    timezone: 'America/Los_Angeles',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    display_name: Type.Optional(
                      Type.String({ description: 'Display Name of the Shared Line Group.' }),
                    ),
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: 'Extension number assigned to the Shared Line Group.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Shared Line Group.' }),
                    ),
                    members: Type.Optional(
                      Type.Object(
                        {
                          common_area_phones: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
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
                          users: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({ description: 'Unique identifier of the user.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the user.' }),
                                ),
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
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone number.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in E164 format.' }),
                          ),
                        }),
                        {
                          description:
                            'Object representing information about phone number(s) assigned to the group.',
                        },
                      ),
                    ),
                    primary_number: Type.Optional(
                      Type.String({
                        description:
                          'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
                      }),
                    ),
                    site: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                        },
                        { description: 'Site assigned to the Shared Line Group.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description: 'Status of the Shared Line Group.',
                      }),
                    ),
                    timezone: Type.Optional(
                      Type.String({ description: 'Timezone used for the Business Hours.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    display_name: Type.Optional(
                      Type.String({ description: 'Display Name of the Shared Line Group.' }),
                    ),
                    extension_number: Type.Optional(
                      Type.Integer({
                        description: 'Extension number assigned to the Shared Line Group.',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Unique Identifier of the Shared Line Group.' }),
                    ),
                    members: Type.Optional(
                      Type.Object(
                        {
                          common_area_phones: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Unique identifier of the [Common Area Phone](https://support.zoom.us/hc/en-us/articles/360028516231-Managing-Common-Area-Phones). ',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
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
                          users: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({ description: 'Unique identifier of the user.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the user.' }),
                                ),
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
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the phone number.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Phone number in E164 format.' }),
                          ),
                        }),
                        {
                          description:
                            'Object representing information about phone number(s) assigned to the group.',
                        },
                      ),
                    ),
                    primary_number: Type.Optional(
                      Type.String({
                        description:
                          'If you have multiple direct phone numbers assigned to the shared line group, this is the primary number selected for desk phones. The primary number shares the same line as the extension number. This means if a caller is routed to the shared line group through an auto receptionist, the line associated with the primary number will be used.',
                      }),
                    ),
                    site: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description:
                                'Unique Identifier of the [Site](https://marketplace.zoom.us/docs/api-reference/zoom-api/phone-site/getasite).',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                        },
                        { description: 'Site assigned to the Shared Line Group.' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                        description: 'Status of the Shared Line Group.',
                      }),
                    ),
                    timezone: Type.Optional(
                      Type.String({ description: 'Timezone used for the Business Hours.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    describeRoute({
      description:
        'A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. Use this API to delete a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteASharedLineGroup',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content** <br>\nShared Line Group Deleted.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `300` **Validation Failed.**<br>\n* Shared line group (id: {sharedLingGroupId}) does not exist.\n\n\n',
        },
      },
      summary: 'Delete a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    describeRoute({
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to update information of a Shared Line Group. \n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'updateASharedLineGroup',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content** \n\nShared Line Group Updated Successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `300` **Validation Failed** <br>\n* Shared line group (id: {sharedLingGroupId}) does not exist.<br>\n* Timezone not found in the system.<br><br>\n**Error Code:** `409` <br>\n* Invalid short number length.<br>\n* Number {extensionNumber} is a reserved extension number.<br><br>\n**Error Code:** `400` <br>\nExtension number {extensionNumber} is already used.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n* No phone numbers have been assigned to this Shared Line Group.<br>\n* Primary phone number was not found in the list of numbers assigned to this Shared Line Group.\n\n',
        },
      },
      summary: 'Update a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Type.Optional(
            Type.Integer({ description: 'Extension number assigned to the Shared Line Group.' }),
          ),
          primary_number: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                  }),
                ),
                number: Type.Optional(
                  Type.String({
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
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Type.Optional(
            Type.String({
              description:
                'Timezone to be used for the Business Hours. A value should be provided from the IDs listed [here](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Display Name of the Shared Line Group.' }),
          ),
          extension_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          primary_number: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({
                    description: 'Phone Number ID. Unique Identifier of the Phone Number.',
                  }),
                ),
                number: Type.Optional(
                  Type.String({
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
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
              description: 'Status of the Shared Line Group.',
            }),
          ),
          timezone: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        "A [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) allows Zoom Phone admins to share a phone number and extension with a group of phone users or common area phones. This gives members of the shared line group access to the group's direct phone number and voicemail. Use this API to [add members](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups#h_7cb42370-48f6-4a8f-84f4-c6eee4d9f0ca) to a Shared Line Group. Note that a member can only be added to one shared line group. \n\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges \n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'addMembersToSharedLineGroup',
      responses: {
        '201': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `201` **Created** \nMembers added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\nMembers of a shared line group should come from same site.<br>\nA shared line group can only contain {0} members at most.<br><br>\n**Error Code:** `300` **Validation Failed**<br>\n* Shared line group (id: {sharedLingGroupId}) does not exist.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\nDevice does not exist in the system.\n\n**Error Code:** `1001`<br>\nUser not found: {userId}.\n\n\n',
        },
      },
      summary: 'Add members to a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Unique identifier(s) of the Common Area Phone. ',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the user.' }),
                      ),
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the user.' }),
                      ),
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
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          members: Type.Optional(
            Type.Object(
              {
                common_area_phone_ids: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Unique identifier(s) of the Common Area Phone. ',
                  }),
                ),
                users: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the user.' }),
                      ),
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the user.' }),
                      ),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    describeRoute({
      description:
        "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **all** the existing members from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteMembersOfSLG',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\n\nMembers unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` **Validation Failed**<br>\n* Shared line group (id: {sharedLingGroupId}) does not exist.\n',
        },
      },
      summary: 'Unassign members of a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    describeRoute({
      description:
        "Members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792) have access to the group's phone number and voicemail. Use this API to unassign **a specific member** from a Shared Line Group.\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
      operationId: 'deleteAMemberSLG',
      responses: {
        '204': {
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\n\nMembers unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300` **Validation Failed**<br>\n* Shared line group (id: {sharedLingGroupId}) does not exist.\n',
        },
      },
      summary: 'Unassign a member from a shared line group',
      tags: ['Phone Shared Line Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharedLineGroupId: Type.String(), memberId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    describeRoute({
      description:
        'Use this API to assign phone numbers to a shared line groups. These direct phone numbers will be shared among members of the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'assignPhoneNumbersSLG',
      responses: {
        '201': {
          description:
            '**HTTP Status Code:** `201` **Created**<br>\nPhone number(s) assigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nPhone number does not exist<br><br>\n**Error Code:** `300` **Validation Failed.**<br>\nShared line group (id: {sharedLingGroupId}) does not exist.\n\n',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**<br>\n**Error Code:** `124`\nPhone number does not belong to this account',
        },
      },
      summary: 'Assign phone numbers',
      tags: ['Phone Shared Line Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sharedLineGroupId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number.' })),
              }),
              { description: 'Phone number(s) to be assigned to the Shared Line Group.' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the phone number.' }),
                ),
                number: Type.Optional(Type.String({ description: 'Phone number.' })),
              }),
              { description: 'Phone number(s) to be assigned to the Shared Line Group.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    describeRoute({
      description:
        'Use this API to unassign a specific phone number that was assigned to the [shared line group](https://support.zoom.us/hc/en-us/articles/360038850792-Setting-up-shared-line-groups).\n**Prerequisties:** <br>\n* Pro or higher account with Zoom Phone license.\n* A valid Shared Line Group\n* Account owner or admin privileges\n\n**Scopes:** `phone:write:admin`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteAPhoneNumberSLG',
      responses: {
        '204': {
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nPhone Numbers unassigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nPhone number does not exist<br><br>\n**Error Code:** `300` **Validation Failed.**<br>\nShared line group (id: {sharedLingGroupId}) does not exist.\n\n',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**<br>\n**Error Code:** `124`\nPhone number does not belong to this account',
        },
      },
      summary: 'Unassign a phone number',
      tags: ['Phone Shared Line Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharedLineGroupId: Type.String(), phoneNumberId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sip_trunk/trunks',
    describeRoute({
      description:
        'List [BYOC SIP trunks](https://zoom.us/docs/doc/Zoom-Bring%20Your%20Own%20Carrier.pdf) that are assigned to an account. \n\n**Scopes**:<br>\n* `phone:write:admin` or `phone:master`<br>\n\n**Prerequisites**:<br>\n* Business or Enterprise Account\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'listBYOCSIPTrunk',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    byoc_sip_trunk: [
                      {
                        carrier: 'my_carrierr',
                        carrier_account: 'dsgf63tt',
                        id: 'con3t6gdt',
                        name: 'Test 12',
                        region: 'US',
                        sbc_label: 'abc-test',
                      },
                    ],
                    next_page_token: ' ',
                    page_size: '30',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    byoc_sip_trunk: Type.Optional(
                      Type.Array(
                        Type.Object({
                          carrier: Type.Optional(
                            Type.String({ description: 'Name of the carrier.' }),
                          ),
                          carrier_account: Type.Optional(
                            Type.String({ description: 'The account associated to the carrier.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'The unique SIP Trunk ID.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The display name of the SIP Trunk.' }),
                          ),
                          region: Type.Optional(
                            Type.String({ description: 'The region of the carrier.' }),
                          ),
                          sbc_label: Type.Optional(
                            Type.String({
                              description: 'The Session Border Controller (SBC) routing label.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
                        default: 30,
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    byoc_sip_trunk: Type.Optional(
                      Type.Array(
                        Type.Object({
                          carrier: Type.Optional(
                            Type.String({ description: 'Name of the carrier.' }),
                          ),
                          carrier_account: Type.Optional(
                            Type.String({ description: 'The account associated to the carrier.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'The unique SIP Trunk ID.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The display name of the SIP Trunk.' }),
                          ),
                          region: Type.Optional(
                            Type.String({ description: 'The region of the carrier.' }),
                          ),
                          sbc_label: Type.Optional(
                            Type.String({
                              description: 'The Session Border Controller (SBC) routing label.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'Used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is **15 minutes**.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description:
                          'The number of records returned within a single API call. The default is **30**, and the maximum is **100**.',
                        default: 30,
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Codes**: `200`<br>\nOK.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List BYOC SIP trunks',
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          next_page_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites',
    describeRoute({
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to list all the [sites](https://support.zoom.us/hc/en-us/articles/360020809672) that have been created for an account.<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPhoneSites',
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
                    sites: [
                      {
                        country: { code: 'CA', name: 'Canada' },
                        id: 'CESAfgkwporiw3WA',
                        main_auto_receptionist: {
                          extension_id: 'E6Khfhfhf4idr8A',
                          extension_number: 10801,
                          id: 'NMyfgfgfhdghsVg',
                          name: 'Main Auto Receptionist',
                        },
                        name: 'Main Site',
                        site_code: 10,
                      },
                      {
                        id: 'fwfhfghbghghfgcuw',
                        main_auto_receptionist: {
                          extension_id: 'V7AIhaaaaaaaaRyTw',
                          extension_number: 12001,
                          id: 't1s55343ggfg3wwg',
                          name: 'SAC Office Auto Receptionist',
                        },
                        name: 'SAC office',
                        site_code: 12,
                      },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.String({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    sites: Type.Optional(
                      Type.Array(
                        Type.Object({
                          country: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(
                                  Type.String({
                                    description:
                                      'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the country.' }),
                                ),
                              },
                              { description: 'Site country' },
                            ),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Site ID. Unique Identifier of the site.' }),
                          ),
                          main_auto_receptionist: Type.Optional(
                            Type.Object(
                              {
                                extension_id: Type.Optional(
                                  Type.String({ description: 'Extension ID' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({ description: 'Extension number' }),
                                ),
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the auto receptionist.' }),
                                ),
                              },
                              { description: 'Auto Receptionist for each site.' },
                            ),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                          site_code: Type.Optional(Type.String({ description: 'Site Code' })),
                        }),
                        { description: 'List of site(s).' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.String({ description: 'Total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.String({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    sites: Type.Optional(
                      Type.Array(
                        Type.Object({
                          country: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(
                                  Type.String({
                                    description:
                                      'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the country.' }),
                                ),
                              },
                              { description: 'Site country' },
                            ),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Site ID. Unique Identifier of the site.' }),
                          ),
                          main_auto_receptionist: Type.Optional(
                            Type.Object(
                              {
                                extension_id: Type.Optional(
                                  Type.String({ description: 'Extension ID' }),
                                ),
                                extension_number: Type.Optional(
                                  Type.String({ description: 'Extension number' }),
                                ),
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Identifier of the [auto receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Interactive-Voice-Response-IVR-).',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Name of the auto receptionist.' }),
                                ),
                              },
                              { description: 'Auto Receptionist for each site.' },
                            ),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                          site_code: Type.Optional(Type.String({ description: 'Site Code' })),
                        }),
                        { description: 'List of site(s).' },
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.String({ description: 'Total number of records returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'List phone sites',
      tags: ['Phone Site'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/sites',
    describeRoute({
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to create a [Site](https://support.zoom.us/hc/en-us/articles/360020809672).<br>\n**Prerequisites:**<br>\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).\n* Pro or a higher account with Zoom Phone enabled.\n**Scope:** `phone:write:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'createPhoneSite',
      responses: {
        '204': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 'ingjgjfhi', name: 'San Jose Site' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Site ID: Unique Identifier of a site.' }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the site.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Site ID: Unique Identifier of a site.' }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the site.' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `204` **No Content**<br>\nSite created successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `400`<br>\nInvalid site code length.<br>\nCountry information is invalid.<br>\nThis address could not be validated / geocoded.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a phone site',
      tags: ['Phone Site'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          auto_receptionist_name: Type.String({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
          default_emergency_address: Type.Optional(
            Type.Object({
              address_line1: Type.String({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
              address_line2: Type.Optional(
                Type.String({
                  description:
                    'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                }),
              ),
              city: Type.String({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              country: Type.String({
                minLength: 2,
                maxLength: 2,
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
              state_code: Type.String({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              zip: Type.String({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Name of the Site.' }),
          short_extension: Type.Optional(
            Type.Object(
              {
                length: Type.Optional(
                  Type.Integer({
                    description:
                      'Specify the length of short extension numbers for the site.\n\nSince there is a default 6-digit limit on extensions, the short extension can be 2 to 5 digits and the length of site code added to the length of short extension can not exceed a value of `6` (i.e., length of `site_code`+ length of `short_extension` should always be less than or equal to 6).',
                    default: 3,
                  }),
                ),
              },
              { description: 'Short extension of the phone site.' },
            ),
          ),
          site_code: Type.Optional(
            Type.Integer({
              description:
                'Identifier for a site. If site code is enabled, this field is required.\n\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          auto_receptionist_name: Type.String({
            description:
              'Display name of the [auto-receptionist](https://support.zoom.us/hc/en-us/articles/360021121312-Managing-Auto-Receptionists-and-Integrated-Voice-Response-IVR-) for the site.',
          }),
          default_emergency_address: Type.Optional(
            Type.Object({
              address_line1: Type.String({
                description:
                  'Address Line 1 of the  [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of house number and street name.',
              }),
              address_line2: Type.Optional(
                Type.String({
                  description:
                    'Address Line 2 of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address) consisting of Building number, floor number, unit, etc.',
                }),
              ),
              city: Type.String({
                description:
                  'City of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              country: Type.String({
                minLength: 2,
                maxLength: 2,
                description:
                  "Two lettered country code (Aplha-2 code in ISO-3166) standard of the Site's [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).",
              }),
              state_code: Type.String({
                description:
                  'State Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
              zip: Type.String({
                description:
                  'Zip Code of the [emergency address](https://support.zoom.us/hc/en-us/articles/360021062871-Setting-an-Emergency-Address).',
              }),
            }),
          ),
          name: Type.String({ minLength: 1, maxLength: 255, description: 'Name of the Site.' }),
          short_extension: Type.Optional(
            Type.Object(
              {
                length: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { description: 'Short extension of the phone site.' },
            ),
          ),
          site_code: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/sites/:siteId',
    describeRoute({
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to get information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* Multiple Sites must be [enabled](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_05c88e35-1593-491f-b1a8-b7139a75dc15).<br>\n**Scope:** `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'getASite',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'CEfghfghhWA',
                    main_auto_receptionist: {
                      extension_id: 'E6Khfghgfr8A',
                      extension_number: 10801,
                      id: 'NMyfgfhghhsVg',
                      name: 'Main Auto Receptionist',
                    },
                    name: 'Main Site',
                    site_code: 10,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    country: Type.Optional(
                      Type.Object(
                        {
                          code: Type.Optional(
                            Type.String({
                              description:
                                'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the country.' })),
                        },
                        { description: 'Site country' },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Site ID. Unique Identifier of the site.' }),
                    ),
                    main_auto_receptionist: Type.Optional(
                      Type.Object(
                        {
                          extension_id: Type.Optional(Type.String({ description: 'Extension ID' })),
                          extension_number: Type.Optional(
                            Type.Integer({ description: 'Extension number' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the Auto Receptionist.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the auto receptionist.' }),
                          ),
                        },
                        {
                          description:
                            '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
                        },
                      ),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                    short_extension: Type.Optional(
                      Type.Object(
                        {
                          length: Type.Optional(
                            Type.Integer({
                              description: 'The length of short extension number for the site.',
                              default: 3,
                            }),
                          ),
                        },
                        { description: 'Short extension of the phone site.' },
                      ),
                    ),
                    site_code: Type.Optional(
                      Type.Integer({
                        description:
                          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    country: Type.Optional(
                      Type.Object(
                        {
                          code: Type.Optional(
                            Type.String({
                              description:
                                'Two lettered country [code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the country.' })),
                        },
                        { description: 'Site country' },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Site ID. Unique Identifier of the site.' }),
                    ),
                    main_auto_receptionist: Type.Optional(
                      Type.Object(
                        {
                          extension_id: Type.Optional(Type.String({ description: 'Extension ID' })),
                          extension_number: Type.Optional(
                            Type.Integer({ description: 'Extension number' }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Unique Identifier of the Auto Receptionist.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the auto receptionist.' }),
                          ),
                        },
                        {
                          description:
                            '[Main Auto Receptionist](https://support.zoom.us/hc/en-us/articles/360021121312#h_bc7ff1d5-0e6c-40cd-b889-62010cb98c57) for each site.',
                        },
                      ),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the Site.' })),
                    short_extension: Type.Optional(
                      Type.Object(
                        {
                          length: Type.Optional(
                            Type.Integer({
                              description: 'The length of short extension number for the site.',
                              default: 3,
                            }),
                          ),
                        },
                        { description: 'Short extension of the phone site.' },
                      ),
                    ),
                    site_code: Type.Optional(
                      Type.Integer({
                        description:
                          '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b)',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSite information retrieved successfully.',
        },
        '400': { description: '**Error Code:** `400`<br>\nSite does not exist.' },
      },
      security: [{ OAuth: [] }],
      summary: 'Get phone site details',
      tags: ['Phone Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/sites/:siteId',
    describeRoute({
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to delete a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672) in a Zoom account. To delete a site, in the query parameter, you must provide the Site ID of another site where the assets of current site (users, numbers and phones) can be transferred to.  You cannot use this API to delete the main site.\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license. \n* [Multiple Sites](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) must be enabled.<br>\n**Scope:** `phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'deletePhoneSite',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nPhone Site deleted.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `400`<br>\nUnable to transfer to the same site.<br>\nMain company number can not change {phoneNumber}.<br>\nSite does not exist.',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409` **Conflict**<br><br>\n**Error Code:** `409`<br>\nConflict target extension number, try later.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a phone site',
      tags: ['Phone Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ transfer_site_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/sites/:siteId',
    describeRoute({
      description:
        'Sites allow you to organize Zoom Phone users in your organization. Use this API to update information about a specific [site](https://support.zoom.us/hc/en-us/articles/360020809672).\n\n\n**Prerequisites:** <br>\n* Account must have a Pro or a higher plan with Zoom Phone license.\n* **Scope:** `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'updateSiteDetails',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nSite details updated successfully.',
        },
        '400': {
          description:
            '\n**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `300`<br>\nValidation Failed. Site does not exist.<br><br>\n**Error Code:** `400`<br>\nSite Code is disabled.<br>\nInvalid site code length.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update phone site details',
      tags: ['Phone Site'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'Name of the site.' })),
          site_code: Type.Optional(
            Type.Integer({
              description:
                '[Site Code](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites#h_79ca9c8f-c97b-4486-aa59-d0d9d31a525b).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'Name of the site.' })),
          site_code: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users',
    describeRoute({
      description:
        'List all the users on an account who have been assigned Zoom Phone licenses.<br><br>\n**Prerequisites:**<br>\n* Pro or higher plan with Zoom phone license<br>\n**Scope:** `phone:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'listPhoneUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_size: 30,
                    total_records: 1,
                    users: [
                      {
                        calling_plans: [{ name: 'US/CA Unlimited Calling Plan', type: 200 }],
                        email: 'sghhgghf@ghghmail.com',
                        extension_number: 10000,
                        id: 'z8ghgfh8uQ',
                        name: 'Shri Shri',
                        phone_user_id: 'EMhghghg5w',
                        site: { id: 'CESEpjWwT-upVH7kt_ixWA', name: 'Main Site' },
                        status: 'activate',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total records found for this query.' }),
                    ),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          calling_plans: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the calling plan that user is enrolled in.',
                                  }),
                                ),
                                type: Type.Optional(
                                  Type.String({
                                    description: 'Type of calling plan that user is enrolled in.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the user.',
                            }),
                          ),
                          extension_number: Type.Optional(
                            Type.Integer({
                              description:
                                "Extension number assigned to the user's Zoom phone number.",
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the user (userId).' }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the user.' })),
                          phone_user_id: Type.Optional(
                            Type.String({ description: 'Zoom Phone Identifier of the user.' }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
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
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 100,
                        description: 'The number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total records found for this query.' }),
                    ),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          calling_plans: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the calling plan that user is enrolled in.',
                                  }),
                                ),
                                type: Type.Optional(
                                  Type.String({
                                    description: 'Type of calling plan that user is enrolled in.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the user.',
                            }),
                          ),
                          extension_number: Type.Optional(
                            Type.Integer({
                              description:
                                "Extension number assigned to the user's Zoom phone number.",
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique Identifier of the user (userId).' }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the user.' })),
                          phone_user_id: Type.Optional(
                            Type.String({ description: 'Zoom Phone Identifier of the user.' }),
                          ),
                          site: Type.Optional(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({
                                  description:
                                    'Unique Identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites).',
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the site.' }),
                              ),
                            }),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description:
                                "Displays the status of the user's Zoom Phone license. The value can be either of the following:<br>\n`activate`: Active Zoom phone user.<br>\n`deactivate`: User with Zoom phone license disabled. This type of user can't make or receive calls.",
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
            '**HTTP Status Code:** `200` **OK**<br>\nPhone users retrieved successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List phone users',
      tags: ['Phone'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId',
    describeRoute({
      description:
        "Retrieve a user's [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) profile.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n**Prerequisites** :\n1. Business or Enterprise account \n2. A Zoom Phone license",
      operationId: 'phoneUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    calling_plans: [{ type: 200 }],
                    email: 'awesome@amazingemailservice.com',
                    extension_number: 100100,
                    id: 'fdjbgdfgkl0-ibkdjfg20913',
                    phone_numbers: [{ id: 'vigfkjnrtUernketg09', number: '+1234567890' }],
                    phone_user_id: 'vfjbdlgrwi902_igr',
                    site_id: 'aXb1039sdjhhgdbgj4',
                    status: 'activate',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      calling_plan: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Optional(
                              Type.Integer({
                                description:
                                  'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
                              }),
                            ),
                          }),
                          { description: 'Calling Plan of the user' },
                        ),
                      ),
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the user.' }),
                      ),
                      extension_number: Type.Optional(
                        Type.Integer({ description: 'Extension number' }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Zoom User Id.' })),
                      phone_numbers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'Phone Number Id' })),
                            number: Type.Optional(Type.String({ description: 'Phone number' })),
                          }),
                        ),
                      ),
                      phone_user_id: Type.Optional(
                        Type.String({ description: 'Zoom Phone User Id.' }),
                      ),
                      site_admin: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
                        }),
                      ),
                      site_id: Type.Optional(
                        Type.String({
                          description:
                            'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                        }),
                      ),
                      status: Type.Optional(
                        Type.Union([Type.Literal('activate'), Type.Literal('deactivate')], {
                          description:
                            'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
                        }),
                      ),
                    },
                    { description: 'Zoom User Profile' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      calling_plan: Type.Optional(
                        Type.Array(
                          Type.Object({
                            type: Type.Optional(
                              Type.Integer({
                                description:
                                  'The [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) of calling plan. ',
                              }),
                            ),
                          }),
                          { description: 'Calling Plan of the user' },
                        ),
                      ),
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the user.' }),
                      ),
                      extension_number: Type.Optional(
                        Type.Integer({ description: 'Extension number' }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Zoom User Id.' })),
                      phone_numbers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'Phone Number Id' })),
                            number: Type.Optional(Type.String({ description: 'Phone number' })),
                          }),
                        ),
                      ),
                      phone_user_id: Type.Optional(
                        Type.String({ description: 'Zoom Phone User Id.' }),
                      ),
                      site_admin: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the user is a [site admin](https://support.zoom.us/hc/en-us/articles/360042099012) or not.',
                        }),
                      ),
                      site_id: Type.Optional(
                        Type.String({
                          description:
                            'Unique Identifier of a [site](https://support.zoom.us/hc/en-us/articles/360020809672).',
                        }),
                      ),
                      status: Type.Optional(
                        Type.Union([Type.Literal('activate'), Type.Literal('deactivate')], {
                          description:
                            'The status of the user.<br>\n`activate`: An active user. <br>\n`deactivate`: User has been deactivated from the ZoomPhone system.',
                        }),
                      ),
                    },
                    { description: 'Zoom User Profile' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>User profile object returned. ',
        },
        '300': { description: '**Error code:** `300` <br> User does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error code**: `1001` <br>User does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's profile",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId',
    describeRoute({
      description:
        "Update a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user's profile.\n\n**Scopes:** `phone:write` `phone:write:admin`  <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'updateUserProfile',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nProfile updated.',
        },
        '300': { description: '**Error Code**: `300`<br>\nUser does not belong to this account.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nExtension number {extensionNumber} is already in use.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Update user's profile",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          extension_number: Type.Optional(
            Type.String({
              description:
                'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
              description:
                'Unique identifier of the [site](https://support.zoom.us/hc/en-us/articles/360020809672) where the user should be moved or assigned. ',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          extension_number: Type.Optional(
            Type.String({
              description:
                'The extension number of the user. The number must be complete (i.e. site number + short extension).',
            }),
          ),
          site_id: Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        "Retrieve a [zoom phone](https://support.zoom.us/hc/en-us/articles/360001297663-Quickstart-Guide-for-Zoom-Phone-Administrators) user's call logs.\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserCallLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    call_logs: [
                      {
                        call_type: 'voip',
                        callee_name: 'somename',
                        callee_number: '34567889',
                        callee_number_type: '2',
                        caller_name: 'ullamconame',
                        caller_number: '12345678',
                        caller_number_type: '1',
                        date_time: '2019-05-19T20:00:00Z',
                        direction: 'inbound',
                        duration: 18677470,
                        id: 'sjbkfdsbfsdf',
                        result: 'no_answer',
                      },
                    ],
                    from: '2019-05-19',
                    page_count: 0,
                    page_number: 1,
                    page_size: 30,
                    to: '2019-05-20',
                    total_records: 0,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      call_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            accepted_by: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates who accepted the call.' },
                              ),
                            ),
                            call_id: Type.Optional(
                              Type.String({ description: 'Unique identifier of the phone call.' }),
                            ),
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            charge: Type.Optional(
                              Type.String({ description: 'Billing charge for the call.' }),
                            ),
                            client_code: Type.Optional(
                              Type.String({ description: 'Client code.' }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Start time of the call' }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            duration: Type.Optional(
                              Type.Integer({ description: 'Duration of the call in seconds.' }),
                            ),
                            forwarded_by: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates where the call was forwarded from.' },
                              ),
                            ),
                            forwarded_to: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates who the call was forwarded to.' },
                              ),
                            ),
                            has_recording: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the call has a recording or not.',
                              }),
                            ),
                            has_voicemail: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the call has voicemail or not.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Call Log ID' })),
                            outgoing_by: Type.Optional(
                              Type.Object({
                                extension_number: Type.Optional(Type.String()),
                                location: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                                number_type: Type.Optional(Type.String()),
                                phone_number: Type.Optional(Type.String()),
                              }),
                            ),
                            path: Type.Optional(
                              Type.String({ description: 'Path of the call log.' }),
                            ),
                            rate: Type.Optional(
                              Type.String({ description: 'Billing rate for the call.' }),
                            ),
                            recording_type: Type.Optional(
                              Type.String({
                                description:
                                  'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
                              }),
                            ),
                            result: Type.Optional(
                              Type.String({
                                description:
                                  'Result of the call. "call_connected" | "recorded" | "no_answer"',
                              }),
                            ),
                            site: Type.Optional(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the site where the phone number is assigned.',
                                  }),
                                ),
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({ description: 'User ID or user email.' }),
                            ),
                            waiting_time: Type.Optional(
                              Type.Integer({
                                description: 'Waiting time for the call, in seconds.',
                              }),
                            ),
                          }),
                          { description: 'Call Log' },
                        ),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description: 'Date from which you would like to view the logs.',
                        }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description: 'Date up to which you would like to view the phone log.',
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Phone User Call Logs' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      call_logs: Type.Optional(
                        Type.Array(
                          Type.Object({
                            accepted_by: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates who accepted the call.' },
                              ),
                            ),
                            call_id: Type.Optional(
                              Type.String({ description: 'Unique identifier of the phone call.' }),
                            ),
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            charge: Type.Optional(
                              Type.String({ description: 'Billing charge for the call.' }),
                            ),
                            client_code: Type.Optional(
                              Type.String({ description: 'Client code.' }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Start time of the call' }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            duration: Type.Optional(
                              Type.Integer({ description: 'Duration of the call in seconds.' }),
                            ),
                            forwarded_by: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates where the call was forwarded from.' },
                              ),
                            ),
                            forwarded_to: Type.Optional(
                              Type.Object(
                                {
                                  extension_number: Type.Optional(Type.String()),
                                  location: Type.Optional(Type.String()),
                                  name: Type.Optional(Type.String()),
                                  number_type: Type.Optional(Type.String()),
                                  phone_number: Type.Optional(Type.String()),
                                },
                                { description: 'Indicates who the call was forwarded to.' },
                              ),
                            ),
                            has_recording: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the call has a recording or not.',
                              }),
                            ),
                            has_voicemail: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the call has voicemail or not.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Call Log ID' })),
                            outgoing_by: Type.Optional(
                              Type.Object({
                                extension_number: Type.Optional(Type.String()),
                                location: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                                number_type: Type.Optional(Type.String()),
                                phone_number: Type.Optional(Type.String()),
                              }),
                            ),
                            path: Type.Optional(
                              Type.String({ description: 'Path of the call log.' }),
                            ),
                            rate: Type.Optional(
                              Type.String({ description: 'Billing rate for the call.' }),
                            ),
                            recording_type: Type.Optional(
                              Type.String({
                                description:
                                  'Recording type. <br>\n* `1` - On-demand recording.<br>\n* `2` - Automatic recording.',
                              }),
                            ),
                            result: Type.Optional(
                              Type.String({
                                description:
                                  'Result of the call. "call_connected" | "recorded" | "no_answer"',
                              }),
                            ),
                            site: Type.Optional(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({
                                    description:
                                      'Target [site](https://support.zoom.us/hc/en-us/articles/360020809672-Managing-Multiple-Sites) in which the phone number was assigned. Sites allow you to organize the phone users in your organization. For example, you sites could be created based on different office locations.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the site where the phone number is assigned.',
                                  }),
                                ),
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({ description: 'User ID or user email.' }),
                            ),
                            waiting_time: Type.Optional(
                              Type.Integer({
                                description: 'Waiting time for the call, in seconds.',
                              }),
                            ),
                          }),
                          { description: 'Call Log' },
                        ),
                      ),
                      from: Type.Optional(
                        Type.String({
                          description: 'Date from which you would like to view the logs.',
                        }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          description: 'Date up to which you would like to view the phone log.',
                        }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Phone User Call Logs' },
                  ),
                ),
              ),
            },
          },
          description: "**HTTP Status code:** `200`\nUser's call logs returned.",
        },
        '300': { description: '**Error Code:** `300`<br>\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status code:** `404`\n**Error Code:** `300`<br>\nUser does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's call logs",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
          type: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('missed')])),
          next_page_token: Type.Optional(Type.String()),
          phone_number: Type.Optional(Type.String()),
          time_type: Type.Optional(
            Type.Union([Type.Literal('startTime'), Type.Literal('endTime')], {
              default: 'startTime',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    describeRoute({
      description:
        "Delete a user's [call log](https://support.zoom.us/hc/en-us/articles/360021114452-Viewing-and-identifying-logs).\n\n**Scopes:** `phone:write`, `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n**Prerequisites:** \n1. User must belong to a Business or an Enterprise account.\n2. User must hold a Zoom Phone license.",
      operationId: 'deleteCallLog',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code**: `204` <br>\nLog deleted.\n',
        },
        '401': {
          description:
            '**HTTP Status Code**: `404` <br>\n**Error Code**: `124` <br>\nAccount does not exist: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code**: `404` <br>\nCall log information was not found for the following callLogId: {callLogId}.\n\n\n',
        },
      },
      summary: "Delete a user's call log",
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), callLogId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/calling_plans',
    describeRoute({
      description:
        'Assign [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051-Zoom-Phone) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n\n',
      operationId: 'assignCallingPlan',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status code:** `200`<br>\nCalling plan assigned successfully.',
        },
        '300': { description: '**Error Code:** `300` <br>\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status code:** `404`<br>\n**Error Code:** `1001` <br>\nUser does not exist:{userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign calling plan to a user',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          calling_plans: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.String({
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          calling_plans: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.String({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    describeRoute({
      description:
        'Unassign a [calling plan](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-phone-calling-plans) that was previously assigned to a [Zoom Phone](https://support.zoom.us/hc/en-us/categories/360001370051) user.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
      operationId: 'unassignCallingPlan',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` <br>\nCalling plan unassigned successfully.',
        },
        '300': { description: '**Error Code:** `300` <br>\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `1001` <br>\nUser does not exist:{userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Unassign user's calling plan",
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), type: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    describeRoute({
      description:
        'Assign a [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers) to a user who has already enabled Zoom Phone. \n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license',
      operationId: 'assignPhoneNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { phone_numbers: [{ id: 'djkfsd13', number: '+123456789' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'ID of the phone number' })),
                          number: Type.Optional(
                            Type.String({
                              description: 'The phone number that is assigned to the user.',
                            }),
                          ),
                        }),
                        { description: 'Assigned phone number' },
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    phone_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'ID of the phone number' })),
                          number: Type.Optional(
                            Type.String({
                              description: 'The phone number that is assigned to the user.',
                            }),
                          ),
                        }),
                        { description: 'Assigned phone number' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` <br>\nPhone number assigned successfully. \n',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\nUser does not belong to this account.<br>\nValidation Failed. Phone number has already been assigned.\n',
        },
        '400': {
          description: '**HTTP Status Code:** `400`<br>\nUser does not have a calling plan.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `1001` <br>This user does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Assign phone number to user',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'ID for phone number' })),
                number: Type.Optional(Type.String({ description: 'Phone number in E164 format.' })),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'ID for phone number' })),
                number: Type.Optional(Type.String({ description: 'Phone number in E164 format.' })),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    describeRoute({
      description:
        "Unassign [phone number](https://support.zoom.us/hc/en-us/articles/360020808292-Managing-Phone-Numbers#h_38ba8b01-26e3-4b1b-a9b5-0717c00a7ca6) of a Zoom phone user. <br>\n\nAfter assigning a phone number, you can remove it if you don't want it to be assigned to anyone.\n\n**Scopes**: `phone:write` `phone:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:** \n1. Business or Enterprise account\n2. A Zoom Phone license\n3. User must have been previously assigned a Zoom Phone number.",
      operationId: 'UnassignPhoneNumber',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204`\nThe phone number has been unassigned successfully.',
        },
        '300': { description: '**Error Code:** `300`<br>\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `1001`<br>\nUser does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Unassign phone number',
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), phoneNumberId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/recordings',
    describeRoute({
      description:
        "Retrieve a user's zoom [phone recordings](https://support.zoom.us/hc/en-us/articles/360021336671-Viewing-Call-History-and-Recordings).\n**Scopes:** `phone:read`, `phone:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserRecordings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-05-19',
                    page_count: 0,
                    page_number: 1,
                    page_size: 30,
                    recordings: [
                      {
                        callee_name: 'somename',
                        callee_number: '34567889',
                        callee_number_type: '2',
                        caller_name: 'ullamconame',
                        caller_number: '12345678',
                        caller_number_type: '1',
                        date_time: '2019-05-19T20:00:00Z',
                        direction: 'inbound',
                        download_url: 'somerandomdownloadurl.com',
                        duration: 12,
                        id: 'magnageUt',
                      },
                    ],
                    to: '2019-05-20',
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for the query.' }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages.' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      recordings: Type.Optional(
                        Type.Array(
                          Type.Object({
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({
                                description: 'Date and time at which the record is received',
                              }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            download_url: Type.Optional(
                              Type.String({
                                description:
                                  "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
                              }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'ID of recording' })),
                          }),
                          { description: 'Recordings' },
                        ),
                      ),
                      to: Type.Optional(Type.String({ format: 'date', description: 'End date.' })),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Phone User Recordings' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for the query.' }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of pages.' }),
                      ),
                      page_size: Type.Optional(
                        Type.Integer({
                          description:
                            'The number of records returned within a single API call for each page.',
                        }),
                      ),
                      recordings: Type.Optional(
                        Type.Array(
                          Type.Object({
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({
                                description: 'Date and time at which the record is received',
                              }),
                            ),
                            direction: Type.Optional(
                              Type.String({
                                description: 'Direction of the call. "inbound" | "outbound"',
                              }),
                            ),
                            download_url: Type.Optional(
                              Type.String({
                                description:
                                  "Download url for the recording. For security purposes, you must provide an OAuth access token in the auth header to download the recording file using this url. <br>\n\nExample request:<br>\n```\ncurl --request GET \\\n  --url {download_url} \\\n  --header 'authorization: Bearer {access_token} \\\n  --header 'content-type: application/json'\n```\n",
                              }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  'Duration of the call formatted as hh:mm:ss, for example: `05:01` for five minutes and one second.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'ID of recording' })),
                          }),
                          { description: 'Recordings' },
                        ),
                      ),
                      to: Type.Optional(Type.String({ format: 'date', description: 'End date.' })),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'The total number of records returned.' }),
                      ),
                    },
                    { description: 'Phone User Recordings' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser object returned.',
        },
        '300': { description: '**Error code:** `300`\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error code:** `1001`<br>\nUser does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's recordings",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
          from: Type.Optional(Type.String({ format: 'date' })),
          to: Type.String({ format: 'date' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/settings',
    describeRoute({
      description:
        "Retrieve a user's zoom phone profile [settings](https://support.zoom.us/hc/en-us/articles/360021325712-Configuring-Settings).\n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    area_code: '+1',
                    desk_phone: { keys_positions: { primary_number: '+123456789' } },
                    outbound_caller: { number: '+123456789' },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      area_code: Type.Optional(Type.String({ description: 'Area Code of User' })),
                      company_number: Type.Optional(
                        Type.String({
                          description:
                            "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
                        }),
                      ),
                      desk_phone: Type.Optional(
                        Type.Object(
                          {
                            keys_positions: Type.Optional(
                              Type.Object({
                                primary_number: Type.Optional(
                                  Type.String({ description: 'Primary number of the user.' }),
                                ),
                              }),
                            ),
                          },
                          {
                            description:
                              'Contains information on phones or devices provisioned for the user.',
                          },
                        ),
                      ),
                      outbound_caller: Type.Optional(
                        Type.Object(
                          {
                            number: Type.Optional(
                              Type.String({ description: 'Outbound calling number' }),
                            ),
                          },
                          { description: 'Outbound Caller Info' },
                        ),
                      ),
                      outbound_caller_ids: Type.Optional(
                        Type.Object({
                          is_default: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Outbound caller name.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Outbound caller number.' }),
                          ),
                        }),
                      ),
                      voice_mail: Type.Optional(
                        Type.Object(
                          {
                            access_user_id: Type.Optional(
                              Type.String({
                                description:
                                  'The user that is allowed to access voicemail messages for the extension.',
                              }),
                            ),
                            delete: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Specifies whether the user has delete permissions. The default is **false**.',
                              }),
                            ),
                            download: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Specifies whether the user has download permissions. The default is **false**.',
                              }),
                            ),
                            shared_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the shared voicemail that the user can access.',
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
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      area_code: Type.Optional(Type.String({ description: 'Area Code of User' })),
                      company_number: Type.Optional(
                        Type.String({
                          description:
                            "The [company number](https://support.zoom.us/hc/en-us/articles/360028553691) can be used by external callers to reach your phone users (by dialing the main company number and the user's extension). It can also be used by phone users as their caller ID when making calls.",
                        }),
                      ),
                      desk_phone: Type.Optional(
                        Type.Object(
                          {
                            keys_positions: Type.Optional(
                              Type.Object({
                                primary_number: Type.Optional(
                                  Type.String({ description: 'Primary number of the user.' }),
                                ),
                              }),
                            ),
                          },
                          {
                            description:
                              'Contains information on phones or devices provisioned for the user.',
                          },
                        ),
                      ),
                      outbound_caller: Type.Optional(
                        Type.Object(
                          {
                            number: Type.Optional(
                              Type.String({ description: 'Outbound calling number' }),
                            ),
                          },
                          { description: 'Outbound Caller Info' },
                        ),
                      ),
                      outbound_caller_ids: Type.Optional(
                        Type.Object({
                          is_default: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether the outbound caller ID is the default or not. If `true`, the outbound caller ID is the default caller ID.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Outbound caller name.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Outbound caller number.' }),
                          ),
                        }),
                      ),
                      voice_mail: Type.Optional(
                        Type.Object(
                          {
                            access_user_id: Type.Optional(
                              Type.String({
                                description:
                                  'The user that is allowed to access voicemail messages for the extension.',
                              }),
                            ),
                            delete: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Specifies whether the user has delete permissions. The default is **false**.',
                              }),
                            ),
                            download: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Specifies whether the user has download permissions. The default is **false**.',
                              }),
                            ),
                            shared_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the shared voicemail that the user can access.',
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
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser Setting object returned.',
        },
        '300': { description: '**Error Code:** `300`<br>\nUser does not belong to this account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's settings",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    describeRoute({
      description:
        'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to define the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**:`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**: <br>\nBusiness or Enterprise Account',
      operationId: 'addUserSetting',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    access_user_id: '12',
                    permission: [{ delete: 'false', download: 'false' }],
                    voice_mail: 'voicemailtest',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    voice_mail: Type.Optional(
                      Type.Object({
                        access_user_id: Type.Optional(
                          Type.String({
                            description:
                              'The user that is allowed to access voicemail messages for the extension.',
                          }),
                        ),
                        delete: Type.Optional(
                          Type.Boolean({
                            description:
                              'Specifies whether the user has delete permissions. The default is **false**.',
                          }),
                        ),
                        download: Type.Optional(
                          Type.Boolean({
                            description:
                              'Specifies whether the user has download permissions. The default is **false**.',
                          }),
                        ),
                        shared_id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the voicemail that the user can access.',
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
                toStandardSchemaV1(
                  Type.Object({
                    voice_mail: Type.Optional(
                      Type.Object({
                        access_user_id: Type.Optional(
                          Type.String({
                            description:
                              'The user that is allowed to access voicemail messages for the extension.',
                          }),
                        ),
                        delete: Type.Optional(
                          Type.Boolean({
                            description:
                              'Specifies whether the user has delete permissions. The default is **false**.',
                          }),
                        ),
                        download: Type.Optional(
                          Type.Boolean({
                            description:
                              'Specifies whether the user has download permissions. The default is **false**.',
                          }),
                        ),
                        shared_id: Type.Optional(
                          Type.String({
                            description:
                              'Unique identifier of the voicemail that the user can access.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code** `201` <br>\nCreated Successfully.',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Response Code:** `400`<br>\nVoicemail option has been disabled.<br>\n\n**Error Code:** `300`<br>\nInvalid user sub setting type.<br>\nVoicemail has already been shared to the user.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Set up shared access',
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), settingType: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          voice_mail: Type.Optional(
            Type.Object(
              {
                access_user_id: Type.Optional(
                  Type.String({
                    description:
                      'Specify the user ID of a user with whom to share voicemail access permissions. ',
                  }),
                ),
                delete: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specifies whether the user has delete permissions. The default is **false**.',
                  }),
                ),
                download: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specifies whether the user has download permissions. The default is **false**.',
                  }),
                ),
              },
              { description: 'Update the voicemail setting.' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          voice_mail: Type.Optional(
            Type.Object(
              {
                access_user_id: Type.Optional(
                  Type.String({
                    description:
                      'Specify the user ID of a user with whom to share voicemail access permissions. ',
                  }),
                ),
                delete: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                download: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: 'Update the voicemail setting.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    describeRoute({
      description:
        'Remove the shared voicemail access settings that were previously assigned to a user. \n\nTo view these settings in your Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: `phone:write:admin`<br><br>\n**Prerequisites**:<br>\n* Business or enterprise Account<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'deleteUserSetting',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nNo Content<br>',
        },
        '400': {
          description:
            '**HTTP Status Codes** `404`<br>\nVoicemail option has been disabled.<br>\n\n**Error Code:** `300`<br>\nInvalid user sub setting type.<br>',
        },
        '404': {
          description:
            '**HTTP Status Codes** `404`<br>\nShared voicemail does not exist:{shared_id}<br>\n\n**Error Code:** `1001`<br>\nUser does not exist: {userId}<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Remove shared access',
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), settingType: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ shared_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    describeRoute({
      description:
        'Phone users can access [shared voicemail inboxes](https://support.zoom.us/hc/en-us/articles/360033863991-Sharing-and-controlling-access-to-a-voicemail-inbox) in the Zoom desktop client, web portal, or provisioned desk phone. Use this API to update the voicemail access permissions of a user.\n\nTo view these settings in the Zoom web portal, navigate to **Admin >Phone System Management> Users & Rooms**. Click the **Users** tab and select **User Settings**. Scroll down to **Voicemail & Call Recordings**.<br>\n\n**Scope**: <br>`phone:write:admin`<br>\n<br>**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n\n**Prerequisites**:<br>\nBusiness or Enterprise Account',
      operationId: 'updateUserSetting',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nNo Content<br>',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description:
            '**HTTP Response Code:** `400`<br>\nVoicemail option has been disabled.<br>\n\n**Error Code:** `300`<br>\nInvalid user setting Type: {settingType}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\nShared voicemail does not exist: {shared_id}.\n\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update shared access',
      tags: ['Phone'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ settingType: Type.String(), userId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          voice_mail: Type.Optional(
            Type.Object(
              {
                access_user_id: Type.Optional(
                  Type.String({
                    description:
                      'Specify the user ID of the user whose voicemail permissions need to be updated.',
                  }),
                ),
                delete: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specify whether the user has delete permissions. The default is **false**.',
                  }),
                ),
                download: Type.Optional(
                  Type.Boolean({
                    description:
                      'Specify whether the user has download permissions. The default is **false**.',
                  }),
                ),
                shared_id: Type.Optional(
                  Type.String({ description: '\nSpecify the ID of the voicemail.' }),
                ),
              },
              { description: 'Update the voicemail setting.' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          voice_mail: Type.Optional(
            Type.Object(
              {
                access_user_id: Type.Optional(
                  Type.String({
                    description:
                      'Specify the user ID of the user whose voicemail permissions need to be updated.',
                  }),
                ),
                delete: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                download: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                shared_id: Type.Optional(
                  Type.String({ description: '\nSpecify the ID of the voicemail.' }),
                ),
              },
              { description: 'Update the voicemail setting.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone/users/:userId/voice_mails',
    describeRoute({
      description:
        "Retrieve a user's Zoom Phone voicemails. \n\n**Scopes:** `phone:read`, `phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisite:**\n1. Business or Enterprise account\n2. A Zoom Phone license",
      operationId: 'phoneUserVoiceMails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 0,
                    page_number: 1,
                    page_size: 30,
                    total_records: 1,
                    voice_mails: [
                      {
                        callee_name: 'somename',
                        callee_number: '34567889',
                        callee_number_type: '2',
                        caller_name: 'ullamconame',
                        caller_number: '12345678',
                        caller_number_type: '1',
                        date_time: '2019-05-19T20:00:00Z',
                        download_url: 'ani_maborumu7labojgde.com',
                        duration: '18:07',
                        id: 'Excepteur',
                        status: 'read',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for the query.' }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of page' }),
                      ),
                      page_size: Type.Optional(Type.Integer({ description: 'Size of each page' })),
                      to: Type.Optional(Type.String({ format: 'date', description: 'End date.' })),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'Total number of records' }),
                      ),
                      voice_mails: Type.Optional(
                        Type.Array(
                          Type.Object({
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller ' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Date the voice mail started' }),
                            ),
                            download_url: Type.Optional(
                              Type.String({ description: 'Download url of attachment' }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Id of voice mail' })),
                            status: Type.Optional(
                              Type.Union([Type.Literal('read'), Type.Literal('unread')], {
                                description:
                                  "Status of the voice mail. Can be either 'read' or 'unread'",
                              }),
                            ),
                          }),
                          { description: 'Voice Mails' },
                        ),
                      ),
                    },
                    { description: 'Phone User Voice Mails' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for the query.' }),
                      ),
                      next_page_token: Type.Optional(
                        Type.String({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      page_count: Type.Optional(
                        Type.Integer({ description: 'Total number of page' }),
                      ),
                      page_size: Type.Optional(Type.Integer({ description: 'Size of each page' })),
                      to: Type.Optional(Type.String({ format: 'date', description: 'End date.' })),
                      total_records: Type.Optional(
                        Type.Integer({ description: 'Total number of records' }),
                      ),
                      voice_mails: Type.Optional(
                        Type.Array(
                          Type.Object({
                            callee_name: Type.Optional(
                              Type.String({ description: 'Contact name of callee' }),
                            ),
                            callee_number: Type.Optional(
                              Type.String({ description: 'Number of callee' }),
                            ),
                            callee_number_type: Type.Optional(
                              Type.String({
                                description: "Type of callee's number. 1 - internal | 2 - external",
                              }),
                            ),
                            caller_name: Type.Optional(
                              Type.String({ description: 'Contact name of caller' }),
                            ),
                            caller_number: Type.Optional(
                              Type.String({ description: 'Number of caller ' }),
                            ),
                            caller_number_type: Type.Optional(
                              Type.String({
                                description: "Type of caller's number. 1 - internal | 2 - external",
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ description: 'Date the voice mail started' }),
                            ),
                            download_url: Type.Optional(
                              Type.String({ description: 'Download url of attachment' }),
                            ),
                            duration: Type.Optional(
                              Type.String({
                                description:
                                  'Duration of the voice mail, formatted as hh:mm:ss, for example: `06:30` for six minutes and thirty seconds.',
                              }),
                            ),
                            id: Type.Optional(Type.String({ description: 'Id of voice mail' })),
                            status: Type.Optional(
                              Type.Union([Type.Literal('read'), Type.Literal('unread')], {
                                description:
                                  "Status of the voice mail. Can be either 'read' or 'unread'",
                              }),
                            ),
                          }),
                          { description: 'Voice Mails' },
                        ),
                      ),
                    },
                    { description: 'Phone User Voice Mails' },
                  ),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nUser object returned.',
        },
        '300': { description: '**Error Code:** 300<br>\nUser does not belong to account.' },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** 1001<br>\nUser does not exist: {userId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get user's voicemails",
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('read'), Type.Literal('unread')], {
              default: 'all',
            }),
          ),
          next_page_token: Type.Optional(Type.String()),
          from: Type.Optional(Type.String({ format: 'date' })),
          to: Type.String({ format: 'date' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    describeRoute({
      description:
        'Delete a [voicemail message](https://support.zoom.us/hc/en-us/articles/360021400211-Managing-voicemail-messages) from a Zoom account.\n\n**Scope:** `phone:write:admin` or `phone:write`\n\n\n**Prerequisite**:\n* The account must have activted Zoom Phone license.\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n\n',
      operationId: 'deleteVoicemail',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content**\n\nVoicemail deleted.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**<br>\n**Error Code:** `124`<br>\nAccount does not exist: {accountId}.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**\n\nVoice mail does not exist: {voicemailId}.\n\n',
        },
      },
      summary: 'Delete a voicemail',
      tags: ['Phone'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ voicemailId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
