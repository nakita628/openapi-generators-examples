import { t } from 'elysia'

export const AudioConfigSchema = t.Object(
  {
    audioEncoding: t.Optional(
      t.UnionEnum(
        [
          'AUDIO_ENCODING_UNSPECIFIED',
          'LINEAR16',
          'MP3',
          'MP3_64_KBPS',
          'OGG_OPUS',
          'MULAW',
          'ALAW',
        ],
        { description: 'Required. The format of the audio byte stream.', default: undefined },
      ),
    ),
    effectsProfileId: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional. Input only. An identifier which selects 'audio effects' profiles that are applied on (post synthesized) text to speech. Effects are applied on top of each other in the order they are given. See [audio profiles](https://cloud.google.com/text-to-speech/docs/audio-profiles) for current supported profile ids.",
      }),
    ),
    pitch: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. Input only. Speaking pitch, in the range [-20.0, 20.0]. 20 means increase 20 semitones from the original pitch. -20 means decrease 20 semitones from the original pitch.',
      }),
    ),
    sampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. The synthesis sample rate (in hertz) for this audio. When this is specified in SynthesizeSpeechRequest, if this is different from the voice's natural sample rate, then the synthesizer will honor this request by converting to the desired sample rate (which might result in worse audio quality), unless the specified sample rate is not supported for the encoding chosen, in which case it will fail the request and return google.rpc.Code.INVALID_ARGUMENT.",
      }),
    ),
    speakingRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. Input only. Speaking rate/speed, in the range [0.25, 4.0]. 1.0 is the normal native speed supported by the specific voice. 2.0 is twice as fast, and 0.5 is half as fast. If unset(0.0), defaults to the native 1.0 speed. Any other values < 0.25 or > 4.0 will return an error.',
      }),
    ),
    volumeGainDb: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Optional. Input only. Volume gain (in dB) of the normal native volume supported by the specific voice, in the range [-96.0, 16.0]. If unset, or set to a value of 0.0 (dB), will play at normal native signal amplitude. A value of -6.0 (dB) will play at approximately half the amplitude of the normal native signal amplitude. A value of +6.0 (dB) will play at approximately twice the amplitude of the normal native signal amplitude. Strongly recommend not to exceed +10 (dB) as there's usually no effective increase in loudness for any value greater than that.",
      }),
    ),
  },
  { description: 'Description of audio data to be synthesized.' },
)

export const CustomVoiceParamsSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description: 'Required. The name of the AutoML model that synthesizes the custom voice.',
      }),
    ),
    reportedUsage: t.Optional(
      t.UnionEnum(['REPORTED_USAGE_UNSPECIFIED', 'REALTIME', 'OFFLINE'], {
        description: 'Optional. Deprecated. The usage of the synthesized audio to be reported.',
        deprecated: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Description of the custom voice to be synthesized.' },
)

export const GoogleCloudTexttospeechV1beta1SynthesizeLongAudioMetadataSchema = t.Object(
  {
    lastUpdateTime: t.Optional(
      t.String({ description: 'Deprecated. Do not use.', deprecated: true }),
    ),
    progressPercentage: t.Optional(
      t.Number({
        format: 'double',
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      }),
    ),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
  },
  { description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const VoiceSchema = t.Object(
  {
    languageCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'The languages that this voice supports, expressed as [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tags (e.g. "en-US", "es-419", "cmn-tw").',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of this voice. Each distinct voice has a unique name.' }),
    ),
    naturalSampleRateHertz: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The natural sample rate (in hertz) for this voice.',
      }),
    ),
    ssmlGender: t.Optional(
      t.UnionEnum(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL'], {
        description: 'The gender of this voice.',
        default: undefined,
      }),
    ),
  },
  { description: 'Description of a voice supported by the TTS service.' },
)

export const ListVoicesResponseSchema = t.Object(
  { voices: t.Optional(t.Array(VoiceSchema, { description: 'The list of voices.' })) },
  { description: 'The message returned to the client by the `ListVoices` method.' },
)

