import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AudioConfigSchema = type({
  'audioEncoding?': type(
    "'AUDIO_ENCODING_UNSPECIFIED' | 'LINEAR16' | 'MP3' | 'MP3_64_KBPS' | 'OGG_OPUS' | 'MULAW' | 'ALAW'",
  ).describe('Required. The format of the audio byte stream.'),
  'effectsProfileId?': type('string[]').describe(
    "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
  ),
  'pitch?': type('number').describe(
    'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
  ),
  'sampleRateHertz?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
  ),
  'speakingRate?': type('number').describe(
    'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
  ),
  'volumeGainDb?': type('number').describe(
    "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
  ),
}).describe('Description of audio data to be synthesized.')

export type AudioConfig = typeof AudioConfigSchema.infer

export const CustomVoiceParamsSchema = type({
  'model?': type('string').describe(
    'Required. The name of the AutoML model that synthesizes the custom voice.',
  ),
  'reportedUsage?': type("'REPORTED_USAGE_UNSPECIFIED' | 'REALTIME' | 'OFFLINE'").describe(
    'Optional. Deprecated. The usage of the synthesized audio to be reported.',
  ),
}).describe('Description of the custom voice to be synthesized.')

export type CustomVoiceParams = typeof CustomVoiceParamsSchema.infer

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = type({
  'lastUpdateTime?': type('string').describe('Deprecated. Do not use.'),
  'progressPercentage?': type('number').describe(
    'The progress of the most recent processing update in percentage, ie. 70.0%.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
}).describe('Metadata for response returned by the `SynthesizeLongAudio` method.')

export type GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata =
  typeof GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const VoiceSchema = type({
  'languageCodes?': type('string[]').describe(
    'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
  ),
  'name?': type('string').describe(
    'The name of this voice. Each distinct voice has a unique name.',
  ),
  'naturalSampleRateHertz?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The natural sample rate (in hertz) for this voice.'),
  'ssmlGender?': type("'SSML_VOICE_GENDER_UNSPECIFIED' | 'MALE' | 'FEMALE' | 'NEUTRAL'").describe(
    'The gender of this voice.',
  ),
}).describe('Description of a voice supported by the TTS service.')

export type Voice = typeof VoiceSchema.infer

export const ListVoicesResponseSchema = type({
  'voices?': type(VoiceSchema).array().describe('The list of voices.'),
}).describe('The message returned to the client by the `ListVoices` method.')

export type ListVoicesResponse = typeof ListVoicesResponseSchema.infer

export const SynthesisInputSchema = type({
  'ssml?': type('string').describe(
    'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
  ),
  'text?': type('string').describe('The raw text to be synthesized.'),
}).describe(
  'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
)

export type SynthesisInput = typeof SynthesisInputSchema.infer

export const SynthesizeLongAudioMetadataSchema = type({
  'lastUpdateTime?': type('string').describe('Deprecated. Do not use.'),
  'progressPercentage?': type('number').describe(
    'The progress of the most recent processing update in percentage, ie. 70.0%.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
}).describe('Metadata for response returned by the `SynthesizeLongAudio` method.')

export type SynthesizeLongAudioMetadata = typeof SynthesizeLongAudioMetadataSchema.infer

export const VoiceSelectionParamsSchema = type({
  'customVoice?': CustomVoiceParamsSchema.describe(
    'The configuration for a custom voice. If [CustomVoiceParams.model] is set, the service will choose the custom voice matching the specified configuration.',
  ),
  'languageCode?': type('string').describe(
    'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
  ),
  'name?': type('string').describe(
    'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
  ),
  'ssmlGender?': type("'SSML_VOICE_GENDER_UNSPECIFIED' | 'MALE' | 'FEMALE' | 'NEUTRAL'").describe(
    'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
  ),
}).describe('Description of which voice to use for a synthesis request.')

export type VoiceSelectionParams = typeof VoiceSelectionParamsSchema.infer

export const SynthesizeLongAudioRequestSchema = type({
  'audioConfig?': AudioConfigSchema.describe(
    'Required. The configuration of the synthesized audio.',
  ),
  'input?': SynthesisInputSchema.describe(
    'Required. The Synthesizer requires either plain text or SSML as input. While Long Audio is in preview, SSML is temporarily unsupported.',
  ),
  'outputGcsUri?': type('string').describe(
    'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
  ),
  'voice?': VoiceSelectionParamsSchema.describe(
    'Required. The desired voice of the synthesized audio.',
  ),
}).describe('The top-level message sent by the client for the `SynthesizeLongAudio` method.')

export type SynthesizeLongAudioRequest = typeof SynthesizeLongAudioRequestSchema.infer

export const SynthesizeSpeechRequestSchema = type({
  'audioConfig?': AudioConfigSchema.describe(
    'Required. The configuration of the synthesized audio.',
  ),
  'enableTimePointing?': type("'TIMEPOINT_TYPE_UNSPECIFIED' | 'SSML_MARK'")
    .array()
    .describe('Whether and what timepoints are returned in the response.'),
  'input?': SynthesisInputSchema.describe(
    'Required. The Synthesizer requires either plain text or SSML as input.',
  ),
  'voice?': VoiceSelectionParamsSchema.describe(
    'Required. The desired voice of the synthesized audio.',
  ),
}).describe('The top-level message sent by the client for the `SynthesizeSpeech` method.')

export type SynthesizeSpeechRequest = typeof SynthesizeSpeechRequestSchema.infer

export const TimepointSchema = type({
  'markName?': type('string').describe('Timepoint name as received from the client within `` tag.'),
  'timeSeconds?': type('number').describe(
    'Time offset in seconds from the start of the synthesized audio.',
  ),
}).describe(
  'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
)

export type Timepoint = typeof TimepointSchema.infer

export const SynthesizeSpeechResponseSchema = type({
  'audioConfig?': AudioConfigSchema.describe('The audio metadata of `audio_content`.'),
  'audioContent?': type('string').describe(
    'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
  ),
  'timepoints?': type(TimepointSchema)
    .array()
    .describe(
      "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
    ),
}).describe('The message returned to the client by the `SynthesizeSpeech` method.')

export type SynthesizeSpeechResponse = typeof SynthesizeSpeechResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1beta1TextSynthesizeHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SynthesizeSpeechRequestSchema['~standard'] },
  response: { '~standard': SynthesizeSpeechResponseSchema['~standard'] },
})

export const getV1beta1VoicesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVoicesResponseSchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1beta1ParentSynthesizeLongAudioHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SynthesizeLongAudioRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
