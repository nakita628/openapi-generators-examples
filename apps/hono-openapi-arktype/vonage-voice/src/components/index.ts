import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddressE164Schema = type('string')
  .and(/\d{7,15}/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe('The phone number to connect to')
  .configure({ ref: 'AddressE164' })

export type AddressE164 = typeof AddressE164Schema.infer

export const AddressSipSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The SIP URI to connect to')
  .configure({ ref: 'AddressSip' })

export type AddressSip = typeof AddressSipSchema.infer

export const AddressWebsocketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'AddressWebsocket' })

export type AddressWebsocket = typeof AddressWebsocketSchema.infer

export const EndpointPhoneFromSchema = type({
  number: AddressE164Schema,
  type: type('string').describe('The type of connection. Must be `phone`'),
})
  .describe('Connect to a Phone (PSTN) number')
  .configure({ ref: 'EndpointPhoneFrom' })

export type EndpointPhoneFrom = typeof EndpointPhoneFromSchema.infer

export const EndpointPhoneToSchema = type({
  'dtmfAnswer?': type('string').describe(
    'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
  ),
  number: AddressE164Schema,
  type: type('string').describe('The type of connection. Must be `phone`'),
})
  .describe('Connect to a Phone (PSTN) number')
  .configure({ ref: 'EndpointPhoneTo' })

export type EndpointPhoneTo = typeof EndpointPhoneToSchema.infer

export const EndpointSipSchema = type({
  type: type('string').describe('The type of connection. Must be `sip`'),
  'uri?': AddressSipSchema,
})
  .describe('Connect to a SIP Endpoint')
  .configure({ ref: 'EndpointSip' })

export type EndpointSip = typeof EndpointSipSchema.infer

export const EndpointWebsocketSchema = type({
  'content-type': "'audio/l16;rate=8000' | 'audio/l16;rate=16000'",
  'headers?': type({
    'customer_id?': type('string').describe(
      'This is an example header. You can provide any headers you may need',
    ),
  }).describe('Details of the Websocket you want to connect to'),
  type: type('string').describe('The type of connection. Must be `websocket`'),
  'uri?': AddressWebsocketSchema,
})
  .describe('Connect to a Websocket')
  .configure({ ref: 'EndpointWebsocket' })

export type EndpointWebsocket = typeof EndpointWebsocketSchema.infer

export const EndpointVBCExtensionSchema = type({
  extension: 'string',
  type: type('string').describe('The type of connection. Must be `vbc`'),
})
  .describe('Connect to a VBC extension')
  .configure({ ref: 'EndpointVBCExtension' })

export type EndpointVBCExtension = typeof EndpointVBCExtensionSchema.infer

export const CreateCallRequestBaseSchema = type({
  'event_method?': type("'POST' | 'GET'").describe(
    'The HTTP method used to send event information to `event_url`.',
  ),
  'event_url?': type('string.url[]').describe(
    '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
  ),
  from: EndpointPhoneFromSchema,
  'length_timer?': type('number.integer >= 1 & number.integer <= 7200').describe(
    'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
  ),
  'machine_detection?': type("'continue' | 'hangup'").describe(
    'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
  ),
  'random_from_number?': type('boolean').describe(
    'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
  ),
  'ringing_timer?': type('number.integer >= 1 & number.integer <= 120').describe(
    'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
  ),
  to: type(
    type(type(type(EndpointPhoneToSchema).or(EndpointSipSchema)).or(EndpointWebsocketSchema)).or(
      EndpointVBCExtensionSchema,
    ),
  ).array(),
}).configure({ ref: 'CreateCallRequestBase' })

export type CreateCallRequestBase = typeof CreateCallRequestBaseSchema.infer

export const CreateCallRequestAnswerUrlSchema = type(
  type('unknown').and(
    type({
      'answer_method?': type("'POST' | 'GET'").describe(
        'The HTTP method used to send event information to answer_url.',
      ),
      'answer_url?': type('string[]').describe(
        'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
      ),
    }),
  ),
)
  .and(CreateCallRequestBaseSchema)
  .configure({ ref: 'CreateCallRequestAnswerUrl' })

export type CreateCallRequestAnswerUrl = typeof CreateCallRequestAnswerUrlSchema.infer

export const CreateCallRequestNccoSchema = type(
  type('unknown').and(
    type({
      'ncco?': type(type({}))
        .array()
        .describe(
          'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
        ),
    }),
  ),
)
  .and(CreateCallRequestBaseSchema)
  .configure({ ref: 'CreateCallRequestNcco' })

export type CreateCallRequestNcco = typeof CreateCallRequestNccoSchema.infer

export const ConversationUuidSchema = type('string.uuid')
  .describe('The unique identifier for the conversation this call leg is part of.')
  .configure({ ref: 'conversation_uuid' })

