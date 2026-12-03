import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .delete('/sip_phones/:phoneId', sValidator('param', v.object({ phoneId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sip_phones/:phoneId',
    sValidator('param', v.object({ phoneId: v.string() })),
    sValidator(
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
    sValidator(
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
