import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  balance_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount of Rev.ai API credits remaining in seconds',
      jsonSchemaExamples: [150],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of developer account',
      jsonSchemaExamples: ['jay@rev.ai'],
    }),
  ),
}).annotate({ description: 'Rev.ai Account Model' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const DescriptionlessJobOptionsSchema = Schema.Struct({
  ...Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['sample metadata'] }),
    ),
  }).fields,
  ...Schema.Struct({
    callback_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['https://www.example.com/callback'],
      }),
    ),
  }).fields,
  ...Schema.Struct({
    custom_vocabulary_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['cvgnDwmB6iXevn'] }),
    ),
    delete_after_seconds: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(2592000),
        ),
      ).annotate({ jsonSchemaExamples: [50] }),
    ),
    filter_profanity: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ jsonSchemaExamples: [true] }),
    language: Schema.NullOr(
      Schema.Literals([
        'en',
        'ar',
        'bg',
        'ca',
        'cmn',
        'cs',
        'da',
        'de',
        'el',
        'es',
        'fi',
        'fr',
        'hi',
        'hr',
        'hu',
        'it',
        'ja',
        'ko',
        'lt',
        'lv',
        'ms',
        'nl',
        'no',
        'pl',
        'pt',
        'ro',
        'ru',
        'sk',
        'sl',
        'sv',
        'tr',
      ]),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
      .annotate({ jsonSchemaExamples: ['en'] }),
    media_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
    ),
    remove_disfluencies: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ jsonSchemaExamples: [true] }),
    skip_diarization: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ jsonSchemaExamples: [true] }),
    skip_punctuation: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({ jsonSchemaExamples: [true] }),
    speaker_channels_count: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(8),
        ),
      ).annotate({ jsonSchemaExamples: [2] }),
    ),
  }).fields,
})

export type DescriptionlessJobOptions = Schema.Schema.Type<typeof DescriptionlessJobOptionsSchema>

export const JobSchema = (() => {
  const M0 = Schema.Struct({
    callback_url: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'Callback url provided by the user.' }),
    ),
    completed_on: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The date and time the job was completed, whether successfully or failing, in ISO-8601 UTC form',
        jsonSchemaExamples: ['2018-05-05T23:28:22.29Z'],
      }),
    ),
    created_on: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date and time the job was created in ISO-8601 UTC form',
        jsonSchemaExamples: ['2018-05-05T23:23:22.29Z'],
      }),
    ),
    custom_vocabulary_id: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied custom vocabulary ID to be used with job for transcription.',
      }),
    ),
    delete_after_seconds: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Amount of time after job completion when job is auto-deleted. Present only when preference set in job request.',
      }),
    ),
    duration_seconds: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Duration of the file in seconds. Null if the file could not be retrieved or there was not a valid media file',
        jsonSchemaExamples: [324.36],
      }),
    ),
    failure: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'internal_processing',
          'download_failure',
          'duration_exceeded',
          'duration_too_short',
          'invalid_media',
          'empty_media',
          'transcription',
          'insufficient_balance',
          'invoicing_limit_exceeded',
        ]),
      ).annotate({
        description:
          'Simple reason of why the transcription job failed. Check `failure_detail` for specific details and solutions',
        jsonSchemaExamples: ['download_failure'],
      }),
    ),
    failure_detail: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Human-readable reason why the job failed',
        jsonSchemaExamples: ['Failed to download media file. Please check your url and file type'],
      }),
    ),
    filter_profanity: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied preference on whether to remove explicit words.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Id of the job',
        jsonSchemaExamples: ['Umx5c6F7pH7r'],
      }),
    ),
    language: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied language to transcribe the audio into.',
      }),
    ),
    media_url: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Media url provided by the job submission. Null if the job was provided using a local file.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional metadata that was provided during job submission',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the file provided. Present when the file name is available',
        jsonSchemaExamples: ['sample_audio.mp3'],
      }),
    ),
    remove_disfluencies: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied preference on whether to remove disfluencies.',
      }),
    ),
    skip_diarization: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied preference on whether to skip diarization.',
      }),
    ),
    skip_punctuation: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied preference on whether to skip punctuation.',
      }),
    ),
    speaker_channels_count: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'User-supplied number of speaker channels in the audio.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['in_progress', 'transcribed', 'failed']).annotate({
        description: 'Current status of the job',
        jsonSchemaExamples: ['transcribed'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('async').annotate({
        description:
          "Type of speech recognition performed. Currently the only supported values are 'async' for asynchronous jobs and `stream` for streaming jobs",
        jsonSchemaExamples: ['async'],
      }),
    ),
  }).annotate({
    description:
      'Rev.ai Transcription Job\n***\nNote: properties are not displayed in the returned object if they are null\n',
  })
  const M1 = DescriptionlessJobOptionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  jsonSchemaExamples: [
    {
      created_on: '2018-05-05T23:23:22.29Z',
      delete_after_seconds: 50,
      id: 'Umx5c6F7pH7r',
      status: 'in_progress',
      type: 'async',
    },
  ],
})