export type ConversationUuid = typeof ConversationUuidSchema.infer

export const DirectionSchema = type("'outbound' | 'inbound'")
  .describe('Possible values are `outbound` or `inbound`')
  .configure({ ref: 'direction' })

export type Direction = typeof DirectionSchema.infer

export const StatusSchema = type('string')
  .describe(
    'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
  )
  .configure({ ref: 'status' })

export type Status = typeof StatusSchema.infer

export const UuidSchema = type('string.uuid')
  .describe(
    'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
  )
  .configure({ ref: 'uuid' })

export type Uuid = typeof UuidSchema.infer

export const CreateCallResponseSchema = type({
  'conversation_uuid?': ConversationUuidSchema,
  'direction?': DirectionSchema,
  'status?': StatusSchema,
  'uuid?': UuidSchema,
}).configure({ ref: 'CreateCallResponse' })

export type CreateCallResponse = typeof CreateCallResponseSchema.infer

export const DTMFRequestSchema = type({
  'digits?': type('string').describe('The digits to send'),
}).configure({ ref: 'DTMFRequest' })

export type DTMFRequest = typeof DTMFRequestSchema.infer

export const DTMFResponseSchema = type({
  'message?': type('string').describe('Description of the action taken'),
  'uuid?': UuidSchema,
}).configure({ ref: 'DTMFResponse' })

export type DTMFResponse = typeof DTMFResponseSchema.infer

export const EndpointAppSchema = type({
  type: type('string').describe('The type of connection. Must be `app`'),
  user: type('string').describe('The username to connect to'),
})
  .describe('Connect to an App User')
  .configure({ ref: 'EndpointApp' })

export type EndpointApp = typeof EndpointAppSchema.infer

export const DurationSchema = type('string')
  .describe(
    'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
  )
  .configure({ ref: 'duration' })

export type Duration = typeof DurationSchema.infer

export const EndTimeSchema = type('string')
  .describe(
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  )
  .configure({ ref: 'end_time' })

export type EndTime = typeof EndTimeSchema.infer

export const FromSchema = type({ 'number?': 'string', 'type?': 'string' })
  .describe('The endpoint you called from. Possible values are the same as `to`.')
  .configure({ ref: 'from' })

export type From = typeof FromSchema.infer

export const NetworkSchema = type('string')
  .describe(
    'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
  )
  .configure({ ref: 'network' })

export type Network = typeof NetworkSchema.infer

export const PriceSchema = type('string')
  .describe('The total price charged for this call. This is only sent if `status` is `completed`.')
  .configure({ ref: 'price' })

export type Price = typeof PriceSchema.infer

export const RateSchema = type('string')
  .describe('The price per minute for this call. This is only sent if `status` is `completed`.')
  .configure({ ref: 'rate' })

export type Rate = typeof RateSchema.infer

export const StartTimeSchema = type('string')
  .describe(
    'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
  )
  .configure({ ref: 'start_time' })

export type StartTime = typeof StartTimeSchema.infer

export const ToSchema = type({ 'number?': 'string', 'type?': 'string' })
  .describe('The single or mixed collection of endpoint types you connected to')
  .configure({ ref: 'to' })

export type To = typeof ToSchema.infer

export const GetCallResponseSchema = type({
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'conversation_uuid?': ConversationUuidSchema,
  'direction?': DirectionSchema,
  'duration?': DurationSchema,
  'end_time?': EndTimeSchema,
  'from?': FromSchema,
  'network?': NetworkSchema,
  'price?': PriceSchema,
  'rate?': RateSchema,
  'start_time?': StartTimeSchema,
  'status?': StatusSchema,
  'to?': ToSchema,
  'uuid?': UuidSchema,
}).configure({ ref: 'GetCallResponse' })

export type GetCallResponse = typeof GetCallResponseSchema.infer

export const GetCallsResponseSchema = type({
  '_embedded?': type({ 'calls?': type(GetCallResponseSchema).array() }).describe(
    'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
  ),
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'count?': 'number.integer',
  'page_size?': 'number.integer',
  'record_index?': 'number.integer',
}).configure({ ref: 'GetCallsResponse' })

export type GetCallsResponse = typeof GetCallsResponseSchema.infer

export const RequestTransferActionParamSchema = type("'transfer'")
  .describe('Transfer the call to a new NCCO')
  .configure({ ref: 'RequestTransferActionParam' })

export type RequestTransferActionParam = typeof RequestTransferActionParamSchema.infer

export const StartStreamRequestSchema = type({
  'level?': type('string').describe(
    'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
  ),
  'loop?': type('number.integer').describe('the number of times to play the file, 0 for infinite'),
  stream_url: 'string[]',
}).configure({ ref: 'StartStreamRequest' })

