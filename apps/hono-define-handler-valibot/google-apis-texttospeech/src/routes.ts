import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AudioConfigSchema = v.pipe(
  v.partial(
    v.object({
      audioEncoding: v.pipe(
        v.picklist([
          'AUDIO_ENCODING_UNSPECIFIED',
          'LINEAR16',
          'MP3',
          'MP3_64_KBPS',
          'OGG_OPUS',
          'MULAW',
          'ALAW',
        ]),
        v.description('Required. The format of the audio byte stream.'),
      ),
      effectsProfileId: v.pipe(
        v.array(v.string()),
        v.description(
          "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
        ),
      ),
      pitch: v.pipe(
        v.number(),
        v.description(
          'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
        ),
      ),
      sampleRateHertz: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
        ),
      ),
      speakingRate: v.pipe(
        v.number(),
        v.description(
          'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
        ),
      ),
      volumeGainDb: v.pipe(
        v.number(),
        v.description(
          "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
        ),
      ),
    }),
  ),
  v.description('Description of audio data to be synthesized.'),
)

export type AudioConfig = v.InferOutput<typeof AudioConfigSchema>

export const CustomVoiceParamsSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description('Required. The name of the AutoML model that synthesizes the custom voice.'),
      ),
      reportedUsage: v.pipe(
        v.picklist(['REPORTED_USAGE_UNSPECIFIED', 'REALTIME', 'OFFLINE']),
        v.description('Optional. Deprecated. The usage of the synthesized audio to be reported.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Description of the custom voice to be synthesized.'),
)

export type CustomVoiceParams = v.InferOutput<typeof CustomVoiceParamsSchema>

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdateTime: v.pipe(
        v.string(),
        v.description('Deprecated. Do not use.'),
        v.metadata({ deprecated: true }),
      ),
      progressPercentage: v.pipe(
        v.number(),
        v.description(
          'The progress of the most recent processing update in percentage, ie. 70.0%.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
    }),
  ),
  v.description('Metadata for response returned by the `SynthesizeLongAudio` method.'),
)

export type GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata = v.InferOutput<
  typeof GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema
>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const VoiceSchema = v.pipe(
  v.partial(
    v.object({
      languageCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this voice. Each distinct voice has a unique name.'),
      ),
      naturalSampleRateHertz: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The natural sample rate (in hertz) for this voice.'),
      ),
      ssmlGender: v.pipe(
        v.picklist(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL']),
        v.description('The gender of this voice.'),
      ),
    }),
  ),
  v.description('Description of a voice supported by the TTS service.'),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

export const ListVoicesResponseSchema = v.pipe(
  v.partial(
    v.object({ voices: v.pipe(v.array(VoiceSchema), v.description('The list of voices.')) }),
  ),
  v.description('The message returned to the client by the `ListVoices` method.'),
)

export type ListVoicesResponse = v.InferOutput<typeof ListVoicesResponseSchema>

export const SynthesisInputSchema = v.pipe(
  v.partial(
    v.object({
      ssml: v.pipe(
        v.string(),
        v.description(
          'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
        ),
      ),
      text: v.pipe(v.string(), v.description('The raw text to be synthesized.')),
    }),
  ),
  v.description(
    'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
  ),
)

export type SynthesisInput = v.InferOutput<typeof SynthesisInputSchema>

export const SynthesizeLongAudioMetadataSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdateTime: v.pipe(
        v.string(),
        v.description('Deprecated. Do not use.'),
        v.metadata({ deprecated: true }),
      ),
      progressPercentage: v.pipe(
        v.number(),
        v.description(
          'The progress of the most recent processing update in percentage, ie. 70.0%.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
    }),
  ),
  v.description('Metadata for response returned by the `SynthesizeLongAudio` method.'),
)

export type SynthesizeLongAudioMetadata = v.InferOutput<typeof SynthesizeLongAudioMetadataSchema>

