import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sipPhonesRouter = t.router({
  getSipPhones: t.procedure
    .input(
      type({
        'page_number?': 'number.integer',
        'search_key?': 'string',
        'page_size?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'next_page_token?': 'string',
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_number?': type('number.integer').describe('The page number of the current results.'),
        'page_size?': type('number.integer').describe(
          'The number of records returned within a single API call.',
        ),
        'phones?': type(
          type({
            'authorization_name?': type('string').describe(
              'Authorization name of the user  registered for SIP Phone.',
            ),
            'domain?': type('string').describe(
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
            ),
            'id?': type('string').describe('Unique Identifier of the SIP Phone.'),
            'password?': type('string').describe(
              'The password generated for the user in the SIP account.\n',
            ),
            'proxy_server?': type('string').describe(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
            'proxy_server2?': type('string').describe(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
            'proxy_server3?': type('string').describe(
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
            ),
            'register_server?': type('string').describe(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
            'register_server2?': type('string').describe(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
            'register_server3?': type('string').describe(
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
            ),
            'registration_expire_time?': type('number.integer').describe(
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
            ),
            'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
            'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
            'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
            ),
            'user_email?': type('string.email').describe(
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
            ),
            'user_name?': type('string').describe(
              'The phone number associated with the user in the SIP account. ',
            ),
            'voice_mail?': type('string').describe('The number to dial for checking voicemail.'),
          }),
        )
          .array()
          .describe('SIP phones object.'),
        'total_records?': type('number.integer').describe(
          'The total number of all the records available across pages.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipPhones: t.procedure
    .input(
      type({
        authorization_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Authorization name of the user  registered for SIP Phone.'),
        domain: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name or IP address of your provider’s SIP domain. (example: CDC.WEB).'),
        password: type('string').describe(
          'The password generated for the user in the SIP account.',
        ),
        proxy_server: type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        ),
        'proxy_server2?': type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
        ),
        'proxy_server3?': type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
        ),
        register_server: type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        'register_server2?': type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        'register_server3?': type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        'registration_expire_time?': type('number.integer >= 1 & number.integer <= 127').describe(
          'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
        ),
        'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        user_email: type('string.email')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          ),
        user_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The phone number associated with the user in the SIP account.'),
        voice_mail: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The number to dial for checking voicemail.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipPhonesPhoneId: t.procedure
    .input(type({ phoneId: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSipPhonesPhoneId: t.procedure
    .input(
      type({
        phoneId: 'string',
        authorization_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Authorization name of the user  registered for SIP Phone.'),
        domain: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name or IP address of your provider’s SIP domain. (example: CDC.WEB).'),
        password: type('string').describe(
          'The password generated for the user in the SIP account.',
        ),
        proxy_server: type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        ),
        proxy_server2: type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        ),
        proxy_server3: type('string').describe(
          'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
        ),
        register_server: type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        register_server2: type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        register_server3: type('string').describe(
          'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
        ),
        'registration_expire_time?': type('number.integer >= 1 & number.integer <= 127').describe(
          'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
        ),
        'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
          'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
        ),
        user_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The phone number associated with the user in the SIP account.'),
        voice_mail: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The number to dial for checking voicemail.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
