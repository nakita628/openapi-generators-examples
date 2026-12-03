import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    sValidator(
      'query',
      z.object({
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        search_key: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip_phones',
    sValidator(
      'json',
      z.object({
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        registration_expire_time: z
          .int()
          .min(1)
          .max(127)
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_email: z
          .email()
          .max(64)
          .meta({
            description:
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          }),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        registration_expire_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(127),
          )
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_email: z
          .email()
          .max(64)
          .meta({
            description:
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          }),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sip_phones/:phoneId', sValidator('param', z.object({ phoneId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sip_phones/:phoneId',
    sValidator('param', z.object({ phoneId: z.string() })),
    sValidator(
      'json',
      z.object({
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        registration_expire_time: z
          .int()
          .min(1)
          .max(127)
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        registration_expire_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(127),
          )
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
