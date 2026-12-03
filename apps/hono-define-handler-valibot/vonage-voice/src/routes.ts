import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressE164Schema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
  v.description('The phone number to connect to'),
  v.metadata({ examples: ['14155550100'] }),
)

export type AddressE164 = v.InferOutput<typeof AddressE164Schema>

export const AddressSipSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.description('The SIP URI to connect to'),
  v.metadata({ examples: ['sip:rebekka@sip.example.com'] }),
)

export type AddressSip = v.InferOutput<typeof AddressSipSchema>

export const AddressWebsocketSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ examples: ['wss://example.com/socket'] }),
)

export type AddressWebsocket = v.InferOutput<typeof AddressWebsocketSchema>

export const EndpointPhoneFromSchema = v.pipe(
  v.object({
    number: AddressE164Schema,
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `phone`'),
      v.metadata({ examples: ['phone'] }),
    ),
  }),
  v.description('Connect to a Phone (PSTN) number'),
)

export type EndpointPhoneFrom = v.InferOutput<typeof EndpointPhoneFromSchema>

export const EndpointPhoneToSchema = v.pipe(
  v.object({
    dtmfAnswer: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
        ),
        v.metadata({ examples: ['p*123#'] }),
      ),
    ),
    number: AddressE164Schema,
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `phone`'),
      v.metadata({ examples: ['phone'] }),
    ),
  }),
  v.description('Connect to a Phone (PSTN) number'),
)

export type EndpointPhoneTo = v.InferOutput<typeof EndpointPhoneToSchema>

export const EndpointSipSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `sip`'),
      v.metadata({ examples: ['sip'] }),
    ),
    uri: v.optional(AddressSipSchema),
  }),
  v.description('Connect to a SIP Endpoint'),
)

export type EndpointSip = v.InferOutput<typeof EndpointSipSchema>

export const EndpointWebsocketSchema = v.pipe(
  v.object({
    'content-type': v.pipe(
      v.picklist(['audio/l16;rate=8000', 'audio/l16;rate=16000']),
      v.metadata({ examples: ['audio/l16;rate=16000'] }),
    ),
    headers: v.optional(
      v.pipe(
        v.partial(
          v.object({
            customer_id: v.pipe(
              v.string(),
              v.description('This is an example header. You can provide any headers you may need'),
              v.metadata({ examples: ['ABC123'] }),
            ),
          }),
        ),
        v.description('Details of the Websocket you want to connect to'),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `websocket`'),
      v.metadata({ examples: ['websocket'] }),
    ),
    uri: v.optional(AddressWebsocketSchema),
  }),
  v.description('Connect to a Websocket'),
)

export type EndpointWebsocket = v.InferOutput<typeof EndpointWebsocketSchema>

export const EndpointVBCExtensionSchema = v.pipe(
  v.object({
    extension: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `vbc`'),
      v.metadata({ examples: ['vbc'] }),
    ),
  }),
  v.description('Connect to a VBC extension'),
)

export type EndpointVBCExtension = v.InferOutput<typeof EndpointVBCExtensionSchema>

export const CreateCallRequestBaseSchema = v.object({
  event_method: v.pipe(
    v.optional(v.picklist(['POST', 'GET']), 'POST'),
    v.description('The HTTP method used to send event information to `event_url`.'),
  ),
  event_url: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.url())),
      v.description(
        '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
      ),
      v.metadata({ examples: [['https://example.com/event']] }),
    ),
  ),
  from: EndpointPhoneFromSchema,
  length_timer: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7200)), 7200),
    v.description(
      'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
    ),
  ),
  machine_detection: v.optional(
    v.pipe(
      v.picklist(['continue', 'hangup']),
      v.description(
        'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
      ),
      v.metadata({ examples: ['continue'] }),
    ),
  ),
  random_from_number: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
    ),
  ),
  ringing_timer: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 60),
    v.description(
      'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
    ),
  ),
  to: v.array(
    v.union([
      EndpointPhoneToSchema,
      EndpointSipSchema,
      EndpointWebsocketSchema,
      EndpointVBCExtensionSchema,
    ]),
  ),
})

export type CreateCallRequestBase = v.InferOutput<typeof CreateCallRequestBaseSchema>

