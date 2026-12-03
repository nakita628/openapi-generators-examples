import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AudioConfigSchema = Schema.Struct({
  audioEncoding: Schema.optionalKey(
    Schema.Literals([
      'AUDIO_ENCODING_UNSPECIFIED',
      'LINEAR16',
      'MP3',
      'MP3_64_KBPS',
      'OGG_OPUS',
      'MULAW',
      'ALAW',
    ]).annotate({ description: 'Required. The format of the audio byte stream.' }),
  ),
  effectsProfileId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
    }),
  ),
  pitch: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
    }),
  ),
  sampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
    }),
  ),
  speakingRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
    }),
  ),
  volumeGainDb: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
    }),
  ),
})
  .annotate({ description: 'Description of audio data to be synthesized.' })
  .annotate({ identifier: 'AudioConfig' })

export type AudioConfig = Schema.Schema.Type<typeof AudioConfigSchema>

export const CustomVoiceParamsSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the AutoML model that synthesizes the custom voice.',
    }),
  ),
  reportedUsage: Schema.optionalKey(
    Schema.Literals(['REPORTED_USAGE_UNSPECIFIED', 'REALTIME', 'OFFLINE']).annotate({
      description: 'Optional. Deprecated. The usage of the synthesized audio to be reported.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Description of the custom voice to be synthesized.' })
  .annotate({ identifier: 'CustomVoiceParams' })

export type CustomVoiceParams = Schema.Schema.Type<typeof CustomVoiceParamsSchema>

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = Schema.Struct({
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Do not use.', jsonSchemaDeprecated: true }),
  ),
  progressPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
})
  .annotate({ description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' })
  .annotate({ identifier: 'GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata' })

export type GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata = Schema.Schema.Type<
  typeof GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
})
  .annotate({ description: 'The response message for Operations.ListOperations.' })
  .annotate({ identifier: 'ListOperationsResponse' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const VoiceSchema = Schema.Struct({
  languageCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this voice. Each distinct voice has a unique name.',
    }),
  ),
  naturalSampleRateHertz: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The natural sample rate (in hertz) for this voice.',
    }),
  ),
  ssmlGender: Schema.optionalKey(
    Schema.Literals(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL']).annotate({
      description: 'The gender of this voice.',
    }),
  ),
})
  .annotate({ description: 'Description of a voice supported by the TTS service.' })
  .annotate({ identifier: 'Voice' })

export type Voice = Schema.Schema.Type<typeof VoiceSchema>

export const ListVoicesResponseSchema = Schema.Struct({
  voices: Schema.optionalKey(
    Schema.Array(VoiceSchema).annotate({ description: 'The list of voices.' }),
  ),
})
  .annotate({ description: 'The message returned to the client by the `ListVoices` method.' })
  .annotate({ identifier: 'ListVoicesResponse' })

export type ListVoicesResponse = Schema.Schema.Type<typeof ListVoicesResponseSchema>

export const SynthesisInputSchema = Schema.Struct({
  ssml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The raw text to be synthesized.' }),
  ),
})
  .annotate({
    description:
      'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
  })
  .annotate({ identifier: 'SynthesisInput' })

export type SynthesisInput = Schema.Schema.Type<typeof SynthesisInputSchema>

export const SynthesizeLongAudioMetadataSchema = Schema.Struct({
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Do not use.', jsonSchemaDeprecated: true }),
  ),
  progressPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
})
  .annotate({ description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' })
  .annotate({ identifier: 'SynthesizeLongAudioMetadata' })

export type SynthesizeLongAudioMetadata = Schema.Schema.Type<
  typeof SynthesizeLongAudioMetadataSchema
>

export const VoiceSelectionParamsSchema = Schema.Struct({
  customVoice: Schema.optionalKey(
    CustomVoiceParamsSchema.annotate({
      description:
        'The configuration for a custom voice. If [CustomVoiceParams.model] is set, the service will choose the custom voice matching the specified configuration.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
    }),
  ),
  ssmlGender: Schema.optionalKey(
    Schema.Literals(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL']).annotate({
      description:
        'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
    }),
  ),
})
  .annotate({ description: 'Description of which voice to use for a synthesis request.' })
  .annotate({ identifier: 'VoiceSelectionParams' })

export type VoiceSelectionParams = Schema.Schema.Type<typeof VoiceSelectionParamsSchema>

export const SynthesizeLongAudioRequestSchema = Schema.Struct({
  audioConfig: Schema.optionalKey(
    AudioConfigSchema.annotate({
      description: 'Required. The configuration of the synthesized audio.',
    }),
  ),
  input: Schema.optionalKey(
    SynthesisInputSchema.annotate({
      description:
        'Required. The Synthesizer requires either plain text or SSML as input. While Long Audio is in preview, SSML is temporarily unsupported.',
    }),
  ),
  outputGcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
    }),
  ),
  voice: Schema.optionalKey(
    VoiceSelectionParamsSchema.annotate({
      description: 'Required. The desired voice of the synthesized audio.',
    }),
  ),
})
  .annotate({
    description: 'The top-level message sent by the client for the `SynthesizeLongAudio` method.',
  })
  .annotate({ identifier: 'SynthesizeLongAudioRequest' })

export type SynthesizeLongAudioRequest = Schema.Schema.Type<typeof SynthesizeLongAudioRequestSchema>

export const SynthesizeSpeechRequestSchema = Schema.Struct({
  audioConfig: Schema.optionalKey(
    AudioConfigSchema.annotate({
      description: 'Required. The configuration of the synthesized audio.',
    }),
  ),
  enableTimePointing: Schema.optionalKey(
    Schema.Array(Schema.Literals(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK'])).annotate({
      description: 'Whether and what timepoints are returned in the response.',
    }),
  ),
  input: Schema.optionalKey(
    SynthesisInputSchema.annotate({
      description: 'Required. The Synthesizer requires either plain text or SSML as input.',
    }),
  ),
  voice: Schema.optionalKey(
    VoiceSelectionParamsSchema.annotate({
      description: 'Required. The desired voice of the synthesized audio.',
    }),
  ),
})
  .annotate({
    description: 'The top-level message sent by the client for the `SynthesizeSpeech` method.',
  })
  .annotate({ identifier: 'SynthesizeSpeechRequest' })

export type SynthesizeSpeechRequest = Schema.Schema.Type<typeof SynthesizeSpeechRequestSchema>

export const TimepointSchema = Schema.Struct({
  markName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timepoint name as received from the client within `` tag.',
    }),
  ),
  timeSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Time offset in seconds from the start of the synthesized audio.',
    }),
  ),
})
  .annotate({
    description:
      'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
  })
  .annotate({ identifier: 'Timepoint' })

export type Timepoint = Schema.Schema.Type<typeof TimepointSchema>

export const SynthesizeSpeechResponseSchema = Schema.Struct({
  audioConfig: Schema.optionalKey(
    AudioConfigSchema.annotate({ description: 'The audio metadata of `audio_content`.' }),
  ),
  audioContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
    }),
  ),
  timepoints: Schema.optionalKey(
    Schema.Array(TimepointSchema).annotate({
      description:
        "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
    }),
  ),
})
  .annotate({ description: 'The message returned to the client by the `SynthesizeSpeech` method.' })
  .annotate({ identifier: 'SynthesizeSpeechResponse' })

export type SynthesizeSpeechResponse = Schema.Schema.Type<typeof SynthesizeSpeechResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
