import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AudioConfigSchema = z
  .object({
    audioEncoding: z
      .enum([
        'AUDIO_ENCODING_UNSPECIFIED',
        'LINEAR16',
        'MP3',
        'MP3_64_KBPS',
        'OGG_OPUS',
        'MULAW',
        'ALAW',
      ])
      .meta({ description: 'Required. The format of the audio byte stream.' })
      .exactOptional(),
    effectsProfileId: z
      .array(z.string())
      .meta({
        description:
          "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
      })
      .exactOptional(),
    pitch: z
      .number()
      .meta({
        description:
          'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      })
      .exactOptional(),
    sampleRateHertz: z
      .int32()
      .meta({
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
      })
      .exactOptional(),
    speakingRate: z
      .number()
      .meta({
        description:
          'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      })
      .exactOptional(),
    volumeGainDb: z
      .number()
      .meta({
        description:
          "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of audio data to be synthesized.' })

export type AudioConfig = z.infer<typeof AudioConfigSchema>

export const CustomVoiceParamsSchema = z
  .object({
    model: z
      .string()
      .meta({
        description: 'Required. The name of the AutoML model that synthesizes the custom voice.',
      })
      .exactOptional(),
    reportedUsage: z
      .enum(['REPORTED_USAGE_UNSPECIFIED', 'REALTIME', 'OFFLINE'])
      .meta({
        description: 'Optional. Deprecated. The usage of the synthesized audio to be reported.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of the custom voice to be synthesized.' })

export type CustomVoiceParams = z.infer<typeof CustomVoiceParamsSchema>

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = z
  .object({
    lastUpdateTime: z
      .string()
      .meta({ description: 'Deprecated. Do not use.', deprecated: true })
      .exactOptional(),
    progressPercentage: z
      .number()
      .meta({
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' })

export type GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata = z.infer<
  typeof GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema
>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const VoiceSchema = z
  .object({
    languageCodes: z
      .array(z.string())
      .meta({
        description:
          'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this voice. Each distinct voice has a unique name.' })
      .exactOptional(),
    naturalSampleRateHertz: z
      .int32()
      .meta({ description: 'The natural sample rate (in hertz) for this voice.' })
      .exactOptional(),
    ssmlGender: z
      .enum(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL'])
      .meta({ description: 'The gender of this voice.' })
      .exactOptional(),
  })
  .meta({ description: 'Description of a voice supported by the TTS service.' })

export type Voice = z.infer<typeof VoiceSchema>

export const ListVoicesResponseSchema = z
  .object({
    voices: z.array(VoiceSchema).meta({ description: 'The list of voices.' }).exactOptional(),
  })
  .meta({ description: 'The message returned to the client by the `ListVoices` method.' })

export type ListVoicesResponse = z.infer<typeof ListVoicesResponseSchema>

export const SynthesisInputSchema = z
  .object({
    ssml: z
      .string()
      .meta({
        description:
          'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The raw text to be synthesized.' }).exactOptional(),
  })
  .meta({
    description:
      'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
  })

export type SynthesisInput = z.infer<typeof SynthesisInputSchema>

export const SynthesizeLongAudioMetadataSchema = z
  .object({
    lastUpdateTime: z
      .string()
      .meta({ description: 'Deprecated. Do not use.', deprecated: true })
      .exactOptional(),
    progressPercentage: z
      .number()
      .meta({
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' })

export type SynthesizeLongAudioMetadata = z.infer<typeof SynthesizeLongAudioMetadataSchema>

export const VoiceSelectionParamsSchema = z
  .object({
    customVoice: CustomVoiceParamsSchema.meta({
      description:
        'The configuration for a custom voice. If [CustomVoiceParams.model] is set, the service will choose the custom voice matching the specified configuration.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
      })
      .exactOptional(),
    ssmlGender: z
      .enum(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL'])
      .meta({
        description:
          'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Description of which voice to use for a synthesis request.' })

export type VoiceSelectionParams = z.infer<typeof VoiceSelectionParamsSchema>

export const SynthesizeLongAudioRequestSchema = z
  .object({
    audioConfig: AudioConfigSchema.meta({
      description: 'Required. The configuration of the synthesized audio.',
    }).exactOptional(),
    input: SynthesisInputSchema.meta({
      description:
        'Required. The Synthesizer requires either plain text or SSML as input. While Long Audio is in preview, SSML is temporarily unsupported.',
    }).exactOptional(),
    outputGcsUri: z
      .string()
      .meta({
        description:
          'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
      })
      .exactOptional(),
    voice: VoiceSelectionParamsSchema.meta({
      description: 'Required. The desired voice of the synthesized audio.',
    }).exactOptional(),
  })
  .meta({
    description: 'The top-level message sent by the client for the `SynthesizeLongAudio` method.',
  })

export type SynthesizeLongAudioRequest = z.infer<typeof SynthesizeLongAudioRequestSchema>

export const SynthesizeSpeechRequestSchema = z
  .object({
    audioConfig: AudioConfigSchema.meta({
      description: 'Required. The configuration of the synthesized audio.',
    }).exactOptional(),
    enableTimePointing: z
      .array(z.enum(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK']))
      .meta({ description: 'Whether and what timepoints are returned in the response.' })
      .exactOptional(),
    input: SynthesisInputSchema.meta({
      description: 'Required. The Synthesizer requires either plain text or SSML as input.',
    }).exactOptional(),
    voice: VoiceSelectionParamsSchema.meta({
      description: 'Required. The desired voice of the synthesized audio.',
    }).exactOptional(),
  })
  .meta({
    description: 'The top-level message sent by the client for the `SynthesizeSpeech` method.',
  })

export type SynthesizeSpeechRequest = z.infer<typeof SynthesizeSpeechRequestSchema>

export const TimepointSchema = z
  .object({
    markName: z
      .string()
      .meta({ description: 'Timepoint name as received from the client within `` tag.' })
      .exactOptional(),
    timeSeconds: z
      .number()
      .meta({ description: 'Time offset in seconds from the start of the synthesized audio.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
  })

export type Timepoint = z.infer<typeof TimepointSchema>

export const SynthesizeSpeechResponseSchema = z
  .object({
    audioConfig: AudioConfigSchema.meta({
      description: 'The audio metadata of `audio_content`.',
    }).exactOptional(),
    audioContent: z
      .string()
      .meta({
        description:
          'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      })
      .exactOptional(),
    timepoints: z
      .array(TimepointSchema)
      .meta({
        description:
          "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The message returned to the client by the `SynthesizeSpeech` method.' })

export type SynthesizeSpeechResponse = z.infer<typeof SynthesizeSpeechResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SynthesizeSpeechRequestSchema,
  response: SynthesizeSpeechResponseSchema,
})

export const getV1beta1VoicesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  response: ListVoicesResponseSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1beta1ParentSynthesizeLongAudioHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SynthesizeLongAudioRequestSchema,
  response: OperationSchema,
})