export type StartStreamRequest = typeof StartStreamRequestSchema.infer

export const StartStreamResponseSchema = type({
  'message?': type('string').describe('Description of the action taken'),
  'uuid?': UuidSchema,
}).configure({ ref: 'StartStreamResponse' })

export type StartStreamResponse = typeof StartStreamResponseSchema.infer

export const LanguageSchema = type
  .enumerated(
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
  )
  .describe('The language to use')
  .configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const StyleSchema = type('number.integer')
  .describe('The vocal style (vocal range, tessitura, and timbre) to use')
  .configure({ ref: 'style' })

export type Style = typeof StyleSchema.infer

export const VoiceNameSchema = type
  .enumerated(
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
  )
  .describe('<strong>DEPRECATED</strong> The voice & language to use')
  .configure({ ref: 'voice_name' })

export type VoiceName = typeof VoiceNameSchema.infer

export const StartTalkRequestSchema = type({
  'language?': LanguageSchema,
  'level?': type('string').describe(
    'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
  ),
  'loop?': type('number.integer').describe(
    'The number of times to repeat the text the file, 0 for infinite',
  ),
  'premium?': type('boolean').describe(
    'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
  ),
  'style?': StyleSchema,
  text: type('string').describe('The text to read'),
  'voice_name?': VoiceNameSchema,
}).configure({ ref: 'StartTalkRequest' })

export type StartTalkRequest = typeof StartTalkRequestSchema.infer

export const StartTalkResponseSchema = type({
  'message?': type('string').describe('Description of the action taken'),
  'uuid?': UuidSchema,
}).configure({ ref: 'StartTalkResponse' })

export type StartTalkResponse = typeof StartTalkResponseSchema.infer

export const StopStreamResponseSchema = type({
  'message?': type('string').describe('Description of the action taken'),
  'uuid?': UuidSchema,
}).configure({ ref: 'StopStreamResponse' })

export type StopStreamResponse = typeof StopStreamResponseSchema.infer

export const StopTalkResponseSchema = type({
  'message?': type('string').describe('Description of the action taken'),
  'uuid?': UuidSchema,
}).configure({ ref: 'StopTalkResponse' })

export type StopTalkResponse = typeof StopTalkResponseSchema.infer

export const UpdateCallRequestEarmuffSchema = type({
  'action?': type("'earmuff'").describe('Prevent the specified UUID from hearing audio'),
}).configure({ ref: 'UpdateCallRequestEarmuff' })

export type UpdateCallRequestEarmuff = typeof UpdateCallRequestEarmuffSchema.infer

export const UpdateCallRequestHangupSchema = type({
  'action?': type("'hangup'").describe('End the call for the specified UUID'),
}).configure({ ref: 'UpdateCallRequestHangup' })

export type UpdateCallRequestHangup = typeof UpdateCallRequestHangupSchema.infer

export const UpdateCallRequestMuteSchema = type({
  'action?': type("'mute'").describe('Mute the specified UUID'),
}).configure({ ref: 'UpdateCallRequestMute' })

export type UpdateCallRequestMute = typeof UpdateCallRequestMuteSchema.infer

export const UpdateCallRequestTransferAnswerUrlSchema = type({
  action: RequestTransferActionParamSchema,
  destination: type({
    type: type('string').describe('Always `ncco`'),
    url: type('string[]').describe('The URL that Vonage makes a request to. Must return an NCCO.'),
  }),
}).configure({ ref: 'UpdateCallRequestTransferAnswerUrl' })

export type UpdateCallRequestTransferAnswerUrl =
  typeof UpdateCallRequestTransferAnswerUrlSchema.infer

export const UpdateCallRequestTransferNccoSchema = type({
  action: RequestTransferActionParamSchema,
  destination: type({
    ncco: type(type({}))
      .array()
      .describe(
        'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
      ),
    type: type('string').describe('Always `ncco`'),
  }),
}).configure({ ref: 'UpdateCallRequestTransferNcco' })

export type UpdateCallRequestTransferNcco = typeof UpdateCallRequestTransferNccoSchema.infer

export const UpdateCallRequestUnearmuffSchema = type({
  'action?': type("'unearmuff'").describe('Allow the specified UUID to hear audio'),
}).configure({ ref: 'UpdateCallRequestUnearmuff' })

export type UpdateCallRequestUnearmuff = typeof UpdateCallRequestUnearmuffSchema.infer

export const UpdateCallRequestUnmuteSchema = type({
  'action?': type("'mute'").describe('Unmute the specified UUID'),
}).configure({ ref: 'UpdateCallRequestUnmute' })

export type UpdateCallRequestUnmute = typeof UpdateCallRequestUnmuteSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