export type Job = Schema.Schema.Type<typeof JobSchema>

export const SubmitJobOptionsSchema = (() => {
  const M0 = Schema.Struct({
    callback_url: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional callback url to invoke when processing is complete',
      }),
    ),
    custom_vocabulary_id: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
      }),
    ),
    delete_after_seconds: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
      }),
    ),
    filter_profanity: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
      }),
    ),
    language: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Optional metadata that was provided during submission',
      }),
    ),
    remove_disfluencies: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
      }),
    ),
    skip_diarization: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Specify if speaker diarization will be skipped by the speech engine',
      }),
    ),
    skip_punctuation: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
      }),
    ),
    speaker_channels_count: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
      }),
    ),
  }).annotate({ description: 'Rev.ai Job Options Object Model' })
  const M1 = Schema.Struct({
    custom_vocabularies: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          phrases: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(6000))
            .annotate({
              description:
                'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
              jsonSchemaExamples: [['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM']],
            }),
        }).annotate({
          description:
            'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
        }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
    ),
  })
  const M2 = DescriptionlessJobOptionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubmitJobOptions = Schema.Schema.Type<typeof SubmitJobOptionsSchema>

export const SubmitJobMediaUrlOptionsSchema = (() => {
  const M0 = Schema.Struct({
    media_url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        'Direct download media url. Ignored if submitting job from file. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
      jsonSchemaExamples: ['https://www.rev.ai/FTC_Sample_1.mp3'],
    }),
  })
  const M1 = SubmitJobOptionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubmitJobMediaUrlOptions = Schema.Schema.Type<typeof SubmitJobMediaUrlOptionsSchema>

export const TranscriptSchema = Schema.Struct({
  monologues: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        elements: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              confidence: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ).annotate({
                  description:
                    'Confidence score of the provided value. If the element `type` is `punct` or `unknown`, confidence will be `null`',
                  jsonSchemaExamples: [0.85],
                }),
              ),
              ts: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({
                  description:
                    'The timestamp of the beginning of the element relative to the beginning of the audio in seconds (centisecond precision)',
                  jsonSchemaExamples: [0.75],
                }),
              ),
              ts_end: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({
                  description:
                    'The timestamp of the end of the element relative to the beginning of the audio in seconds (centisecond precision)',
                  jsonSchemaExamples: [1.25],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['text', 'punct', 'unknown']).annotate({
                  description:
                    'Type of transcript element. If Rev.ai was unable to determine the spoken word, the `type` will be `unknown`.',
                  jsonSchemaExamples: ['text'],
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Value of the transcript element.',
                  jsonSchemaExamples: ['Hello'],
                }),
              ),
            }),
          ).annotate({ description: 'Array of transcript elements' }),
        ),
        speaker: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Id of the speaker of the monologue',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ),
  ),
}).annotate({
  description:
    'Rev.ai Transcript Model\n***\nNote: properties are not displayed in the returned object if they are null\n\nJobs with skip_diarization set to true will only show a single speaker for the entire duration of the transcript.\n',
})

export type Transcript = Schema.Schema.Type<typeof TranscriptSchema>

export const AcceptCaptionParamsSchema = Schema.Literals(['application/x-subrip', 'text/vtt'])
export const AcceptTranscriptParamsSchema = Schema.Literals([
  'application/vnd.rev.transcript.v1.0+json',
  'text/plain',
])
export const JobIdParamsSchema = Schema.String

export const AccessTokenSecurityScheme = {
  description:
    'All API requests must be authorized with an `Authorization: Bearer` header\n\n> `-H "Authorization: Bearer $REV_ACCESS_TOKEN"`\n\nDevelopers can obtain their access token from their [settings page](https://rev.ai/access_token). This token need only be generated once and never expires.\n',
  scheme: 'bearer',
  type: 'http',
}