export const CreateCallRequestAnswerUrlSchema = v.intersect([
  v.any(),
  v.object({
    answer_method: v.pipe(
      v.optional(v.picklist(['POST', 'GET']), 'GET'),
      v.description('The HTTP method used to send event information to answer_url.'),
    ),
    answer_url: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
        ),
        v.metadata({ examples: [['https://example.com/answer']] }),
      ),
    ),
  }),
  CreateCallRequestBaseSchema,
])

export type CreateCallRequestAnswerUrl = v.InferOutput<typeof CreateCallRequestAnswerUrlSchema>

export const CreateCallRequestNccoSchema = v.intersect([
  v.any(),
  v.partial(
    v.object({
      ncco: v.pipe(
        v.array(v.object({})),
        v.description(
          'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
        ),
        v.metadata({ examples: [[{ action: 'talk', text: 'Hello World' }]] }),
      ),
    }),
  ),
  CreateCallRequestBaseSchema,
])

export type CreateCallRequestNcco = v.InferOutput<typeof CreateCallRequestNccoSchema>

export const ConversationUuidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The unique identifier for the conversation this call leg is part of.'),
  v.metadata({ examples: ['CON-f972836a-550f-45fa-956c-12a2ab5b7d22'] }),
)

export type ConversationUuid = v.InferOutput<typeof ConversationUuidSchema>

export const DirectionSchema = v.pipe(
  v.picklist(['outbound', 'inbound']),
  v.description('Possible values are `outbound` or `inbound`'),
  v.metadata({ examples: ['outbound'] }),
)

export type Direction = v.InferOutput<typeof DirectionSchema>

export const StatusSchema = v.pipe(
  v.string(),
  v.description(
    'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
  ),
  v.metadata({ examples: ['completed'] }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const UuidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description(
    'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
  ),
  v.metadata({ examples: ['63f61863-4a51-4f6b-86e1-46edebcf9356'] }),
)

export type Uuid = v.InferOutput<typeof UuidSchema>

export const CreateCallResponseSchema = v.partial(
  v.object({
    conversation_uuid: ConversationUuidSchema,
    direction: DirectionSchema,
    status: StatusSchema,
    uuid: UuidSchema,
  }),
)

export type CreateCallResponse = v.InferOutput<typeof CreateCallResponseSchema>

export const DTMFRequestSchema = v.partial(
  v.object({
    digits: v.pipe(
      v.string(),
      v.description('The digits to send'),
      v.metadata({ examples: [1713] }),
    ),
  }),
)

export type DTMFRequest = v.InferOutput<typeof DTMFRequestSchema>

export const DTMFResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Description of the action taken'),
      v.metadata({ examples: ['DTMF sent'] }),
    ),
    uuid: UuidSchema,
  }),
)

export type DTMFResponse = v.InferOutput<typeof DTMFResponseSchema>

export const EndpointAppSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of connection. Must be `app`'),
      v.metadata({ examples: ['app'] }),
    ),
    user: v.pipe(
      v.string(),
      v.description('The username to connect to'),
      v.metadata({ examples: ['jamie'] }),
    ),
  }),
  v.description('Connect to an App User'),
)

export type EndpointApp = v.InferOutput<typeof EndpointAppSchema>

export const DurationSchema = v.pipe(
  v.string(),
  v.description(
    'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['60'] }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.description(
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['2020-01-01 12:00:00'] }),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const FromSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(v.string(), v.metadata({ examples: ['447700900001'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['phone'] })),
    }),
  ),
  v.description('The endpoint you called from. Possible values are the same as `to`.'),
)

export type From = v.InferOutput<typeof FromSchema>

export const NetworkSchema = v.pipe(
  v.string(),
  v.description(
    'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['65512'] }),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const PriceSchema = v.pipe(
  v.string(),
  v.description(
    'The total price charged for this call. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['23.40'] }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const RateSchema = v.pipe(
  v.string(),
  v.description(
    'The price per minute for this call. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['0.39'] }),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.description(
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  ),
  v.metadata({ examples: ['2020-01-01 12:00:00'] }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const ToSchema = v.pipe(
  v.partial(
    v.object({
      number: v.pipe(v.string(), v.metadata({ examples: ['447700900000'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['phone'] })),
    }),
  ),
  v.description('The single or mixed collection of endpoint types you connected to'),
)

export type To = v.InferOutput<typeof ToSchema>

export const GetCallResponseSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({ examples: ['/calls/63f61863-4a51-4f6b-86e1-46edebcf9356'] }),
            ),
          }),
        ),
      }),
    ),
    conversation_uuid: ConversationUuidSchema,
    direction: DirectionSchema,
    duration: DurationSchema,
    end_time: EndTimeSchema,
    from: FromSchema,
    network: NetworkSchema,
    price: PriceSchema,
    rate: RateSchema,
    start_time: StartTimeSchema,
    status: StatusSchema,
    to: ToSchema,
    uuid: UuidSchema,
  }),
)

