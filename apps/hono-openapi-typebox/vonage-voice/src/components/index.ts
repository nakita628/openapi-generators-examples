import { Type, type Static } from 'typebox'

export const AddressE164Schema = Type.String({
  ref: 'AddressE164',
  pattern: '\\d{7,15}',
  minLength: 7,
  maxLength: 15,
  description: 'The phone number to connect to',
  examples: ['14155550100'],
})

export type AddressE164 = Static<typeof AddressE164Schema>

export const AddressSipSchema = Type.String({
  ref: 'AddressSip',
  minLength: 1,
  maxLength: 50,
  description: 'The SIP URI to connect to',
  examples: ['sip:rebekka@sip.example.com'],
})

export type AddressSip = Static<typeof AddressSipSchema>

export const AddressWebsocketSchema = Type.String({
  ref: 'AddressWebsocket',
  minLength: 1,
  maxLength: 50,
  examples: ['wss://example.com/socket'],
})

export type AddressWebsocket = Static<typeof AddressWebsocketSchema>

export const EndpointPhoneFromSchema = Type.Object(
  {
    number: AddressE164Schema,
    type: Type.String({
      description: 'The type of connection. Must be `phone`',
      examples: ['phone'],
    }),
  },
  { ref: 'EndpointPhoneFrom', description: 'Connect to a Phone (PSTN) number' },
)

export type EndpointPhoneFrom = Static<typeof EndpointPhoneFromSchema>

export const EndpointPhoneToSchema = Type.Object(
  {
    dtmfAnswer: Type.Optional(
      Type.String({
        description:
          'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
        examples: ['p*123#'],
      }),
    ),
    number: AddressE164Schema,
    type: Type.String({
      description: 'The type of connection. Must be `phone`',
      examples: ['phone'],
    }),
  },
  { ref: 'EndpointPhoneTo', description: 'Connect to a Phone (PSTN) number' },
)

export type EndpointPhoneTo = Static<typeof EndpointPhoneToSchema>

export const EndpointSipSchema = Type.Object(
  {
    type: Type.String({ description: 'The type of connection. Must be `sip`', examples: ['sip'] }),
    uri: Type.Optional(AddressSipSchema),
  },
  { ref: 'EndpointSip', description: 'Connect to a SIP Endpoint' },
)

export type EndpointSip = Static<typeof EndpointSipSchema>

export const EndpointWebsocketSchema = Type.Object(
  {
    'content-type': Type.Union(
      [Type.Literal('audio/l16;rate=8000'), Type.Literal('audio/l16;rate=16000')],
      { examples: ['audio/l16;rate=16000'] },
    ),
    headers: Type.Optional(
      Type.Object(
        {
          customer_id: Type.Optional(
            Type.String({
              description: 'This is an example header. You can provide any headers you may need',
              examples: ['ABC123'],
            }),
          ),
        },
        { description: 'Details of the Websocket you want to connect to' },
      ),
    ),
    type: Type.String({
      description: 'The type of connection. Must be `websocket`',
      examples: ['websocket'],
    }),
    uri: Type.Optional(AddressWebsocketSchema),
  },
  { ref: 'EndpointWebsocket', description: 'Connect to a Websocket' },
)

export type EndpointWebsocket = Static<typeof EndpointWebsocketSchema>

export const EndpointVBCExtensionSchema = Type.Object(
  {
    extension: Type.String({ examples: ['1234'] }),
    type: Type.String({ description: 'The type of connection. Must be `vbc`', examples: ['vbc'] }),
  },
  { ref: 'EndpointVBCExtension', description: 'Connect to a VBC extension' },
)

export type EndpointVBCExtension = Static<typeof EndpointVBCExtensionSchema>

export const CreateCallRequestBaseSchema = Type.Object(
  {
    event_method: Type.Optional(
      Type.Union([Type.Literal('POST'), Type.Literal('GET')], {
        description: 'The HTTP method used to send event information to `event_url`.',
        default: 'POST',
      }),
    ),
    event_url: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        description:
          '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
        examples: [['https://example.com/event']],
      }),
    ),
    from: EndpointPhoneFromSchema,
    length_timer: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 7200,
        description:
          'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
        default: 7200,
      }),
    ),
    machine_detection: Type.Optional(
      Type.Union([Type.Literal('continue'), Type.Literal('hangup')], {
        description:
          'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
        examples: ['continue'],
      }),
    ),
    random_from_number: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
        default: false,
      }),
    ),
    ringing_timer: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 120,
        description:
          'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
        default: 60,
      }),
    ),
    to: Type.Array(
      Type.Union([
        EndpointPhoneToSchema,
        EndpointSipSchema,
        EndpointWebsocketSchema,
        EndpointVBCExtensionSchema,
      ]),
    ),
  },
  { ref: 'CreateCallRequestBase' },
)

