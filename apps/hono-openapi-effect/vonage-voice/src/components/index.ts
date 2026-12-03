import { Effect, Schema } from 'effect'

export const AddressE164Schema = Schema.String.check(
  Schema.isPattern(/\d{7,15}/),
  Schema.makeFilter((input) => [...input].length >= 7, {
    expected: 'a string of at least 7 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 15, {
    expected: 'a string of at most 15 characters',
  }),
)
  .annotate({ description: 'The phone number to connect to', jsonSchemaExamples: ['14155550100'] })
  .annotate({ identifier: 'AddressE164' })

export type AddressE164 = Schema.Schema.Type<typeof AddressE164Schema>

export const AddressSipSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description: 'The SIP URI to connect to',
    jsonSchemaExamples: ['sip:rebekka@sip.example.com'],
  })
  .annotate({ identifier: 'AddressSip' })

export type AddressSip = Schema.Schema.Type<typeof AddressSipSchema>

export const AddressWebsocketSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({ jsonSchemaExamples: ['wss://example.com/socket'] })
  .annotate({ identifier: 'AddressWebsocket' })

export type AddressWebsocket = Schema.Schema.Type<typeof AddressWebsocketSchema>

export const EndpointPhoneFromSchema = Schema.Struct({
  number: AddressE164Schema,
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `phone`',
    jsonSchemaExamples: ['phone'],
  }),
})
  .annotate({ description: 'Connect to a Phone (PSTN) number' })
  .annotate({ identifier: 'EndpointPhoneFrom' })

export type EndpointPhoneFrom = Schema.Schema.Type<typeof EndpointPhoneFromSchema>

export const EndpointPhoneToSchema = Schema.Struct({
  dtmfAnswer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
      jsonSchemaExamples: ['p*123#'],
    }),
  ),
  number: AddressE164Schema,
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `phone`',
    jsonSchemaExamples: ['phone'],
  }),
})
  .annotate({ description: 'Connect to a Phone (PSTN) number' })
  .annotate({ identifier: 'EndpointPhoneTo' })

export type EndpointPhoneTo = Schema.Schema.Type<typeof EndpointPhoneToSchema>

export const EndpointSipSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `sip`',
    jsonSchemaExamples: ['sip'],
  }),
  uri: Schema.optionalKey(AddressSipSchema),
})
  .annotate({ description: 'Connect to a SIP Endpoint' })
  .annotate({ identifier: 'EndpointSip' })

export type EndpointSip = Schema.Schema.Type<typeof EndpointSipSchema>

export const EndpointWebsocketSchema = Schema.Struct({
  'content-type': Schema.Literals(['audio/l16;rate=8000', 'audio/l16;rate=16000']).annotate({
    jsonSchemaExamples: ['audio/l16;rate=16000'],
  }),
  headers: Schema.optionalKey(
    Schema.Struct({
      customer_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is an example header. You can provide any headers you may need',
          jsonSchemaExamples: ['ABC123'],
        }),
      ),
    }).annotate({ description: 'Details of the Websocket you want to connect to' }),
  ),
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `websocket`',
    jsonSchemaExamples: ['websocket'],
  }),
  uri: Schema.optionalKey(AddressWebsocketSchema),
})
  .annotate({ description: 'Connect to a Websocket' })
  .annotate({ identifier: 'EndpointWebsocket' })

export type EndpointWebsocket = Schema.Schema.Type<typeof EndpointWebsocketSchema>

export const EndpointVBCExtensionSchema = Schema.Struct({
  extension: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }),
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `vbc`',
    jsonSchemaExamples: ['vbc'],
  }),
})
  .annotate({ description: 'Connect to a VBC extension' })
  .annotate({ identifier: 'EndpointVBCExtension' })

export type EndpointVBCExtension = Schema.Schema.Type<typeof EndpointVBCExtensionSchema>