export type GetCallResponse = v.InferOutput<typeof GetCallResponseSchema>

export const GetCallsResponseSchema = v.partial(
  v.object({
    _embedded: v.pipe(
      v.partial(v.object({ calls: v.array(GetCallResponseSchema) })),
      v.description(
        'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
      ),
    ),
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({ examples: ['/calls?page_size=10&record_index=20&order=asc'] }),
            ),
          }),
        ),
      }),
    ),
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
    page_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    record_index: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
  }),
)

export type GetCallsResponse = v.InferOutput<typeof GetCallsResponseSchema>

export const RequestTransferActionParamSchema = v.pipe(
  v.literal('transfer'),
  v.description('Transfer the call to a new NCCO'),
  v.metadata({ examples: ['transfer'] }),
)

export type RequestTransferActionParam = v.InferOutput<typeof RequestTransferActionParamSchema>

export const StartStreamRequestSchema = v.object({
  level: v.pipe(
    v.optional(v.string(), '0'),
    v.description(
      'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
    ),
    v.metadata({ examples: ['0.4'] }),
  ),
  loop: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description('the number of times to play the file, 0 for infinite'),
  ),
  stream_url: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['https://example.com/waiting.mp3']] }),
  ),
})

export type StartStreamRequest = v.InferOutput<typeof StartStreamRequestSchema>

export const StartStreamResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Description of the action taken'),
      v.metadata({ examples: ['Stream started'] }),
    ),
    uuid: UuidSchema,
  }),
)

export type StartStreamResponse = v.InferOutput<typeof StartStreamResponseSchema>

export const LanguageSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'en-US',
  ),
  v.description('The language to use'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const StyleSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer()), 0),
  v.description('The vocal style (vocal range, tessitura, and timbre) to use'),
)

export type Style = v.InferOutput<typeof StyleSchema>

export const VoiceNameSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'Kimberly',
  ),
  v.description('<strong>DEPRECATED</strong> The voice & language to use'),
  v.metadata({ deprecated: true }),
)

export type VoiceName = v.InferOutput<typeof VoiceNameSchema>

export const StartTalkRequestSchema = v.object({
  language: v.optional(LanguageSchema),
  level: v.pipe(
    v.optional(v.string(), '0'),
    v.description(
      'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
    ),
    v.metadata({ examples: ['0.4'] }),
  ),
  loop: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description('The number of times to repeat the text the file, 0 for infinite'),
  ),
  premium: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
    ),
  ),
  style: v.optional(StyleSchema),
  text: v.pipe(
    v.string(),
    v.description('The text to read'),
    v.metadata({ examples: ['Hello. How are you today?'] }),
  ),
  voice_name: v.optional(VoiceNameSchema),
})

export type StartTalkRequest = v.InferOutput<typeof StartTalkRequestSchema>

export const StartTalkResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Description of the action taken'),
      v.metadata({ examples: ['Talk started'] }),
    ),
    uuid: UuidSchema,
  }),
)

export type StartTalkResponse = v.InferOutput<typeof StartTalkResponseSchema>

export const StopStreamResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Description of the action taken'),
      v.metadata({ examples: ['Stream stopped'] }),
    ),
    uuid: UuidSchema,
  }),
)

export type StopStreamResponse = v.InferOutput<typeof StopStreamResponseSchema>

export const StopTalkResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Description of the action taken'),
      v.metadata({ examples: ['Talk stopped'] }),
    ),
    uuid: UuidSchema,
  }),
)

export type StopTalkResponse = v.InferOutput<typeof StopTalkResponseSchema>

export const UpdateCallRequestEarmuffSchema = v.partial(
  v.object({
    action: v.pipe(
      v.literal('earmuff'),
      v.description('Prevent the specified UUID from hearing audio'),
      v.metadata({ examples: ['earmuff'] }),
    ),
  }),
)

export type UpdateCallRequestEarmuff = v.InferOutput<typeof UpdateCallRequestEarmuffSchema>