export const SynthesisInputSchema = t.Object(
  {
    ssml: t.Optional(
      t.String({
        description:
          'The SSML document to be synthesized. The SSML document must be valid and well-formed. Otherwise the RPC will fail and return google.rpc.Code.INVALID_ARGUMENT. For more information, see [SSML](https://cloud.google.com/text-to-speech/docs/ssml).',
      }),
    ),
    text: t.Optional(t.String({ description: 'The raw text to be synthesized.' })),
  },
  {
    description:
      'Contains text input to be synthesized. Either `text` or `ssml` must be supplied. Supplying both or neither returns google.rpc.Code.INVALID_ARGUMENT. The input size is limited to 5000 bytes.',
  },
)

export const SynthesizeLongAudioMetadataSchema = t.Object(
  {
    lastUpdateTime: t.Optional(
      t.String({ description: 'Deprecated. Do not use.', deprecated: true }),
    ),
    progressPercentage: t.Optional(
      t.Number({
        format: 'double',
        description: 'The progress of the most recent processing update in percentage, ie. 70.0%.',
      }),
    ),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
  },
  { description: 'Metadata for response returned by the `SynthesizeLongAudio` method.' },
)

export const VoiceSelectionParamsSchema = t.Object(
  {
    customVoice: t.Optional(CustomVoiceParamsSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. The language (and potentially also the region) of the voice expressed as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag, e.g. "en-US". This should not include a script tag (e.g. use "cmn-cn" rather than "cmn-Hant-cn"), because the script will be inferred from the input provided in the SynthesisInput. The TTS service will use this parameter to help choose an appropriate voice. Note that the TTS service may choose a voice with a slightly different language code than the one selected; it may substitute a different region (e.g. using en-US rather than en-CA if there isn\'t a Canadian voice available), or even a different language, e.g. using "nb" (Norwegian Bokmal) instead of "no" (Norwegian)".',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and gender.',
      }),
    ),
    ssmlGender: t.Optional(
      t.UnionEnum(['SSML_VOICE_GENDER_UNSPECIFIED', 'MALE', 'FEMALE', 'NEUTRAL'], {
        description:
          'The preferred gender of the voice. If not set, the service will choose a voice based on the other parameters such as language_code and name. Note that this is only a preference, not requirement; if a voice of the appropriate gender is not available, the synthesizer should substitute a voice with a different gender rather than failing the request.',
        default: undefined,
      }),
    ),
  },
  { description: 'Description of which voice to use for a synthesis request.' },
)

export const SynthesizeLongAudioRequestSchema = t.Object(
  {
    audioConfig: t.Optional(AudioConfigSchema),
    input: t.Optional(SynthesisInputSchema),
    outputGcsUri: t.Optional(
      t.String({
        description:
          'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
      }),
    ),
    voice: t.Optional(VoiceSelectionParamsSchema),
  },
  { description: 'The top-level message sent by the client for the `SynthesizeLongAudio` method.' },
)

export const SynthesizeSpeechRequestSchema = t.Object(
  {
    audioConfig: t.Optional(AudioConfigSchema),
    enableTimePointing: t.Optional(
      t.Array(t.UnionEnum(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK'], { default: undefined }), {
        description: 'Whether and what timepoints are returned in the response.',
      }),
    ),
    input: t.Optional(SynthesisInputSchema),
    voice: t.Optional(VoiceSelectionParamsSchema),
  },
  { description: 'The top-level message sent by the client for the `SynthesizeSpeech` method.' },
)

export const TimepointSchema = t.Object(
  {
    markName: t.Optional(
      t.String({ description: 'Timepoint name as received from the client within `` tag.' }),
    ),
    timeSeconds: t.Optional(
      t.Number({
        format: 'double',
        description: 'Time offset in seconds from the start of the synthesized audio.',
      }),
    ),
  },
  {
    description:
      'This contains a mapping between a certain point in the input text and a corresponding time in the output audio.',
  },
)

export const SynthesizeSpeechResponseSchema = t.Object(
  {
    audioConfig: t.Optional(AudioConfigSchema),
    audioContent: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The audio data bytes encoded as specified in the request, including the header for encodings that are wrapped in containers (e.g. MP3, OGG_OPUS). For LINEAR16 audio, we include the WAV header. Note: as with all bytes fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
      }),
    ),
    timepoints: t.Optional(
      t.Array(TimepointSchema, {
        description:
          "A link between a position in the original request input and a corresponding time in the output audio. It's only supported via `` of SSML input.",
      }),
    ),
  },
  { description: 'The message returned to the client by the `SynthesizeSpeech` method.' },
)
