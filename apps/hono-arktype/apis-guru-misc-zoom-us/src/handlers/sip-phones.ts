import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    sValidator(
      'query',
      type({
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search_key?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip_phones',
    sValidator(
      'json',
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
    ),
    sValidator(
      'form',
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
        'registration_expire_time?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 127')
          .describe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sip_phones/:phoneId', sValidator('param', type({ phoneId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sip_phones/:phoneId',
    sValidator('param', type({ phoneId: 'string' })),
    sValidator(
      'json',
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
    ),
    sValidator(
      'form',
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
        'registration_expire_time?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 127')
          .describe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