export const UpdateCallRequestHangupSchema = v.partial(
  v.object({
    action: v.pipe(
      v.literal('hangup'),
      v.description('End the call for the specified UUID'),
      v.metadata({ examples: ['hangup'] }),
    ),
  }),
)

export type UpdateCallRequestHangup = v.InferOutput<typeof UpdateCallRequestHangupSchema>

export const UpdateCallRequestMuteSchema = v.partial(
  v.object({
    action: v.pipe(
      v.literal('mute'),
      v.description('Mute the specified UUID'),
      v.metadata({ examples: ['mute'] }),
    ),
  }),
)

export type UpdateCallRequestMute = v.InferOutput<typeof UpdateCallRequestMuteSchema>

export const UpdateCallRequestTransferAnswerUrlSchema = v.object({
  action: RequestTransferActionParamSchema,
  destination: v.object({
    type: v.pipe(v.string(), v.description('Always `ncco`'), v.metadata({ examples: ['ncco'] })),
    url: v.pipe(
      v.array(v.string()),
      v.description('The URL that Vonage makes a request to. Must return an NCCO.'),
      v.metadata({ examples: [['https://example.com/ncco.json']] }),
    ),
  }),
})

export type UpdateCallRequestTransferAnswerUrl = v.InferOutput<
  typeof UpdateCallRequestTransferAnswerUrlSchema
>

export const UpdateCallRequestTransferNccoSchema = v.object({
  action: RequestTransferActionParamSchema,
  destination: v.object({
    ncco: v.pipe(
      v.array(v.object({})),
      v.description(
        'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
      ),
      v.metadata({ examples: [[{ action: 'talk', text: 'Hello World' }]] }),
    ),
    type: v.pipe(v.string(), v.description('Always `ncco`'), v.metadata({ examples: ['ncco'] })),
  }),
})

export type UpdateCallRequestTransferNcco = v.InferOutput<
  typeof UpdateCallRequestTransferNccoSchema
>

export const UpdateCallRequestUnearmuffSchema = v.partial(
  v.object({
    action: v.pipe(
      v.literal('unearmuff'),
      v.description('Allow the specified UUID to hear audio'),
      v.metadata({ examples: ['unearmuff'] }),
    ),
  }),
)

export type UpdateCallRequestUnearmuff = v.InferOutput<typeof UpdateCallRequestUnearmuffSchema>

export const UpdateCallRequestUnmuteSchema = v.partial(
  v.object({
    action: v.pipe(
      v.literal('mute'),
      v.description('Unmute the specified UUID'),
      v.metadata({ examples: ['unmute'] }),
    ),
  }),
)

export type UpdateCallRequestUnmute = v.InferOutput<typeof UpdateCallRequestUnmuteSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getHandler = defineHandler({
  query: v.object({
    status: v.optional(
      v.pipe(
        v.picklist([
          'started',
          'ringing',
          'answered',
          'machine',
          'completed',
          'busy',
          'cancelled',
          'failed',
          'rejected',
          'timeout',
          'unanswered',
        ]),
        v.metadata({ examples: ['started'] }),
      ),
    ),
    date_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
      ),
    ),
    date_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
      ),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    record_index: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    conversation_uuid: v.optional(ConversationUuidSchema),
  }),
  response: GetCallsResponseSchema,
})

export const postHandler = defineHandler({
  json: v.union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]),
  response: CreateCallResponseSchema,
})

export const getUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: GetCallResponseSchema,
})

export const putUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: v.union([
    UpdateCallRequestTransferNccoSchema,
    UpdateCallRequestTransferAnswerUrlSchema,
    UpdateCallRequestHangupSchema,
    UpdateCallRequestMuteSchema,
    UpdateCallRequestUnmuteSchema,
    UpdateCallRequestEarmuffSchema,
    UpdateCallRequestUnearmuffSchema,
  ]),
})

export const putUuidDtmfHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: DTMFRequestSchema,
  response: DTMFResponseSchema,
})

export const putUuidStreamHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: StartStreamRequestSchema,
  response: StartStreamResponseSchema,
})

export const deleteUuidStreamHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: StopStreamResponseSchema,
})

export const putUuidTalkHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  json: StartTalkRequestSchema,
  response: StartTalkResponseSchema,
})

export const deleteUuidTalkHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: StopTalkResponseSchema,
})