export const CaptionSrtResponse = {
  description: 'Caption in SubRip Text format',
  'x-content': { 'application/x-subrip': { schema: Schema.String } },
}
export const CaptionVttResponse = {
  description: 'Caption in Web Video Text Tracks format',
  'x-content': { 'text/vtt': { schema: Schema.String } },
}
export const InvalidCaptionFormatResponse = {
  content: {
    'application/problem+json': {
      example: {
        allowed_values: ['application/x-subrip', 'text/vtt'],
        current_value: '*/*',
        detail: 'Unsupported value */*',
        status: 406,
        title: 'Output format is not supported',
        type: 'https://www.rev.ai/api/v1/errors/unsupported-output-format',
      },
      schema: Schema.Struct({
        ...Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code of the error',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short, human-readable summary of the problem type',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URI that identifies the problem' }),
          ),
        }).annotate({ description: 'Problem details object returned on errors' }).fields,
        ...Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed values for this request',
            }),
          ),
          current_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value passed in given request' }),
          ),
          detail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            }),
          ),
        }).fields,
      }),
    },
  },
  description: 'Invalid Caption Format',
}
export const InvalidDeletionStateResponse = {
  content: {
    'application/problem+json': {
      example: {
        allowed_values: ['transcribed', 'failed'],
        current_value: 'in_progress',
        detail: 'Job is in invalid state to be deleted',
        status: 409,
        title: 'Job is in invalid state',
        type: 'https://rev.ai/api/v1/errors/invalid-job-state',
      },
      schema: Schema.Struct({
        ...Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code of the error',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short, human-readable summary of the problem type',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URI that identifies the problem' }),
          ),
        }).annotate({ description: 'Problem details object returned on errors' }).fields,
        ...Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed values for this request',
            }),
          ),
          current_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value passed in given request' }),
          ),
          detail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            }),
          ),
        }).fields,
      }),
    },
  },
  description: 'Invalid Deletion State\n',
}
export const InvalidJobPropertyCaptionsResponse = {
  content: {
    'application/problem+json': {
      example: {
        detail: 'Job with speaker channels provided are not supported for retrieving captions',
        status: 405,
        title: 'Job contains unsupported properties',
        type: 'https://rev.ai/api/v1/errors/invalid-job-properties',
      },
      schema: Schema.Struct({
        ...Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code of the error',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short, human-readable summary of the problem type',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URI that identifies the problem' }),
          ),
        }).annotate({ description: 'Problem details object returned on errors' }).fields,
        ...Schema.Struct({
          detail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            }),
          ),
        }).fields,
      }),
    },
  },
  description: 'Invalid Job Property',
}
export const InvalidJobStateResponse = {
  content: {
    'application/problem+json': {
      example: {
        allowed_values: ['transcribed'],
        current_value: 'in_progress',
        detail: 'Job is in progress or failed',
        status: 409,
        title: 'Job is in invalid state',
        type: 'https://rev.ai/api/v1/errors/invalid-job-state',
      },
      schema: Schema.Struct({
        ...Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code of the error',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short, human-readable summary of the problem type',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URI that identifies the problem' }),
          ),
        }).annotate({ description: 'Problem details object returned on errors' }).fields,
        ...Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed values for this request',
            }),
          ),
          current_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value passed in given request' }),
          ),
          detail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            }),
          ),
        }).fields,
      }),
    },
  },
  description:
    'Invalid Job State\n***\nIn case of failure, more details can be found at [`GET /jobs/{id}`](#operation/GetJobById)\n',
}
export const InvalidTranscriptFormatResponse = {
  content: {
    'application/problem+json': {
      example: {
        allowed_values: ['text/plain', 'application/vnd.rev.transcript.v1.0+json'],
        current_value: '*/*',
        detail: 'Unsupported value */*',
        status: 406,
        title: 'Output format is not supported',
        type: 'https://www.rev.ai/api/v1/errors/unsupported-output-format',
      },
      schema: Schema.Struct({
        ...Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code of the error',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short, human-readable summary of the problem type',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URI that identifies the problem' }),
          ),
        }).annotate({ description: 'Problem details object returned on errors' }).fields,
        ...Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed values for this request',
            }),
          ),
          current_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value passed in given request' }),
          ),
          detail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            }),
          ),
        }).fields,
      }),
    },
  },
  description: 'Invalid Transcript Format',
}
export const JobNotFoundResponse = {
  content: {
    'application/problem+json': {
      example: {
        status: 404,
        title: 'could not find job',
        type: 'https://www.rev.ai/api/v1/errors/job-not-found',
      },
      schema: Schema.Struct({
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code of the error',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Short, human-readable summary of the problem type',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'URI that identifies the problem' }),
        ),
      }).annotate({ description: 'Problem details object returned on errors' }),
    },
  },
  description: 'Job Not Found',
}
export const PayloadTooLargeResponse = {
  content: {
    'application/problem+json': {
      example: {
        detail: 'Submitted payload exceeds maximum allowed file size',
        status: 413,
        title: 'Payload Too Large',
      },
      schema: Schema.Struct({
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Human-readable explanation specific to this occurrence of the problem',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTP status code of the error',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Short, human-readable summary of the problem type',
          }),
        ),
      }),
    },
  },
  description:
    'Payload Too Large\n***\nOnly returned when job is submitted using a local file as part of `multipart/form-data`. Use a `media_url`\nfor files larger than 2GBs\n',
}
export const TranscriptTextResponse = {
  description: 'Transcript in plain text format',
  'x-content': { 'text/plain': { schema: Schema.String } },
}

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(JobSchema)),
})