export const VoiceSelectionParamsSchema = v.pipe(
  v.partial(
    v.object({
      customVoice: v.pipe(
        CustomVoiceParamsSchema,
        v.description(
          'The configuration for a custom voice. If [CustomVoiceParams.model] is set, the service will choose the custom voice matching the specified configuration.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
        ),
      ),
      ssmlGender: v.pipe(
        v.picklist(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL']),
        v.description(
          'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
        ),
      ),
    }),
  ),
  v.description('Description of which voice to use for a synthesis request.'),
)

export type VoiceSelectionParams = v.InferOutput<typeof VoiceSelectionParamsSchema>

export const SynthesizeLongAudioRequestSchema = v.pipe(
  v.partial(
    v.object({
      audioConfig: v.pipe(
        AudioConfigSchema,
        v.description('Required. The configuration of the synthesized audio.'),
      ),
      input: v.pipe(
        SynthesisInputSchema,
        v.description(
          'Required. The Synthesizer requires either plain text or SSML as input. While Long Audio is in preview, SSML is temporarily unsupported.',
        ),
      ),
      outputGcsUri: v.pipe(
        v.string(),
        v.description(
          'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
        ),
      ),
      voice: v.pipe(
        VoiceSelectionParamsSchema,
        v.description('Required. The desired voice of the synthesized audio.'),
      ),
    }),
  ),
  v.description('The top-level message sent by the client for the `SynthesizeLongAudio` method.'),
)

export type SynthesizeLongAudioRequest = v.InferOutput<typeof SynthesizeLongAudioRequestSchema>

export const SynthesizeSpeechRequestSchema = v.pipe(
  v.partial(
    v.object({
      audioConfig: v.pipe(
        AudioConfigSchema,
        v.description('Required. The configuration of the synthesized audio.'),
      ),
      enableTimePointing: v.pipe(
        v.array(v.picklist(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK'])),
        v.description('Whether and what timepoints are returned in the response.'),
      ),
      input: v.pipe(
        SynthesisInputSchema,
        v.description('Required. The Synthesizer requires either plain text or SSML as input.'),
      ),
      voice: v.pipe(
        VoiceSelectionParamsSchema,
        v.description('Required. The desired voice of the synthesized audio.'),
      ),
    }),
  ),
  v.description('The top-level message sent by the client for the `SynthesizeSpeech` method.'),
)

export type SynthesizeSpeechRequest = v.InferOutput<typeof SynthesizeSpeechRequestSchema>

export const TimepointSchema = v.pipe(
  v.partial(
    v.object({
      markName: v.pipe(
        v.string(),
        v.description('Timepoint name as received from the client within `` tag.'),
      ),
      timeSeconds: v.pipe(
        v.number(),
        v.description('Time offset in seconds from the start of the synthesized audio.'),
      ),
    }),
  ),
  v.description(
    'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
  ),
)

export type Timepoint = v.InferOutput<typeof TimepointSchema>

export const SynthesizeSpeechResponseSchema = v.pipe(
  v.partial(
    v.object({
      audioConfig: v.pipe(
        AudioConfigSchema,
        v.description('The audio metadata of `audio_content`.'),
      ),
      audioContent: v.pipe(
        v.string(),
        v.description(
          'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
        ),
      ),
      timepoints: v.pipe(
        v.array(TimepointSchema),
        v.description(
          "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
        ),
      ),
    }),
  ),
  v.description('The message returned to the client by the `SynthesizeSpeech` method.'),
)

export type SynthesizeSpeechResponse = v.InferOutput<typeof SynthesizeSpeechResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SynthesizeSpeechRequestSchema,
  response: SynthesizeSpeechResponseSchema,
})

export const getV1beta1VoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
    }),
  ),
  response: ListVoicesResponseSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1beta1ParentSynthesizeLongAudioHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SynthesizeLongAudioRequestSchema,
  response: OperationSchema,
})