export const CreateCallRequestBaseSchema = Schema.Struct({
  event_method: Schema.Literals(['POST', 'GET'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('POST')))
    .annotate({ description: 'The HTTP method used to send event information to `event_url`.' }),
  event_url: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
      jsonSchemaExamples: [['https://example.com/event']],
    }),
  ),
  from: EndpointPhoneFromSchema,
  length_timer: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(7200),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(7200)))
    .annotate({
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
    }),
  machine_detection: Schema.optionalKey(
    Schema.Literals(['continue', 'hangup']).annotate({
      description:
        'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
      jsonSchemaExamples: ['continue'],
    }),
  ),
  random_from_number: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
  }),
  ringing_timer: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(120),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
    .annotate({
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
    }),
  to: Schema.Array(
    Schema.Union([
      EndpointPhoneToSchema,
      EndpointSipSchema,
      EndpointWebsocketSchema,
      EndpointVBCExtensionSchema,
    ]),
  ),
}).annotate({ identifier: 'CreateCallRequestBase' })

export type CreateCallRequestBase = Schema.Schema.Type<typeof CreateCallRequestBaseSchema>

export const CreateCallRequestAnswerUrlSchema = (() => {
  const M0 = Schema.Unknown
  const M1 = Schema.Struct({
    answer_method: Schema.Literals(['POST', 'GET'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('GET')))
      .annotate({ description: 'The HTTP method used to send event information to answer_url.' }),
    answer_url: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
        jsonSchemaExamples: [['https://example.com/answer']],
      }),
    ),
  })
  const M2 = CreateCallRequestBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CreateCallRequestAnswerUrl' })

export type CreateCallRequestAnswerUrl = Schema.Schema.Type<typeof CreateCallRequestAnswerUrlSchema>

export const CreateCallRequestNccoSchema = (() => {
  const M0 = Schema.Unknown
  const M1 = Schema.Struct({
    ncco: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
        jsonSchemaExamples: [[{ action: 'talk', text: 'Hello World' }]],
      }),
    ),
  })
  const M2 = CreateCallRequestBaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CreateCallRequestNcco' })

export type CreateCallRequestNcco = Schema.Schema.Type<typeof CreateCallRequestNccoSchema>

export const ConversationUuidSchema = Schema.String.check(Schema.isUUID())
  .annotate({
    description: 'The unique identifier for the conversation this call leg is part of.',
    jsonSchemaExamples: ['CON-f972836a-550f-45fa-956c-12a2ab5b7d22'],
  })
  .annotate({ identifier: 'conversation_uuid' })

export type ConversationUuid = Schema.Schema.Type<typeof ConversationUuidSchema>

export const DirectionSchema = Schema.Literals(['outbound', 'inbound'])
  .annotate({
    description: 'Possible values are `outbound` or `inbound`',
    jsonSchemaExamples: ['outbound'],
  })
  .annotate({ identifier: 'direction' })

export type Direction = Schema.Schema.Type<typeof DirectionSchema>

export const StatusSchema = Schema.String.annotate({
  description:
    'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
  jsonSchemaExamples: ['completed'],
}).annotate({ identifier: 'status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const UuidSchema = Schema.String.check(Schema.isUUID())
  .annotate({
    description:
      'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
    jsonSchemaExamples: ['63f61863-4a51-4f6b-86e1-46edebcf9356'],
  })
  .annotate({ identifier: 'uuid' })

export type Uuid = Schema.Schema.Type<typeof UuidSchema>

export const CreateCallResponseSchema = Schema.Struct({
  conversation_uuid: Schema.optionalKey(ConversationUuidSchema),
  direction: Schema.optionalKey(DirectionSchema),
  status: Schema.optionalKey(StatusSchema),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'CreateCallResponse' })

export type CreateCallResponse = Schema.Schema.Type<typeof CreateCallResponseSchema>

export const DTMFRequestSchema = Schema.Struct({
  digits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The digits to send', jsonSchemaExamples: [1713] }),
  ),
}).annotate({ identifier: 'DTMFRequest' })

export type DTMFRequest = Schema.Schema.Type<typeof DTMFRequestSchema>

export const DTMFResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the action taken',
      jsonSchemaExamples: ['DTMF sent'],
    }),
  ),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'DTMFResponse' })

export type DTMFResponse = Schema.Schema.Type<typeof DTMFResponseSchema>

export const EndpointAppSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The type of connection. Must be `app`',
    jsonSchemaExamples: ['app'],
  }),
  user: Schema.String.annotate({
    description: 'The username to connect to',
    jsonSchemaExamples: ['jamie'],
  }),
})
  .annotate({ description: 'Connect to an App User' })
  .annotate({ identifier: 'EndpointApp' })

