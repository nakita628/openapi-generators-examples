import { t } from 'elysia'

export const AddressE164Schema = t.String({
  pattern: '\\d{7,15}',
  minLength: 7,
  maxLength: 15,
  example: '14155550100',
  description: 'The phone number to connect to',
})

export const AddressSipSchema = t.String({
  minLength: 1,
  maxLength: 50,
  example: 'sip:rebekka@sip.example.com',
  description: 'The SIP URI to connect to',
})

export const AddressWebsocketSchema = t.String({
  minLength: 1,
  maxLength: 50,
  example: 'wss://example.com/socket',
})

export const EndpointPhoneFromSchema = t.Object(
  {
    number: AddressE164Schema,
    type: t.String({ example: 'phone', description: 'The type of connection. Must be `phone`' }),
  },
  { description: 'Connect to a Phone (PSTN) number' },
)

export const EndpointPhoneToSchema = t.Object(
  {
    dtmfAnswer: t.Optional(
      t.String({
        example: 'p*123#',
        description:
          'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
      }),
    ),
    number: AddressE164Schema,
    type: t.String({ example: 'phone', description: 'The type of connection. Must be `phone`' }),
  },
  { description: 'Connect to a Phone (PSTN) number' },
)

export const EndpointSipSchema = t.Object(
  {
    type: t.String({ example: 'sip', description: 'The type of connection. Must be `sip`' }),
    uri: t.Optional(AddressSipSchema),
  },
  { description: 'Connect to a SIP Endpoint' },
)

export const EndpointWebsocketSchema = t.Object(
  {
    'content-type': t.UnionEnum(['audio/l16;rate=8000', 'audio/l16;rate=16000'], {
      example: 'audio/l16;rate=16000',
      default: undefined,
    }),
    headers: t.Optional(
      t.Object(
        {
          customer_id: t.Optional(
            t.String({
              example: 'ABC123',
              description: 'This is an example header. You can provide any headers you may need',
            }),
          ),
        },
        { description: 'Details of the Websocket you want to connect to' },
      ),
    ),
    type: t.String({
      example: 'websocket',
      description: 'The type of connection. Must be `websocket`',
    }),
    uri: t.Optional(AddressWebsocketSchema),
  },
  { description: 'Connect to a Websocket' },
)

export const EndpointVBCExtensionSchema = t.Object(
  {
    extension: t.String({ example: '1234' }),
    type: t.String({ example: 'vbc', description: 'The type of connection. Must be `vbc`' }),
  },
  { description: 'Connect to a VBC extension' },
)

export const CreateCallRequestBaseSchema = t.Object({
  event_method: t.Optional(
    t.UnionEnum(['POST', 'GET'], {
      description: 'The HTTP method used to send event information to `event_url`.',
      default: 'POST',
    }),
  ),
  event_url: t.Optional(
    t.Array(t.String({ format: 'uri' }), {
      example: ['https://example.com/event'],
      description:
        '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
    }),
  ),
  from: EndpointPhoneFromSchema,
  length_timer: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 7200,
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
      default: 7200,
    }),
  ),
  machine_detection: t.Optional(
    t.UnionEnum(['continue', 'hangup'], {
      example: 'continue',
      description:
        'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
      default: undefined,
    }),
  ),
  random_from_number: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
      default: false,
    }),
  ),
  ringing_timer: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 120,
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
      default: 60,
    }),
  ),
  to: t.Array(
    t.Union([
      EndpointPhoneToSchema,
      EndpointSipSchema,
      EndpointWebsocketSchema,
      EndpointVBCExtensionSchema,
    ]),
  ),
})

export const CreateCallRequestAnswerUrlSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    answer_method: t.Optional(
      t.UnionEnum(['POST', 'GET'], {
        description: 'The HTTP method used to send event information to answer_url.',
        default: 'GET',
      }),
    ),
    answer_url: t.Optional(
      t.Array(t.String(), {
        example: ['https://example.com/answer'],
        description:
          'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
      }),
    ),
  }),
  CreateCallRequestBaseSchema,
])

export const CreateCallRequestNccoSchema = t.Intersect([
  t.Unknown(),
  t.Object({
    ncco: t.Optional(
      t.Array(t.Object({}), {
        example: [{ action: 'talk', text: 'Hello World' }],
        description:
          'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
      }),
    ),
  }),
  CreateCallRequestBaseSchema,
])

