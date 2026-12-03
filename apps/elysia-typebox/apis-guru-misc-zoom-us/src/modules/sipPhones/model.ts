import { t, type UnwrapSchema } from 'elysia'

export const SipPhonesModel = {
  listSipPhonesQuery: t.Object({
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    search_key: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_token: t.Optional(t.String()),
  }),
  listSipPhonesResponse200: t.Object({
    next_page_token: t.Optional(t.String()),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the current results.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    phones: t.Optional(
      t.Array(
        t.Object({
          authorization_name: t.Optional(
            t.String({ description: 'Authorization name of the user  registered for SIP Phone.' }),
          ),
          domain: t.Optional(
            t.String({
              description:
                'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the SIP Phone.' })),
          password: t.Optional(
            t.String({ description: 'The password generated for the user in the SIP account.\n' }),
          ),
          proxy_server: t.Optional(
            t.String({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          proxy_server2: t.Optional(
            t.String({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          proxy_server3: t.Optional(
            t.String({
              description:
                'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            }),
          ),
          register_server: t.Optional(
            t.String({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          register_server2: t.Optional(
            t.String({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          register_server3: t.Optional(
            t.String({
              description:
                'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            }),
          ),
          registration_expire_time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
            }),
          ),
          transport_protocol: t.Optional(
            t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
              default: undefined,
            }),
          ),
          transport_protocol2: t.Optional(
            t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
              default: undefined,
            }),
          ),
          transport_protocol3: t.Optional(
            t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
              description:
                'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
              default: undefined,
            }),
          ),
          user_email: t.Optional(
            t.String({
              format: 'email',
              description:
                'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
            }),
          ),
          user_name: t.Optional(
            t.String({
              description: 'The phone number associated with the user in the SIP account. ',
            }),
          ),
          voice_mail: t.Optional(
            t.String({ description: 'The number to dial for checking voicemail.' }),
          ),
        }),
        { description: 'SIP phones object.' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }),
  createSIPPhoneBody: t.Object({
    authorization_name: t.String({
      maxLength: 64,
      description: 'Authorization name of the user  registered for SIP Phone.',
    }),
    domain: t.String({
      maxLength: 64,
      description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
    }),
    password: t.String({ description: 'The password generated for the user in the SIP account.' }),
    proxy_server: t.String({
      description:
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
    }),
    proxy_server2: t.Optional(
      t.String({
        description:
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
      }),
    ),
    proxy_server3: t.Optional(
      t.String({
        description:
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
      }),
    ),
    register_server: t.String({
      description:
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
    }),
    register_server2: t.Optional(
      t.String({
        description:
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      }),
    ),
    register_server3: t.Optional(
      t.String({
        description:
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      }),
    ),
    registration_expire_time: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 127,
        description:
          'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
        default: 60,
      }),
    ),
    transport_protocol: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    transport_protocol2: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    transport_protocol3: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    user_email: t.String({
      format: 'email',
      maxLength: 64,
      description:
        'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
    }),
    user_name: t.String({
      maxLength: 64,
      description: 'The phone number associated with the user in the SIP account.',
    }),
    voice_mail: t.String({
      maxLength: 255,
      description: 'The number to dial for checking voicemail.',
    }),
  }),
  deleteSIPPhoneParams: t.Object({ phoneId: t.String() }),
  deleteSIPPhoneResponse204: t.Object({}),
  updateSIPPhoneParams: t.Object({ phoneId: t.String() }),
  updateSIPPhoneBody: t.Object({
    authorization_name: t.String({
      maxLength: 64,
      description: 'Authorization name of the user  registered for SIP Phone.',
    }),
    domain: t.String({
      maxLength: 64,
      description: 'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
    }),
    password: t.String({ description: 'The password generated for the user in the SIP account.' }),
    proxy_server: t.String({
      description:
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
    }),
    proxy_server2: t.String({
      description:
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
    }),
    proxy_server3: t.String({
      description:
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
    }),
    register_server: t.String({
      description:
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
    }),
    register_server2: t.String({
      description:
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
    }),
    register_server3: t.String({
      description:
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
    }),
    registration_expire_time: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 127,
        description:
          'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
        default: 60,
      }),
    ),
    transport_protocol: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    transport_protocol2: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    transport_protocol3: t.Optional(
      t.UnionEnum(['UDP', 'TCP', 'TLS', 'AUTO'], {
        description:
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        default: undefined,
      }),
    ),
    user_name: t.String({
      maxLength: 64,
      description: 'The phone number associated with the user in the SIP account.',
    }),
    voice_mail: t.String({
      maxLength: 255,
      description: 'The number to dial for checking voicemail.',
    }),
  }),
  updateSIPPhoneResponse204: t.Object({}),
} as const

export type SipPhonesModel = {
  [k in keyof typeof SipPhonesModel]: UnwrapSchema<(typeof SipPhonesModel)[k]>
}