export type EndpointApp = Schema.Schema.Type<typeof EndpointAppSchema>

export const DurationSchema = Schema.String.annotate({
  description:
    'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['60'],
}).annotate({ identifier: 'duration' })

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const EndTimeSchema = Schema.String.annotate({
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['2020-01-01 12:00:00'],
}).annotate({ identifier: 'end_time' })

export type EndTime = Schema.Schema.Type<typeof EndTimeSchema>

export const FromSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['447700900001'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['phone'] })),
})
  .annotate({ description: 'The endpoint you called from. Possible values are the same as `to`.' })
  .annotate({ identifier: 'from' })

export type From = Schema.Schema.Type<typeof FromSchema>

export const NetworkSchema = Schema.String.annotate({
  description:
    'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['65512'],
}).annotate({ identifier: 'network' })

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const PriceSchema = Schema.String.annotate({
  description:
    'The total price charged for this call. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['23.40'],
}).annotate({ identifier: 'price' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const RateSchema = Schema.String.annotate({
  description: 'The price per minute for this call. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['0.39'],
}).annotate({ identifier: 'rate' })

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const StartTimeSchema = Schema.String.annotate({
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  jsonSchemaExamples: ['2020-01-01 12:00:00'],
}).annotate({ identifier: 'start_time' })

export type StartTime = Schema.Schema.Type<typeof StartTimeSchema>

export const ToSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['447700900000'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['phone'] })),
})
  .annotate({ description: 'The single or mixed collection of endpoint types you connected to' })
  .annotate({ identifier: 'to' })

export type To = Schema.Schema.Type<typeof ToSchema>

export const GetCallResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/calls/63f61863-4a51-4f6b-86e1-46edebcf9356'],
            }),
          ),
        }),
      ),
    }),
  ),
  conversation_uuid: Schema.optionalKey(ConversationUuidSchema),
  direction: Schema.optionalKey(DirectionSchema),
  duration: Schema.optionalKey(DurationSchema),
  end_time: Schema.optionalKey(EndTimeSchema),
  from: Schema.optionalKey(FromSchema),
  network: Schema.optionalKey(NetworkSchema),
  price: Schema.optionalKey(PriceSchema),
  rate: Schema.optionalKey(RateSchema),
  start_time: Schema.optionalKey(StartTimeSchema),
  status: Schema.optionalKey(StatusSchema),
  to: Schema.optionalKey(ToSchema),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'GetCallResponse' })

export type GetCallResponse = Schema.Schema.Type<typeof GetCallResponseSchema>

export const GetCallsResponseSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({ calls: Schema.optionalKey(Schema.Array(GetCallResponseSchema)) }).annotate({
      description:
        'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/calls?page_size=10&record_index=20&order=asc'],
            }),
          ),
        }),
      ),
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  record_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
}).annotate({ identifier: 'GetCallsResponse' })

export type GetCallsResponse = Schema.Schema.Type<typeof GetCallsResponseSchema>

export const RequestTransferActionParamSchema = Schema.Literal('transfer')
  .annotate({ description: 'Transfer the call to a new NCCO', jsonSchemaExamples: ['transfer'] })
  .annotate({ identifier: 'RequestTransferActionParam' })

export type RequestTransferActionParam = Schema.Schema.Type<typeof RequestTransferActionParamSchema>

export const StartStreamRequestSchema = Schema.Struct({
  level: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description:
      'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
    jsonSchemaExamples: ['0.4'],
  }),
  loop: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'the number of times to play the file, 0 for infinite' }),
  stream_url: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [['https://example.com/waiting.mp3']],
  }),
}).annotate({ identifier: 'StartStreamRequest' })

export type StartStreamRequest = Schema.Schema.Type<typeof StartStreamRequestSchema>

export const StartStreamResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the action taken',
      jsonSchemaExamples: ['Stream started'],
    }),
  ),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'StartStreamResponse' })

export type StartStreamResponse = Schema.Schema.Type<typeof StartStreamResponseSchema>

