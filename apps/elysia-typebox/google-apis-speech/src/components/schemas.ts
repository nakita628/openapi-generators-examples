import { t } from 'elysia'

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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const LongRunningRecognizeMetadataSchema = t.Object(
  {
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time of the most recent processing update.',
        readOnly: true,
      }),
    ),
    progressPercent: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. Approximate percentage of audio processed thus far. Guaranteed to be 100 when the audio is fully processed and the results are available.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the request was received.', readOnly: true }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'The URI of the audio file being transcribed. Empty if the audio was sent as byte content.',
      }),
    ),
  },
  {
    description:
      'Describes the progress of a long-running `LongRunningRecognize` call. It is included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative of a non-streaming result or, of a streaming result where `is_final=true`. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endOffset: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
        readOnly: true,
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from `1` to `diarization_config.max_speaker_count` . `speaker_tag` is set if `diarization_config.enable_speaker_diarization` = `true` and only in the top alternative.',
        readOnly: true,
      }),
    ),
    startOffset: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
        readOnly: true,
      }),
    ),
    word: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The word corresponding to this set of information.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Word-specific information for recognized words.' },
)

export const SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative of a non-streaming result or, of a streaming result where `is_final=true`. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Transcript text representing the words that the user spoke.',
        readOnly: true,
      }),
    ),
    words: t.ReadonlyOptional(
      t.Array(WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const SpeechRecognitionResultSchema = t.Object(
  {
    alternatives: t.ReadonlyOptional(
      t.Array(SpeechRecognitionAlternativeSchema, {
        description:
          'Output only. May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
        readOnly: true,
      }),
    ),
    channelTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. For multi-channel audio, this is the channel number corresponding to the recognized result for the audio from that channel. For `audio_channel_count` = N, its output values can range from `1` to `N`.',
        readOnly: true,
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const LongRunningRecognizeResponseSchema = t.Object(
  {
    results: t.ReadonlyOptional(
      t.Array(SpeechRecognitionResultSchema, {
        description:
          'Output only. Sequential list of transcription results corresponding to sequential portions of audio.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The only message returned to the client by the `LongRunningRecognize` method. It contains the result as zero or more sequential SpeechRecognitionResult messages. It is included in the `result.response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)