export type CreateCallRequestBase = Static<typeof CreateCallRequestBaseSchema>

export const CreateCallRequestAnswerUrlSchema = Type.Intersect(
  [
    Type.Any(),
    Type.Object({
      answer_method: Type.Optional(
        Type.Union([Type.Literal('POST'), Type.Literal('GET')], {
          description: 'The HTTP method used to send event information to answer_url.',
          default: 'GET',
        }),
      ),
      answer_url: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
          examples: [['https://example.com/answer']],
        }),
      ),
    }),
    CreateCallRequestBaseSchema,
  ],
  { ref: 'CreateCallRequestAnswerUrl' },
)

export type CreateCallRequestAnswerUrl = Static<typeof CreateCallRequestAnswerUrlSchema>

export const CreateCallRequestNccoSchema = Type.Intersect(
  [
    Type.Any(),
    Type.Object({
      ncco: Type.Optional(
        Type.Array(Type.Object({}), {
          description:
            'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
          examples: [[{ action: 'talk', text: 'Hello World' }]],
        }),
      ),
    }),
    CreateCallRequestBaseSchema,
  ],
  { ref: 'CreateCallRequestNcco' },
)

export type CreateCallRequestNcco = Static<typeof CreateCallRequestNccoSchema>

export const ConversationUuidSchema = Type.String({
  ref: 'conversation_uuid',
  format: 'uuid',
  description: 'The unique identifier for the conversation this call leg is part of.',
  examples: ['CON-f972836a-550f-45fa-956c-12a2ab5b7d22'],
})

export type ConversationUuid = Static<typeof ConversationUuidSchema>

export const DirectionSchema = Type.Union([Type.Literal('outbound'), Type.Literal('inbound')], {
  ref: 'direction',
  description: 'Possible values are `outbound` or `inbound`',
  examples: ['outbound'],
})

export type Direction = Static<typeof DirectionSchema>

export const StatusSchema = Type.String({
  ref: 'status',
  description:
    'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
  examples: ['completed'],
})

export type Status = Static<typeof StatusSchema>

export const UuidSchema = Type.String({
  ref: 'uuid',
  format: 'uuid',
  description:
    'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
  examples: ['63f61863-4a51-4f6b-86e1-46edebcf9356'],
})

export type Uuid = Static<typeof UuidSchema>

export const CreateCallResponseSchema = Type.Object(
  {
    conversation_uuid: Type.Optional(ConversationUuidSchema),
    direction: Type.Optional(DirectionSchema),
    status: Type.Optional(StatusSchema),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'CreateCallResponse' },
)

export type CreateCallResponse = Static<typeof CreateCallResponseSchema>

export const DTMFRequestSchema = Type.Object(
  { digits: Type.Optional(Type.String({ description: 'The digits to send', examples: [1713] })) },
  { ref: 'DTMFRequest' },
)

export type DTMFRequest = Static<typeof DTMFRequestSchema>

export const DTMFResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Description of the action taken', examples: ['DTMF sent'] }),
    ),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'DTMFResponse' },
)

export type DTMFResponse = Static<typeof DTMFResponseSchema>

export const EndpointAppSchema = Type.Object(
  {
    type: Type.String({ description: 'The type of connection. Must be `app`', examples: ['app'] }),
    user: Type.String({ description: 'The username to connect to', examples: ['jamie'] }),
  },
  { ref: 'EndpointApp', description: 'Connect to an App User' },
)

export type EndpointApp = Static<typeof EndpointAppSchema>

export const DurationSchema = Type.String({
  ref: 'duration',
  description:
    'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
  examples: ['60'],
})

export type Duration = Static<typeof DurationSchema>

export const EndTimeSchema = Type.String({
  ref: 'end_time',
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  examples: ['2020-01-01 12:00:00'],
})

export type EndTime = Static<typeof EndTimeSchema>

export const FromSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ examples: ['447700900001'] })),
    type: Type.Optional(Type.String({ examples: ['phone'] })),
  },
  {
    ref: 'from',
    description: 'The endpoint you called from. Possible values are the same as `to`.',
  },
)

export type From = Static<typeof FromSchema>

export const NetworkSchema = Type.String({
  ref: 'network',
  description:
    'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
  examples: ['65512'],
})

export type Network = Static<typeof NetworkSchema>

export const PriceSchema = Type.String({
  ref: 'price',
  description:
    'The total price charged for this call. This is only sent if `status` is `completed`.',
  examples: ['23.40'],
})