export const ConversationUuidSchema = t.String({
  format: 'uuid',
  example: 'CON-f972836a-550f-45fa-956c-12a2ab5b7d22',
  title: 'The UUID of the Conversation',
  description: 'The unique identifier for the conversation this call leg is part of.',
})

export const DirectionSchema = t.UnionEnum(['outbound', 'inbound'], {
  example: 'outbound',
  description: 'Possible values are `outbound` or `inbound`',
  default: undefined,
})

export const StatusSchema = t.String({
  example: 'completed',
  title: 'The State of the call',
  description:
    'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
})

export const UuidSchema = t.String({
  format: 'uuid',
  example: '63f61863-4a51-4f6b-86e1-46edebcf9356',
  title: 'The UUID of the Call Leg',
  description:
    'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
})

export const CreateCallResponseSchema = t.Object({
  conversation_uuid: t.Optional(ConversationUuidSchema),
  direction: t.Optional(DirectionSchema),
  status: t.Optional(StatusSchema),
  uuid: t.Optional(UuidSchema),
})

export const DTMFRequestSchema = t.Object({
  digits: t.Optional(t.String({ example: 1713, description: 'The digits to send' })),
})

export const DTMFResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'DTMF sent', description: 'Description of the action taken' }),
  ),
  uuid: t.Optional(UuidSchema),
})

export const EndpointAppSchema = t.Object(
  {
    type: t.String({ example: 'app', description: 'The type of connection. Must be `app`' }),
    user: t.String({ example: 'jamie', description: 'The username to connect to' }),
  },
  { description: 'Connect to an App User' },
)

export const DurationSchema = t.String({
  example: '60',
  title: 'The Duration of the call ',
  description:
    'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
})

export const EndTimeSchema = t.String({
  example: '2020-01-01 12:00:00',
  title: 'The End Time of the call ',
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
})

export const FromSchema = t.Object(
  {
    number: t.Optional(
      t.String({ example: '447700900001', title: 'The number that made the call' }),
    ),
    type: t.Optional(
      t.String({ example: 'phone', title: 'The type of Endpoint that made the call' }),
    ),
  },
  { description: 'The endpoint you called from. Possible values are the same as `to`.' },
)

export const NetworkSchema = t.String({
  example: '65512',
  title: 'The Network ID of the destination ',
  description:
    'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
})

export const PriceSchema = t.String({
  example: '23.40',
  title: 'The total price of the call ',
  description:
    'The total price charged for this call. This is only sent if `status` is `completed`.',
})

export const RateSchema = t.String({
  example: '0.39',
  title: 'The Price per minute of the called destination',
  description: 'The price per minute for this call. This is only sent if `status` is `completed`.',
})

export const StartTimeSchema = t.String({
  example: '2020-01-01 12:00:00',
  title: 'The Start Time of the call ',
  description:
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
})

export const ToSchema = t.Object(
  {
    number: t.Optional(
      t.String({ example: '447700900000', title: 'The number of the endpoint called' }),
    ),
    type: t.Optional(t.String({ example: 'phone', title: 'The Type of Endpoint Called' })),
  },
  { description: 'The single or mixed collection of endpoint types you connected to' },
)

export const GetCallResponseSchema = t.Object({
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example: '/calls/63f61863-4a51-4f6b-86e1-46edebcf9356',
              title: 'Link to the Call Object',
            }),
          ),
        }),
      ),
    }),
  ),
  conversation_uuid: t.Optional(ConversationUuidSchema),
  direction: t.Optional(DirectionSchema),
  duration: t.Optional(DurationSchema),
  end_time: t.Optional(EndTimeSchema),
  from: t.Optional(FromSchema),
  network: t.Optional(NetworkSchema),
  price: t.Optional(PriceSchema),
  rate: t.Optional(RateSchema),
  start_time: t.Optional(StartTimeSchema),
  status: t.Optional(StatusSchema),
  to: t.Optional(ToSchema),
  uuid: t.Optional(UuidSchema),
})

export const GetCallsResponseSchema = t.Object({
  _embedded: t.Optional(
    t.Object(
      { calls: t.Optional(t.Array(GetCallResponseSchema)) },
      {
        description:
          'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
      },
    ),
  ),
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example: '/calls?page_size=10&record_index=20&order=asc',
              title: 'Link to the object',
            }),
          ),
        }),
      ),
    }),
  ),
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      title: 'The total number of records returned by your request.',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      title: 'The amount of records returned in this response.',
    }),
  ),
  record_index: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      title: 'The `record_index` used in your request.',
    }),
  ),
})

