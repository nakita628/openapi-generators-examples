import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    tbValidator(
      'query',
      Type.Object({
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search_key: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip_phones',
    tbValidator(
      'json',
      Type.Object({
        authorization_name: Type.String({
          maxLength: 64,
          description: 'Authorization name of the user  registered for SIP Phone.',
        }),
        domain: Type.String({
          maxLength: 64,
          description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
        }),
        password: Type.String({
          description: 'The password generated for the user in the SIP account.',
        }),
        proxy_server: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server2: Type.Optional(
          Type.String({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          }),
        ),
        proxy_server3: Type.Optional(
          Type.String({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          }),
        ),
        register_server: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server2: Type.Optional(
          Type.String({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        ),
        register_server3: Type.Optional(
          Type.String({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        ),
        registration_expire_time: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 127,
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            default: 60,
          }),
        ),
        transport_protocol: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol2: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol3: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        user_email: Type.String({
          format: 'email',
          maxLength: 64,
          description:
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
        }),
        user_name: Type.String({
          maxLength: 64,
          description: 'The phone number associated with the user in the SIP account.',
        }),
        voice_mail: Type.String({
          maxLength: 255,
          description: 'The number to dial for checking voicemail.',
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        authorization_name: Type.String({
          maxLength: 64,
          description: 'Authorization name of the user  registered for SIP Phone.',
        }),
        domain: Type.String({
          maxLength: 64,
          description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
        }),
        password: Type.String({
          description: 'The password generated for the user in the SIP account.',
        }),
        proxy_server: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server2: Type.Optional(
          Type.String({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          }),
        ),
        proxy_server3: Type.Optional(
          Type.String({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          }),
        ),
        register_server: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server2: Type.Optional(
          Type.String({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        ),
        register_server3: Type.Optional(
          Type.String({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        ),
        registration_expire_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 127,
              () => 'must be <= 127',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        transport_protocol: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol2: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol3: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        user_email: Type.String({
          format: 'email',
          maxLength: 64,
          description:
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
        }),
        user_name: Type.String({
          maxLength: 64,
          description: 'The phone number associated with the user in the SIP account.',
        }),
        voice_mail: Type.String({
          maxLength: 255,
          description: 'The number to dial for checking voicemail.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip_phones/:phoneId',
    tbValidator('param', Type.Object({ phoneId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sip_phones/:phoneId',
    tbValidator('param', Type.Object({ phoneId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        authorization_name: Type.String({
          maxLength: 64,
          description: 'Authorization name of the user  registered for SIP Phone.',
        }),
        domain: Type.String({
          maxLength: 64,
          description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
        }),
        password: Type.String({
          description: 'The password generated for the user in the SIP account.',
        }),
        proxy_server: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server2: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server3: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        register_server: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server2: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server3: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        registration_expire_time: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 127,
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
            default: 60,
          }),
        ),
        transport_protocol: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol2: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol3: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        user_name: Type.String({
          maxLength: 64,
          description: 'The phone number associated with the user in the SIP account.',
        }),
        voice_mail: Type.String({
          maxLength: 255,
          description: 'The number to dial for checking voicemail.',
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        authorization_name: Type.String({
          maxLength: 64,
          description: 'Authorization name of the user  registered for SIP Phone.',
        }),
        domain: Type.String({
          maxLength: 64,
          description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
        }),
        password: Type.String({
          description: 'The password generated for the user in the SIP account.',
        }),
        proxy_server: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server2: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        proxy_server3: Type.String({
          description:
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        }),
        register_server: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server2: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        register_server3: Type.String({
          description:
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        }),
        registration_expire_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 127,
              () => 'must be <= 127',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        transport_protocol: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol2: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        transport_protocol3: Type.Optional(
          Type.Union(
            [Type.Literal('UDP'), Type.Literal('TCP'), Type.Literal('TLS'), Type.Literal('AUTO')],
            {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            },
          ),
        ),
        user_name: Type.String({
          maxLength: 64,
          description: 'The phone number associated with the user in the SIP account.',
        }),
        voice_mail: Type.String({
          maxLength: 255,
          description: 'The number to dial for checking voicemail.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