export type Price = Static<typeof PriceSchema>

export const RateSchema = Type.String({
  ref: 'rate',
  description: 'The price per minute for this call. This is only sent if `status` is `completed`.',
  examples: ['0.39'],
})

export type Rate = Static<typeof RateSchema>

export const StartTimeSchema = Type.String({
  ref: 'start_time',
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  examples: ['2020-01-01 12:00:00'],
})

export type StartTime = Static<typeof StartTimeSchema>

export const ToSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ examples: ['447700900000'] })),
    type: Type.Optional(Type.String({ examples: ['phone'] })),
  },
  { ref: 'to', description: 'The single or mixed collection of endpoint types you connected to' },
)

export type To = Static<typeof ToSchema>

export const GetCallResponseSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(
          Type.Object({
            href: Type.Optional(
              Type.String({ examples: ['/calls/63f61863-4a51-4f6b-86e1-46edebcf9356'] }),
            ),
          }),
        ),
      }),
    ),
    conversation_uuid: Type.Optional(ConversationUuidSchema),
    direction: Type.Optional(DirectionSchema),
    duration: Type.Optional(DurationSchema),
    end_time: Type.Optional(EndTimeSchema),
    from: Type.Optional(FromSchema),
    network: Type.Optional(NetworkSchema),
    price: Type.Optional(PriceSchema),
    rate: Type.Optional(RateSchema),
    start_time: Type.Optional(StartTimeSchema),
    status: Type.Optional(StatusSchema),
    to: Type.Optional(ToSchema),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'GetCallResponse' },
)

export type GetCallResponse = Static<typeof GetCallResponseSchema>

export const GetCallsResponseSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object(
        { calls: Type.Optional(Type.Array(GetCallResponseSchema)) },
        {
          description:
            'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
        },
      ),
    ),
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(
          Type.Object({
            href: Type.Optional(
              Type.String({ examples: ['/calls?page_size=10&record_index=20&order=asc'] }),
            ),
          }),
        ),
      }),
    ),
    count: Type.Optional(Type.Integer({ examples: [100] })),
    page_size: Type.Optional(Type.Integer({ examples: [10] })),
    record_index: Type.Optional(Type.Integer({ examples: [0] })),
  },
  { ref: 'GetCallsResponse' },
)

export type GetCallsResponse = Static<typeof GetCallsResponseSchema>

export const RequestTransferActionParamSchema = Type.Literal('transfer', {
  ref: 'RequestTransferActionParam',
  description: 'Transfer the call to a new NCCO',
  examples: ['transfer'],
})

export type RequestTransferActionParam = Static<typeof RequestTransferActionParamSchema>

export const StartStreamRequestSchema = Type.Object(
  {
    level: Type.Optional(
      Type.String({
        description:
          'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
        examples: ['0.4'],
        default: '0',
      }),
    ),
    loop: Type.Optional(
      Type.Integer({
        description: 'the number of times to play the file, 0 for infinite',
        default: 1,
      }),
    ),
    stream_url: Type.Array(Type.String(), { examples: [['https://example.com/waiting.mp3']] }),
  },
  { ref: 'StartStreamRequest' },
)

export type StartStreamRequest = Static<typeof StartStreamRequestSchema>

export const StartStreamResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Description of the action taken', examples: ['Stream started'] }),
    ),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'StartStreamResponse' },
)

export type StartStreamResponse = Static<typeof StartStreamResponseSchema>

export const LanguageSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('ar'),
      Type.Literal('ca-ES'),
      Type.Literal('cmn-CN'),
      Type.Literal('cmn-TW'),
      Type.Literal('cs-CZ'),
      Type.Literal('cy-GB'),
      Type.Literal('da-DK'),
      Type.Literal('de-DE'),
      Type.Literal('el-GR'),
      Type.Literal('en-AU'),
      Type.Literal('en-GB'),
      Type.Literal('en-GB-WLS'),
      Type.Literal('en-IN'),
      Type.Literal('en-US'),
      Type.Literal('en-ZA'),
      Type.Literal('es-ES'),
      Type.Literal('es-MX'),
      Type.Literal('es-US'),
      Type.Literal('eu-ES'),
      Type.Literal('fi-FI'),
      Type.Literal('fil-PH'),
      Type.Literal('fr-CA'),
      Type.Literal('fr-FR'),
      Type.Literal('he-IL'),
      Type.Literal('hi-IN'),
      Type.Literal('hu-HU'),
      Type.Literal('id-ID'),
      Type.Literal('is-IS'),
      Type.Literal('it-IT'),
      Type.Literal('ja-JP'),
      Type.Literal('ko-KR'),
      Type.Literal('nb-NO'),
      Type.Literal('nl-NL'),
      Type.Literal('no-NO'),
      Type.Literal('pl-PL'),
      Type.Literal('pt-BR'),
      Type.Literal('pt-PT'),
      Type.Literal('ro-RO'),
      Type.Literal('ru-RU'),
      Type.Literal('sk-SK'),
      Type.Literal('sv-SE'),
      Type.Literal('th-TH'),
      Type.Literal('tr-TR'),
      Type.Literal('uk-UA'),
      Type.Literal('vi-VN'),
      Type.Literal('yue-CN'),
    ],
    { ref: 'language', description: 'The language to use', default: 'en-US' },
  ),
)

