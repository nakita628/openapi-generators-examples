import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sipPhonesHandler = new Hono()
  .get(
    '/sip_phones',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ phoneId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sip_phones/:phoneId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ phoneId: Schema.String }))),
    sValidator(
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
    sValidator(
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
