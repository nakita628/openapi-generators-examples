import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    next_page_token: v.string(),
                    page_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned for the request made.'),
                    ),
                    page_number: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The page number of the current results.'),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned within a single API call.'),
                    ),
                    phones: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            authorization_name: v.pipe(
                              v.string(),
                              v.description(
                                'Authorization name of the user  registered for SIP Phone.',
                              ),
                            ),
                            domain: v.pipe(
                              v.string(),
                              v.description(
                                'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
                              ),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description('Unique Identifier of the SIP Phone.'),
                            ),
                            password: v.pipe(
                              v.string(),
                              v.description(
                                'The password generated for the user in the SIP account.\n',
                              ),
                            ),
                            proxy_server: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            proxy_server2: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            proxy_server3: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            register_server: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            register_server2: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            register_server3: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            registration_expire_time: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
                              ),
                            ),
                            transport_protocol: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            transport_protocol2: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            transport_protocol3: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            user_email: v.pipe(
                              v.pipe(v.string(), v.email()),
                              v.description(
                                'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
                              ),
                            ),
                            user_name: v.pipe(
                              v.string(),
                              v.description(
                                'The phone number associated with the user in the SIP account. ',
                              ),
                            ),
                            voice_mail: v.pipe(
                              v.string(),
                              v.description('The number to dial for checking voicemail.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('SIP phones object.'),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of all the records available across pages.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    next_page_token: v.string(),
                    page_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned for the request made.'),
                    ),
                    page_number: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The page number of the current results.'),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned within a single API call.'),
                    ),
                    phones: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            authorization_name: v.pipe(
                              v.string(),
                              v.description(
                                'Authorization name of the user  registered for SIP Phone.',
                              ),
                            ),
                            domain: v.pipe(
                              v.string(),
                              v.description(
                                'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
                              ),
                            ),
                            id: v.pipe(
                              v.string(),
                              v.description('Unique Identifier of the SIP Phone.'),
                            ),
                            password: v.pipe(
                              v.string(),
                              v.description(
                                'The password generated for the user in the SIP account.\n',
                              ),
                            ),
                            proxy_server: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            proxy_server2: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            proxy_server3: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                              ),
                            ),
                            register_server: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            register_server2: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            register_server3: v.pipe(
                              v.string(),
                              v.description(
                                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                              ),
                            ),
                            registration_expire_time: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
                              ),
                            ),
                            transport_protocol: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            transport_protocol2: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            transport_protocol3: v.pipe(
                              v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
                              v.description(
                                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                              ),
                            ),
                            user_email: v.pipe(
                              v.pipe(v.string(), v.email()),
                              v.description(
                                'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
                              ),
                            ),
                            user_name: v.pipe(
                              v.string(),
                              v.description(
                                'The phone number associated with the user in the SIP account. ',
                              ),
                            ),
                            voice_mail: v.pipe(
                              v.string(),
                              v.description('The number to dial for checking voicemail.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('SIP phones object.'),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of all the records available across pages.'),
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
      v.object({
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
        search_key: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        next_page_token: v.optional(v.string()),
      }),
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
      v.object({
        authorization_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Authorization name of the user  registered for SIP Phone.'),
        ),
        domain: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password generated for the user in the SIP account.'),
        ),
        proxy_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
          ),
        ),
        proxy_server3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
          ),
        ),
        register_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
          ),
        ),
        register_server3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
          ),
        ),
        registration_expire_time: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(127)), 60),
          v.description(
            'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          ),
        ),
        transport_protocol: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol2: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol3: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        user_email: v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(64)),
          v.description(
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          ),
        ),
        user_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The phone number associated with the user in the SIP account.'),
        ),
        voice_mail: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The number to dial for checking voicemail.'),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        authorization_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Authorization name of the user  registered for SIP Phone.'),
        ),
        domain: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password generated for the user in the SIP account.'),
        ),
        proxy_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
          ),
        ),
        proxy_server3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
          ),
        ),
        register_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
          ),
        ),
        register_server3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
          ),
        ),
        registration_expire_time: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 127 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(127),
            ),
            '60',
          ),
          v.description(
            'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          ),
          v.metadata({ default: 60 }),
        ),
        transport_protocol: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol2: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol3: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        user_email: v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(64)),
          v.description(
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          ),
        ),
        user_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The phone number associated with the user in the SIP account.'),
        ),
        voice_mail: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The number to dial for checking voicemail.'),
        ),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({}))) },
            'application/xml': { schema: resolver(v.partial(v.object({}))) },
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
    validator('param', v.object({ phoneId: v.string() })),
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
            'application/json': { schema: resolver(v.partial(v.object({}))) },
            'application/xml': { schema: resolver(v.partial(v.object({}))) },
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
    validator('param', v.object({ phoneId: v.string() })),
    validator(
      'json',
      v.object({
        authorization_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Authorization name of the user  registered for SIP Phone.'),
        ),
        domain: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password generated for the user in the SIP account.'),
        ),
        proxy_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server2: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server3: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        register_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server2: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server3: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        registration_expire_time: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(127)), 60),
          v.description(
            'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          ),
        ),
        transport_protocol: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol2: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol3: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        user_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The phone number associated with the user in the SIP account.'),
        ),
        voice_mail: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The number to dial for checking voicemail.'),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        authorization_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Authorization name of the user  registered for SIP Phone.'),
        ),
        domain: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description(
            'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description('The password generated for the user in the SIP account.'),
        ),
        proxy_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server2: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        proxy_server3: v.pipe(
          v.string(),
          v.description(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          ),
        ),
        register_server: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server2: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        register_server3: v.pipe(
          v.string(),
          v.description(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
        ),
        registration_expire_time: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 127 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(127),
            ),
            '60',
          ),
          v.description(
            'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          ),
          v.metadata({ default: 60 }),
        ),
        transport_protocol: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol2: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        transport_protocol3: v.optional(
          v.pipe(
            v.picklist(['UDP', 'TCP', 'TLS', 'AUTO']),
            v.description(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
          ),
        ),
        user_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('The phone number associated with the user in the SIP account.'),
        ),
        voice_mail: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The number to dial for checking voicemail.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