export const postJobsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      media: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Limited to files less than 2GB in size. If the file is larger than 2GB, submit a transcription job using `media_url`. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
        }),
      ),
      options: Schema.Struct({
        ...Schema.Struct({
          callback_url: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional callback url to invoke when processing is complete',
            }),
          ),
          custom_vocabulary_id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
            }),
          ),
          delete_after_seconds: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
            }),
          ),
          filter_profanity: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
            }),
          ),
          language: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional metadata that was provided during submission',
            }),
          ),
          remove_disfluencies: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
            }),
          ),
          skip_diarization: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Specify if speaker diarization will be skipped by the speech engine',
            }),
          ),
          skip_punctuation: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
            }),
          ),
          speaker_channels_count: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
            }),
          ),
        }).annotate({ description: 'Rev.ai Job Options Object Model' }).fields,
        ...Schema.Struct({
          custom_vocabularies: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    phrases: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String).check(
                          Schema.isMinLength(1),
                          Schema.isMaxLength(6000),
                        ),
                      ),
                    ).annotate({
                      description:
                        'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                      jsonSchemaExamples: [
                        ['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM'],
                      ],
                    }),
                  }).annotate({
                    description:
                      'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
                  }),
                ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
              ),
            ),
          ),
        }).fields,
        ...Schema.Struct({
          ...Schema.Struct({
            metadata: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['sample metadata'] }),
            ),
          }).fields,
          ...Schema.Struct({
            callback_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                jsonSchemaExamples: ['https://www.example.com/callback'],
              }),
            ),
          }).fields,
          ...Schema.Struct({
            custom_vocabulary_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['cvgnDwmB6iXevn'] }),
            ),
            delete_after_seconds: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(2592000),
                      ),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [50] }),
            ),
            filter_profanity: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ jsonSchemaExamples: [true] }),
            language: Schema.NullOr(
              Schema.Literals([
                'en',
                'ar',
                'bg',
                'ca',
                'cmn',
                'cs',
                'da',
                'de',
                'el',
                'es',
                'fi',
                'fr',
                'hi',
                'hr',
                'hu',
                'it',
                'ja',
                'ko',
                'lt',
                'lv',
                'ms',
                'nl',
                'no',
                'pl',
                'pt',
                'ro',
                'ru',
                'sk',
                'sl',
                'sv',
                'tr',
              ]),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('en')))
              .annotate({ jsonSchemaExamples: ['en'] }),
            media_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ),
              ).annotate({ jsonSchemaExamples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
            ),
            remove_disfluencies: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ jsonSchemaExamples: [true] }),
            skip_diarization: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ jsonSchemaExamples: [true] }),
            skip_punctuation: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
              ),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ jsonSchemaExamples: [true] }),
            speaker_channels_count: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.NullOr(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(8),
                      ),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [2] }),
            ),
          }).fields,
        }).fields,
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitJobMediaUrlOptionsSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const deleteJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getJobsIdCaptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      speaker_channel: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.Literals(['application/x-subrip', 'text/vtt'])),
    }),
  ),
})

export const getJobsIdTranscriptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(
        Schema.Literals(['application/vnd.rev.transcript.v1.0+json', 'text/plain']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TranscriptSchema),
})
