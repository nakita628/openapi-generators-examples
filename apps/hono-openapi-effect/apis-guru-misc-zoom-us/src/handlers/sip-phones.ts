import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    describeRoute({
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to list SIP phones on an account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n',
      operationId: 'listSipPhones',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 1,
                    page_number: 1,
                    page_size: 1,
                    phones: [
                      {
                        authorization_name: 'testname',
                        domain: 'CDC.WEB',
                        id: '123456',
                        password: 'apassword1',
                        proxy_server: '192.168.0.10',
                        proxy_server2: '192.168.0.10',
                        proxy_server3: '192.168.0.10',
                        register_server: '192.168.0.100',
                        register_server2: '192.168.0.100',
                        register_server3: '192.168.0.100',
                        registration_expire_time: 60,
                        transport_protocol: 'UDP',
                        transport_protocol2: 'UDP',
                        transport_protocol3: 'UDP',
                        user_email: 'CfRE2opiq3HokO@someemailtype.com',
                        user_name: '1008',
                        voice_mail: '4000',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(Schema.String),
                    page_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of pages returned for the request made.',
                      }),
                    ),
                    page_number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The page number of the current results.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    phones: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          authorization_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Authorization name of the user  registered for SIP Phone.',
                            }),
                          ),
                          domain: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the SIP Phone.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The password generated for the user in the SIP account.\n',
                            }),
                          ),
                          proxy_server: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          proxy_server2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          proxy_server3: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          register_server: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          register_server2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          register_server3: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          registration_expire_time: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
                            }),
                          ),
                          transport_protocol: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          transport_protocol2: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          transport_protocol3: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          user_email: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({
                              description:
                                'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
                            }),
                          ),
                          user_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The phone number associated with the user in the SIP account. ',
                            }),
                          ),
                          voice_mail: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The number to dial for checking voicemail.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'SIP phones object.' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of all the records available across pages.',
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
                    next_page_token: Schema.optionalKey(Schema.String),
                    page_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of pages returned for the request made.',
                      }),
                    ),
                    page_number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The page number of the current results.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    phones: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          authorization_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Authorization name of the user  registered for SIP Phone.',
                            }),
                          ),
                          domain: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the SIP Phone.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The password generated for the user in the SIP account.\n',
                            }),
                          ),
                          proxy_server: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          proxy_server2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          proxy_server3: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                            }),
                          ),
                          register_server: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          register_server2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          register_server3: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                            }),
                          ),
                          registration_expire_time: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
                            }),
                          ),
                          transport_protocol: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          transport_protocol2: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          transport_protocol3: Schema.optionalKey(
                            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
                              description:
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                            }),
                          ),
                          user_email: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                            ).annotate({
                              description:
                                'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
                            }),
                          ),
                          user_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The phone number associated with the user in the SIP account. ',
                            }),
                          ),
                          voice_mail: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The number to dial for checking voicemail.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'SIP phones object.' }),
                    ),
                    total_records: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of all the records available across pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nSIP Phones listed successfully.\n\n**Error Code:** `200`<br>\nPermission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.',
        },
        '400': { description: '**HTTP Status Code:** `400`<br> Bad Request\n\n' },
      },
      security: [{ OAuth: [] }],
      summary: 'List SIP phones',
      tags: ['SIP Phone'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          search_key: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip_phones',
    describeRoute({
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to enable a user to use SIP phone.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'createSIPPhone',
      responses: {
        '201': { description: '**HTTP Status Code:** `201`<br>\nSIP Phone Created.\n' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `200`<br> Permission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.<br>\n**Error Code:** `300`<br>SIP Phone with the same email already exists.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br> User {userId} not exist or not belong to this account.\n\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Enable SIP phone',
      tags: ['SIP Phone'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Authorization name of the user  registered for SIP Phone.' }),
          domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
          password: Schema.String.annotate({
            description: 'The password generated for the user in the SIP account.',
          }),
          proxy_server: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          proxy_server3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          register_server: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          register_server3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          registration_expire_time: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(127),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
            .annotate({
              description:
                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            }),
          transport_protocol: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol2: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol3: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          user_email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          }),
          user_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The phone number associated with the user in the SIP account.',
          }),
          voice_mail: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The number to dial for checking voicemail.' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Authorization name of the user  registered for SIP Phone.' }),
          domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
          password: Schema.String.annotate({
            description: 'The password generated for the user in the SIP account.',
          }),
          proxy_server: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          proxy_server3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          register_server: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          register_server3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          registration_expire_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(127),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60)))
            .annotate({
              description:
                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            }),
          transport_protocol: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol2: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol3: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          user_email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          }),
          user_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The phone number associated with the user in the SIP account.',
          }),
          voice_mail: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The number to dial for checking voicemail.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip_phones/:phoneId',
    describeRoute({
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to delete a specific SIP phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteSIPPhone',
      responses: {
        '200': {
          description:
            '**Error Code:** `200`<br>Permission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '**HTTP Status Code:** `204`<br>\nSIP Phone deleted.',
        },
        '300': {
          description:
            '**Error Code:** `300`The SIP phone with this phoneId was not found on this account.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete SIP phone',
      tags: ['SIP Phone'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ phoneId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sip_phones/:phoneId',
    describeRoute({
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to update information of a specific SIP Phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateSIPPhone',
      responses: {
        '200': {
          description:
            '**Error Code:** `200`<br>\nPermission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.\n',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '**HTTP Status Code:** `204`<br>\nSIP Phone information updated successfully.\n',
        },
        '300': {
          description:
            '**Error Code:** `300`<br>\n SIP phone not found: phoneId.<br>\n The SIP phone with this phoneId was not found on this account.\n',
        },
        '400': { description: '**HTTP Status Code:** `400`<br>\nBad request.\n\n' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update SIP phone',
      tags: ['SIP Phone'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ phoneId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Authorization name of the user  registered for SIP Phone.' }),
          domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
          password: Schema.String.annotate({
            description: 'The password generated for the user in the SIP account.',
          }),
          proxy_server: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server2: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server3: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          register_server: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server2: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server3: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          registration_expire_time: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(127),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
            .annotate({
              description:
                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            }),
          transport_protocol: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol2: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol3: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          user_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The phone number associated with the user in the SIP account.',
          }),
          voice_mail: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The number to dial for checking voicemail.' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Authorization name of the user  registered for SIP Phone.' }),
          domain: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
          password: Schema.String.annotate({
            description: 'The password generated for the user in the SIP account.',
          }),
          proxy_server: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server2: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          proxy_server3: Schema.String.annotate({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
          register_server: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server2: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          register_server3: Schema.String.annotate({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
          registration_expire_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(127),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60)))
            .annotate({
              description:
                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            }),
          transport_protocol: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol2: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          transport_protocol3: Schema.optionalKey(
            Schema.Literals(['UDP', 'TCP', 'TLS', 'AUTO']).annotate({
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            }),
          ),
          user_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description: 'The phone number associated with the user in the SIP account.',
          }),
          voice_mail: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The number to dial for checking voicemail.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