export type Language = Static<typeof LanguageSchema>

export const StyleSchema = Type.Optional(
  Type.Integer({
    ref: 'style',
    description: 'The vocal style (vocal range, tessitura, and timbre) to use',
    default: 0,
  }),
)

export type Style = Static<typeof StyleSchema>

export const VoiceNameSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Aditi'),
      Type.Literal('Agnieszka'),
      Type.Literal('Alva'),
      Type.Literal('Amy'),
      Type.Literal('Astrid'),
      Type.Literal('Bianca'),
      Type.Literal('Brian'),
      Type.Literal('Carla'),
      Type.Literal('Carmen'),
      Type.Literal('Carmit'),
      Type.Literal('Catarina'),
      Type.Literal('Celine'),
      Type.Literal('Cem'),
      Type.Literal('Chantal'),
      Type.Literal('Chipmunk'),
      Type.Literal('Conchita'),
      Type.Literal('Cristiano'),
      Type.Literal('Damayanti'),
      Type.Literal('Dora'),
      Type.Literal('Emma'),
      Type.Literal('Empar'),
      Type.Literal('Enrique'),
      Type.Literal('Eric'),
      Type.Literal('Ewa'),
      Type.Literal('Felipe'),
      Type.Literal('Filiz'),
      Type.Literal('Geraint'),
      Type.Literal('Giorgio'),
      Type.Literal('Gwyneth'),
      Type.Literal('Hans'),
      Type.Literal('Henrik'),
      Type.Literal('Ines'),
      Type.Literal('Ioana'),
      Type.Literal('Iveta'),
      Type.Literal('Ivy'),
      Type.Literal('Jacek'),
      Type.Literal('Jan'),
      Type.Literal('Jennifer'),
      Type.Literal('Joana'),
      Type.Literal('Joanna'),
      Type.Literal('Joey'),
      Type.Literal('Jordi'),
      Type.Literal('Justin'),
      Type.Literal('Kanya'),
      Type.Literal('Karl'),
      Type.Literal('Kendra'),
      Type.Literal('Kimberly'),
      Type.Literal('Laila'),
      Type.Literal('Laura'),
      Type.Literal('Lea'),
      Type.Literal('Lekha'),
      Type.Literal('Liv'),
      Type.Literal('Lotte'),
      Type.Literal('Lucia'),
      Type.Literal('Luciana'),
      Type.Literal('Mads'),
      Type.Literal('Maged'),
      Type.Literal('Maja'),
      Type.Literal('Mariska'),
      Type.Literal('Marlene'),
      Type.Literal('Mathieu'),
      Type.Literal('Matthew'),
      Type.Literal('Maxim'),
      Type.Literal('Mei-Jia'),
      Type.Literal('Melina'),
      Type.Literal('Mia'),
      Type.Literal('Miguel'),
      Type.Literal('Miren'),
      Type.Literal('Mizuki'),
      Type.Literal('Montserrat'),
      Type.Literal('Naja'),
      Type.Literal('Nicole'),
      Type.Literal('Nikos'),
      Type.Literal('Nora'),
      Type.Literal('Oskar'),
      Type.Literal('Penelope'),
      Type.Literal('Raveena'),
      Type.Literal('Ricardo'),
      Type.Literal('Ruben'),
      Type.Literal('Russell'),
      Type.Literal('Salli'),
      Type.Literal('Satu'),
      Type.Literal('Seoyeon'),
      Type.Literal('Sin-Ji'),
      Type.Literal('Sora'),
      Type.Literal('Takumi'),
      Type.Literal('Tarik'),
      Type.Literal('Tatyana'),
      Type.Literal('Tessa'),
      Type.Literal('Tian-Tian'),
      Type.Literal('Vicki'),
      Type.Literal('Vitoria'),
      Type.Literal('Yelda'),
      Type.Literal('Zeina'),
      Type.Literal('Zhiyu'),
      Type.Literal('Zuzana'),
    ],
    {
      ref: 'voice_name',
      description: '<strong>DEPRECATED</strong> The voice & language to use',
      deprecated: true,
      default: 'Kimberly',
    },
  ),
)