export const LanguageSchema = Schema.Literals([
  'ar',
  'ca-ES',
  'cmn-CN',
  'cmn-TW',
  'cs-CZ',
  'cy-GB',
  'da-DK',
  'de-DE',
  'el-GR',
  'en-AU',
  'en-GB',
  'en-GB-WLS',
  'en-IN',
  'en-US',
  'en-ZA',
  'es-ES',
  'es-MX',
  'es-US',
  'eu-ES',
  'fi-FI',
  'fil-PH',
  'fr-CA',
  'fr-FR',
  'he-IL',
  'hi-IN',
  'hu-HU',
  'id-ID',
  'is-IS',
  'it-IT',
  'ja-JP',
  'ko-KR',
  'nb-NO',
  'nl-NL',
  'no-NO',
  'pl-PL',
  'pt-BR',
  'pt-PT',
  'ro-RO',
  'ru-RU',
  'sk-SK',
  'sv-SE',
  'th-TH',
  'tr-TR',
  'uk-UA',
  'vi-VN',
  'yue-CN',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('en-US')))
  .annotate({ description: 'The language to use' })
  .annotate({ identifier: 'language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const StyleSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({ description: 'The vocal style (vocal range, tessitura, and timbre) to use' })
  .annotate({ identifier: 'style' })

export type Style = Schema.Schema.Type<typeof StyleSchema>

export const VoiceNameSchema = Schema.Literals([
  'Aditi',
  'Agnieszka',
  'Alva',
  'Amy',
  'Astrid',
  'Bianca',
  'Brian',
  'Carla',
  'Carmen',
  'Carmit',
  'Catarina',
  'Celine',
  'Cem',
  'Chantal',
  'Chipmunk',
  'Conchita',
  'Cristiano',
  'Damayanti',
  'Dora',
  'Emma',
  'Empar',
  'Enrique',
  'Eric',
  'Ewa',
  'Felipe',
  'Filiz',
  'Geraint',
  'Giorgio',
  'Gwyneth',
  'Hans',
  'Henrik',
  'Ines',
  'Ioana',
  'Iveta',
  'Ivy',
  'Jacek',
  'Jan',
  'Jennifer',
  'Joana',
  'Joanna',
  'Joey',
  'Jordi',
  'Justin',
  'Kanya',
  'Karl',
  'Kendra',
  'Kimberly',
  'Laila',
  'Laura',
  'Lea',
  'Lekha',
  'Liv',
  'Lotte',
  'Lucia',
  'Luciana',
  'Mads',
  'Maged',
  'Maja',
  'Mariska',
  'Marlene',
  'Mathieu',
  'Matthew',
  'Maxim',
  'Mei-Jia',
  'Melina',
  'Mia',
  'Miguel',
  'Miren',
  'Mizuki',
  'Montserrat',
  'Naja',
  'Nicole',
  'Nikos',
  'Nora',
  'Oskar',
  'Penelope',
  'Raveena',
  'Ricardo',
  'Ruben',
  'Russell',
  'Salli',
  'Satu',
  'Seoyeon',
  'Sin-Ji',
  'Sora',
  'Takumi',
  'Tarik',
  'Tatyana',
  'Tessa',
  'Tian-Tian',
  'Vicki',
  'Vitoria',
  'Yelda',
  'Zeina',
  'Zhiyu',
  'Zuzana',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('Kimberly')))
  .annotate({
    description: '<strong>DEPRECATED</strong> The voice & language to use',
    jsonSchemaDeprecated: true,
  })
  .annotate({ identifier: 'voice_name' })

export type VoiceName = Schema.Schema.Type<typeof VoiceNameSchema>

export const StartTalkRequestSchema = Schema.Struct({
  language: Schema.optionalKey(LanguageSchema),
  level: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description:
      'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
    jsonSchemaExamples: ['0.4'],
  }),
  loop: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The number of times to repeat the text the file, 0 for infinite' }),
  premium: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
  }),
  style: Schema.optionalKey(StyleSchema),
  text: Schema.String.annotate({
    description: 'The text to read',
    jsonSchemaExamples: ['Hello. How are you today?'],
  }),
  voice_name: Schema.optionalKey(VoiceNameSchema),
}).annotate({ identifier: 'StartTalkRequest' })

export type StartTalkRequest = Schema.Schema.Type<typeof StartTalkRequestSchema>