export const RequestTransferActionParamSchema = t.Literal('transfer', {
  example: 'transfer',
  description: 'Transfer the call to a new NCCO',
})

export const StartStreamRequestSchema = t.Object({
  level: t.Optional(
    t.String({
      example: '0.4',
      description:
        'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
      default: '0',
    }),
  ),
  loop: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the number of times to play the file, 0 for infinite',
      default: 1,
    }),
  ),
  stream_url: t.Array(t.String(), { example: ['https://example.com/waiting.mp3'] }),
})

export const StartStreamResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Stream started', description: 'Description of the action taken' }),
  ),
  uuid: t.Optional(UuidSchema),
})

export const LanguageSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The language to use', default: 'en-US' },
)

export const StyleSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The vocal style (vocal range, tessitura, and timbre) to use',
  default: 0,
})

export const VoiceNameSchema = t.UnionEnum(
  [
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
  ],
  {
    description: '<strong>DEPRECATED</strong> The voice & language to use',
    default: 'Kimberly',
    deprecated: true,
  },
)

export const StartTalkRequestSchema = t.Object({
  language: t.Optional(LanguageSchema),
  level: t.Optional(
    t.String({
      example: '0.4',
      description:
        'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
      default: '0',
    }),
  ),
  loop: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of times to repeat the text the file, 0 for infinite',
      default: 1,
    }),
  ),
  premium: t.Optional(
    t.Boolean({
      description:
        'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
      default: false,
    }),
  ),
  style: t.Optional(StyleSchema),
  text: t.String({ example: 'Hello. How are you today?', description: 'The text to read' }),
  voice_name: t.Optional(VoiceNameSchema),
})

export const StartTalkResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Talk started', description: 'Description of the action taken' }),
  ),
  uuid: t.Optional(UuidSchema),
})

export const StopStreamResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Stream stopped', description: 'Description of the action taken' }),
  ),
  uuid: t.Optional(UuidSchema),
})

export const StopTalkResponseSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Talk stopped', description: 'Description of the action taken' }),
  ),
  uuid: t.Optional(UuidSchema),
})

export const UpdateCallRequestEarmuffSchema = t.Object(
  {
    action: t.Optional(
      t.Literal('earmuff', {
        example: 'earmuff',
        description: 'Prevent the specified UUID from hearing audio',
      }),
    ),
  },
  { title: 'Earmuff' },
)

export const UpdateCallRequestHangupSchema = t.Object(
  {
    action: t.Optional(
      t.Literal('hangup', {
        example: 'hangup',
        description: 'End the call for the specified UUID',
      }),
    ),
  },
  { title: 'Hangup' },
)

export const UpdateCallRequestMuteSchema = t.Object(
  {
    action: t.Optional(
      t.Literal('mute', { example: 'mute', description: 'Mute the specified UUID' }),
    ),
  },
  { title: 'Mute' },
)

export const UpdateCallRequestTransferAnswerUrlSchema = t.Object(
  {
    action: RequestTransferActionParamSchema,
    destination: t.Object({
      type: t.String({ example: 'ncco', description: 'Always `ncco`' }),
      url: t.Array(t.String(), {
        example: ['https://example.com/ncco.json'],
        description: 'The URL that Vonage makes a request to. Must return an NCCO.',
      }),
    }),
  },
  { title: 'Transfer with Answer URL' },
)

export const UpdateCallRequestTransferNccoSchema = t.Object(
  {
    action: RequestTransferActionParamSchema,
    destination: t.Object({
      ncco: t.Array(t.Object({}), {
        example: [{ action: 'talk', text: 'Hello World' }],
        description:
          'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
      }),
      type: t.String({ example: 'ncco', description: 'Always `ncco`' }),
    }),
  },
  { title: 'Transfer with NCCO' },
)

export const UpdateCallRequestUnearmuffSchema = t.Object(
  {
    action: t.Optional(
      t.Literal('unearmuff', {
        example: 'unearmuff',
        description: 'Allow the specified UUID to hear audio',
      }),
    ),
  },
  { title: 'Unearmuff' },
)

export const UpdateCallRequestUnmuteSchema = t.Object(
  {
    action: t.Optional(
      t.Literal('mute', { example: 'unmute', description: 'Unmute the specified UUID' }),
    ),
  },
  { title: 'Unmute' },
)