export type VoiceName = Static<typeof VoiceNameSchema>

export const StartTalkRequestSchema = Type.Object(
  {
    language: Type.Optional(LanguageSchema),
    level: Type.Optional(
      Type.String({
        description:
          'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
        examples: ['0.4'],
        default: '0',
      }),
    ),
    loop: Type.Optional(
      Type.Integer({
        description: 'The number of times to repeat the text the file, 0 for infinite',
        default: 1,
      }),
    ),
    premium: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
        default: false,
      }),
    ),
    style: Type.Optional(StyleSchema),
    text: Type.String({ description: 'The text to read', examples: ['Hello. How are you today?'] }),
    voice_name: Type.Optional(VoiceNameSchema),
  },
  { ref: 'StartTalkRequest' },
)

export type StartTalkRequest = Static<typeof StartTalkRequestSchema>

export const StartTalkResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Description of the action taken', examples: ['Talk started'] }),
    ),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'StartTalkResponse' },
)

export type StartTalkResponse = Static<typeof StartTalkResponseSchema>

export const StopStreamResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Description of the action taken', examples: ['Stream stopped'] }),
    ),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'StopStreamResponse' },
)

export type StopStreamResponse = Static<typeof StopStreamResponseSchema>

export const StopTalkResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Description of the action taken', examples: ['Talk stopped'] }),
    ),
    uuid: Type.Optional(UuidSchema),
  },
  { ref: 'StopTalkResponse' },
)

export type StopTalkResponse = Static<typeof StopTalkResponseSchema>

export const UpdateCallRequestEarmuffSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Literal('earmuff', {
        description: 'Prevent the specified UUID from hearing audio',
        examples: ['earmuff'],
      }),
    ),
  },
  { ref: 'UpdateCallRequestEarmuff' },
)

export type UpdateCallRequestEarmuff = Static<typeof UpdateCallRequestEarmuffSchema>

export const UpdateCallRequestHangupSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Literal('hangup', {
        description: 'End the call for the specified UUID',
        examples: ['hangup'],
      }),
    ),
  },
  { ref: 'UpdateCallRequestHangup' },
)

export type UpdateCallRequestHangup = Static<typeof UpdateCallRequestHangupSchema>

export const UpdateCallRequestMuteSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Literal('mute', { description: 'Mute the specified UUID', examples: ['mute'] }),
    ),
  },
  { ref: 'UpdateCallRequestMute' },
)

export type UpdateCallRequestMute = Static<typeof UpdateCallRequestMuteSchema>

export const UpdateCallRequestTransferAnswerUrlSchema = Type.Object(
  {
    action: RequestTransferActionParamSchema,
    destination: Type.Object({
      type: Type.String({ description: 'Always `ncco`', examples: ['ncco'] }),
      url: Type.Array(Type.String(), {
        description: 'The URL that Vonage makes a request to. Must return an NCCO.',
        examples: [['https://example.com/ncco.json']],
      }),
    }),
  },
  { ref: 'UpdateCallRequestTransferAnswerUrl' },
)

export type UpdateCallRequestTransferAnswerUrl = Static<
  typeof UpdateCallRequestTransferAnswerUrlSchema
>

export const UpdateCallRequestTransferNccoSchema = Type.Object(
  {
    action: RequestTransferActionParamSchema,
    destination: Type.Object({
      ncco: Type.Array(Type.Object({}), {
        description:
          'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
        examples: [[{ action: 'talk', text: 'Hello World' }]],
      }),
      type: Type.String({ description: 'Always `ncco`', examples: ['ncco'] }),
    }),
  },
  { ref: 'UpdateCallRequestTransferNcco' },
)

export type UpdateCallRequestTransferNcco = Static<typeof UpdateCallRequestTransferNccoSchema>

export const UpdateCallRequestUnearmuffSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Literal('unearmuff', {
        description: 'Allow the specified UUID to hear audio',
        examples: ['unearmuff'],
      }),
    ),
  },
  { ref: 'UpdateCallRequestUnearmuff' },
)

export type UpdateCallRequestUnearmuff = Static<typeof UpdateCallRequestUnearmuffSchema>

export const UpdateCallRequestUnmuteSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Literal('mute', { description: 'Unmute the specified UUID', examples: ['unmute'] }),
    ),
  },
  { ref: 'UpdateCallRequestUnmute' },
)

export type UpdateCallRequestUnmute = Static<typeof UpdateCallRequestUnmuteSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