export const StartTalkResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the action taken',
      jsonSchemaExamples: ['Talk started'],
    }),
  ),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'StartTalkResponse' })

export type StartTalkResponse = Schema.Schema.Type<typeof StartTalkResponseSchema>

export const StopStreamResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the action taken',
      jsonSchemaExamples: ['Stream stopped'],
    }),
  ),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'StopStreamResponse' })

export type StopStreamResponse = Schema.Schema.Type<typeof StopStreamResponseSchema>

export const StopTalkResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the action taken',
      jsonSchemaExamples: ['Talk stopped'],
    }),
  ),
  uuid: Schema.optionalKey(UuidSchema),
}).annotate({ identifier: 'StopTalkResponse' })

export type StopTalkResponse = Schema.Schema.Type<typeof StopTalkResponseSchema>

export const UpdateCallRequestEarmuffSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literal('earmuff').annotate({
      description: 'Prevent the specified UUID from hearing audio',
      jsonSchemaExamples: ['earmuff'],
    }),
  ),
}).annotate({ identifier: 'UpdateCallRequestEarmuff' })

export type UpdateCallRequestEarmuff = Schema.Schema.Type<typeof UpdateCallRequestEarmuffSchema>

export const UpdateCallRequestHangupSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literal('hangup').annotate({
      description: 'End the call for the specified UUID',
      jsonSchemaExamples: ['hangup'],
    }),
  ),
}).annotate({ identifier: 'UpdateCallRequestHangup' })

export type UpdateCallRequestHangup = Schema.Schema.Type<typeof UpdateCallRequestHangupSchema>

export const UpdateCallRequestMuteSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literal('mute').annotate({
      description: 'Mute the specified UUID',
      jsonSchemaExamples: ['mute'],
    }),
  ),
}).annotate({ identifier: 'UpdateCallRequestMute' })

export type UpdateCallRequestMute = Schema.Schema.Type<typeof UpdateCallRequestMuteSchema>

export const UpdateCallRequestTransferAnswerUrlSchema = Schema.Struct({
  action: RequestTransferActionParamSchema,
  destination: Schema.Struct({
    type: Schema.String.annotate({ description: 'Always `ncco`', jsonSchemaExamples: ['ncco'] }),
    url: Schema.Array(Schema.String).annotate({
      description: 'The URL that Vonage makes a request to. Must return an NCCO.',
      jsonSchemaExamples: [['https://example.com/ncco.json']],
    }),
  }),
}).annotate({ identifier: 'UpdateCallRequestTransferAnswerUrl' })

export type UpdateCallRequestTransferAnswerUrl = Schema.Schema.Type<
  typeof UpdateCallRequestTransferAnswerUrlSchema
>

export const UpdateCallRequestTransferNccoSchema = Schema.Struct({
  action: RequestTransferActionParamSchema,
  destination: Schema.Struct({
    ncco: Schema.Array(Schema.Struct({})).annotate({
      description:
        'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
      jsonSchemaExamples: [[{ action: 'talk', text: 'Hello World' }]],
    }),
    type: Schema.String.annotate({ description: 'Always `ncco`', jsonSchemaExamples: ['ncco'] }),
  }),
}).annotate({ identifier: 'UpdateCallRequestTransferNcco' })

export type UpdateCallRequestTransferNcco = Schema.Schema.Type<
  typeof UpdateCallRequestTransferNccoSchema
>

export const UpdateCallRequestUnearmuffSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literal('unearmuff').annotate({
      description: 'Allow the specified UUID to hear audio',
      jsonSchemaExamples: ['unearmuff'],
    }),
  ),
}).annotate({ identifier: 'UpdateCallRequestUnearmuff' })

export type UpdateCallRequestUnearmuff = Schema.Schema.Type<typeof UpdateCallRequestUnearmuffSchema>

export const UpdateCallRequestUnmuteSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literal('mute').annotate({
      description: 'Unmute the specified UUID',
      jsonSchemaExamples: ['unmute'],
    }),
  ),
}).annotate({ identifier: 'UpdateCallRequestUnmute' })

export type UpdateCallRequestUnmute = Schema.Schema.Type<typeof UpdateCallRequestUnmuteSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
