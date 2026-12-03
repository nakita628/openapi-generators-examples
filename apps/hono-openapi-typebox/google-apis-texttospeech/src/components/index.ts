import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AudioConfigSchema = Type.Object(
  {
    audioEncoding: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO_ENCODING_UNSPECIFIED'),
          Type.Literal('LINEAR16'),
          Type.Literal('MP3'),
          Type.Literal('MP3_64_KBPS'),
          Type.Literal('OGG_OPUS'),
          Type.Literal('MULAW'),
          Type.Literal('ALAW'),
        ],
        { description: 'Required. The format of the audio byte stream.' },
      ),
    ),
    effectsProfileId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
      }),
    ),
    pitch: Type.Optional(
      Type.Number({
        description:
          'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      }),
    ),
    sampleRateHertz: Type.Optional(
      Type.Integer({
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
      }),
    ),
    speakingRate: Type.Optional(
      Type.Number({
        description:
          'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      }),
    ),
    volumeGainDb: Type.Optional(
      Type.Number({
        description:
          "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      }),
    ),
  },
  { ref: 'AudioConfig', description: 'Description of audio data to be synthesized.' },
)

export type AudioConfig = Static<typeof AudioConfigSchema>

export const CustomVoiceParamsSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description: 'Required. The name of the AutoML model that synthesizes the custom voice.',
      }),
    ),
    reportedUsage: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPORTED_USAGE_UNSPECIFIED'),
          Type.Literal('REALTIME'),
          Type.Literal('OFFLINE'),
        ],
        {
          description: 'Optional. Deprecated. The usage of the synthesized audio to be reported.',
          deprecated: true,
        },
      ),
    ),
  },
  { ref: 'CustomVoiceParams', description: 'Description of the custom voice to be synthesized.' },
)

export type CustomVoiceParams = Static<typeof CustomVoiceParamsSchema>

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = Type.Object(
  {
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'Deprecated. Do not use.', deprecated: true }),
    ),
    progressPercentage: Type.Optional(
      Type.Number({
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
  },
  {
    ref: 'GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata',
    description: 'Metadata for response returned by the `SynthesizeLongAudio` method.',
  },
)

export type GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadata = Static<
  typeof GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema
>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const VoiceSchema = Type.Object(
  {
    languageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this voice. Each distinct voice has a unique name.',
      }),
    ),
    naturalSampleRateHertz: Type.Optional(
      Type.Integer({ description: 'The natural sample rate (in hertz) for this voice.' }),
    ),
    ssmlGender: Type.Optional(
      Type.Union(
        [
          Type.Literal('SSML_VOICE_GENDER_UNSPECIFIED'),
          Type.Literal('MALE'),
          Type.Literal('FEMALE'),
          Type.Literal('NEUTRAL'),
        ],
        { description: 'The gender of this voice.' },
      ),
    ),
  },
  { ref: 'Voice', description: 'Description of a voice supported by the TTS service.' },
)

export type Voice = Static<typeof VoiceSchema>

export const ListVoicesResponseSchema = Type.Object(
  { voices: Type.Optional(Type.Array(VoiceSchema, { description: 'The list of voices.' })) },
  {
    ref: 'ListVoicesResponse',
    description: 'The message returned to the client by the `ListVoices` method.',
  },
)

export type ListVoicesResponse = Static<typeof ListVoicesResponseSchema>

export const SynthesisInputSchema = Type.Object(
  {
    ssml: Type.Optional(
      Type.String({
        description:
          'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    ref: 'SynthesisInput',
    description:
      'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
  },
)

export type SynthesisInput = Static<typeof SynthesisInputSchema>

export const SynthesizeLongAudioMetadataSchema = Type.Object(
  {
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'Deprecated. Do not use.', deprecated: true }),
    ),
    progressPercentage: Type.Optional(
      Type.Number({
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
  },
  {
    ref: 'SynthesizeLongAudioMetadata',
    description: 'Metadata for response returned by the `SynthesizeLongAudio` method.',
  },
)

export type SynthesizeLongAudioMetadata = Static<typeof SynthesizeLongAudioMetadataSchema>

export const VoiceSelectionParamsSchema = Type.Object(
  {
    customVoice: Type.Optional(CustomVoiceParamsSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
      }),
    ),
    ssmlGender: Type.Optional(
      Type.Union(
        [
          Type.Literal('SSML_VOICE_GENDER_UNSPECIFIED'),
          Type.Literal('MALE'),
          Type.Literal('FEMALE'),
          Type.Literal('NEUTRAL'),
        ],
        {
          description:
            'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
        },
      ),
    ),
  },
  {
    ref: 'VoiceSelectionParams',
    description: 'Description of which voice to use for a synthesis request.',
  },
)

export type VoiceSelectionParams = Static<typeof VoiceSelectionParamsSchema>

export const SynthesizeLongAudioRequestSchema = Type.Object(
  {
    audioConfig: Type.Optional(AudioConfigSchema),
    input: Type.Optional(SynthesisInputSchema),
    outputGcsUri: Type.Optional(
      Type.String({
        description:
          'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
      }),
    ),
    voice: Type.Optional(VoiceSelectionParamsSchema),
  },
  {
    ref: 'SynthesizeLongAudioRequest',
    description: 'The top-level message sent by the client for the `SynthesizeLongAudio` method.',
  },
)

export type SynthesizeLongAudioRequest = Static<typeof SynthesizeLongAudioRequestSchema>

export const SynthesizeSpeechRequestSchema = Type.Object(
  {
    audioConfig: Type.Optional(AudioConfigSchema),
    enableTimePointing: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('TIMEPOINT_TYPE_UNSPECIFIED'), Type.Literal('SSML_MARK')]),
        { description: 'Whether and what timepoints are returned in the response.' },
      ),
    ),
    input: Type.Optional(SynthesisInputSchema),
    voice: Type.Optional(VoiceSelectionParamsSchema),
  },
  {
    ref: 'SynthesizeSpeechRequest',
    description: 'The top-level message sent by the client for the `SynthesizeSpeech` method.',
  },
)

export type SynthesizeSpeechRequest = Static<typeof SynthesizeSpeechRequestSchema>

export const TimepointSchema = Type.Object(
  {
    markName: Type.Optional(
      Type.String({ description: 'Timepoint name as received from the client within `` tag.' }),
    ),
    timeSeconds: Type.Optional(
      Type.Number({
        description: 'Time offset in seconds from the start of the synthesized audio.',
      }),
    ),
  },
  {
    ref: 'Timepoint',
    description:
      'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
  },
)

export type Timepoint = Static<typeof TimepointSchema>

export const SynthesizeSpeechResponseSchema = Type.Object(
  {
    audioConfig: Type.Optional(AudioConfigSchema),
    audioContent: Type.Optional(
      Type.String({
        description:
          'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      }),
    ),
    timepoints: Type.Optional(
      Type.Array(TimepointSchema, {
        description:
          "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
      }),
    ),
  },
  {
    ref: 'SynthesizeSpeechResponse',
    description: 'The message returned to the client by the `SynthesizeSpeech` method.',
  },
)

export type SynthesizeSpeechResponse = Static<typeof SynthesizeSpeechResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
