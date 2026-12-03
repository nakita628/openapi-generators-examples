import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AccountSchema = Type.Object(
  {
    balance_seconds: Type.Optional(
      Type.Integer({
        description: 'Amount of Rev.ai API credits remaining in seconds',
        examples: [150],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of developer account', examples: ['jay@rev.ai'] }),
    ),
  },
  { ref: 'Account', description: 'Rev.ai Account Model' },
)

export type Account = Static<typeof AccountSchema>

export const DescriptionlessJobOptionsSchema = Type.Intersect(
  [
    Type.Object({
      metadata: Type.Optional(
        Type.Union([Type.String({ maxLength: 512, examples: ['sample metadata'] }), Type.Null()]),
      ),
    }),
    Type.Object({
      callback_url: Type.Optional(
        Type.Union([Type.String({ examples: ['https://www.example.com/callback'] }), Type.Null()]),
      ),
    }),
    Type.Object({
      custom_vocabulary_id: Type.Optional(
        Type.Union([Type.String({ examples: ['cvgnDwmB6iXevn'] }), Type.Null()]),
      ),
      delete_after_seconds: Type.Optional(
        Type.Union([Type.Integer({ minimum: 0, maximum: 2592000, examples: [50] }), Type.Null()]),
      ),
      filter_profanity: Type.Optional(
        Type.Union([Type.Boolean({ examples: [true], default: false }), Type.Null()]),
      ),
      language: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('en'),
              Type.Literal('ar'),
              Type.Literal('bg'),
              Type.Literal('ca'),
              Type.Literal('cmn'),
              Type.Literal('cs'),
              Type.Literal('da'),
              Type.Literal('de'),
              Type.Literal('el'),
              Type.Literal('es'),
              Type.Literal('fi'),
              Type.Literal('fr'),
              Type.Literal('hi'),
              Type.Literal('hr'),
              Type.Literal('hu'),
              Type.Literal('it'),
              Type.Literal('ja'),
              Type.Literal('ko'),
              Type.Literal('lt'),
              Type.Literal('lv'),
              Type.Literal('ms'),
              Type.Literal('nl'),
              Type.Literal('no'),
              Type.Literal('pl'),
              Type.Literal('pt'),
              Type.Literal('ro'),
              Type.Literal('ru'),
              Type.Literal('sk'),
              Type.Literal('sl'),
              Type.Literal('sv'),
              Type.Literal('tr'),
            ],
            { examples: ['en'], default: 'en' },
          ),
          Type.Null(),
        ]),
      ),
      media_url: Type.Optional(
        Type.Union([
          Type.String({ maxLength: 2048, examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
          Type.Null(),
        ]),
      ),
      remove_disfluencies: Type.Optional(
        Type.Union([Type.Boolean({ examples: [true], default: false }), Type.Null()]),
      ),
      skip_diarization: Type.Optional(
        Type.Union([Type.Boolean({ examples: [true], default: false }), Type.Null()]),
      ),
      skip_punctuation: Type.Optional(
        Type.Union([Type.Boolean({ examples: [true], default: false }), Type.Null()]),
      ),
      speaker_channels_count: Type.Optional(
        Type.Union([Type.Integer({ minimum: 1, maximum: 8, examples: [2] }), Type.Null()]),
      ),
    }),
  ],
  { ref: 'DescriptionlessJobOptions' },
)

export type DescriptionlessJobOptions = Static<typeof DescriptionlessJobOptionsSchema>

export const JobSchema = Type.Intersect(
  [
    Type.Object(
      {
        callback_url: Type.Optional(
          Type.Any({ description: 'Callback url provided by the user.' }),
        ),
        completed_on: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The date and time the job was completed, whether successfully or failing, in ISO-8601 UTC form',
              examples: ['2018-05-05T23:28:22.29Z'],
            }),
            Type.Null(),
          ]),
        ),
        created_on: Type.Optional(
          Type.String({
            description: 'The date and time the job was created in ISO-8601 UTC form',
            examples: ['2018-05-05T23:23:22.29Z'],
          }),
        ),
        custom_vocabulary_id: Type.Optional(
          Type.Any({
            description:
              'User-supplied custom vocabulary ID to be used with job for transcription.',
          }),
        ),
        delete_after_seconds: Type.Optional(
          Type.Any({
            description:
              'Amount of time after job completion when job is auto-deleted. Present only when preference set in job request.',
          }),
        ),
        duration_seconds: Type.Optional(
          Type.Union([
            Type.Number({
              description:
                'Duration of the file in seconds. Null if the file could not be retrieved or there was not a valid media file',
              examples: [324.36],
            }),
            Type.Null(),
          ]),
        ),
        failure: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('internal_processing'),
                Type.Literal('download_failure'),
                Type.Literal('duration_exceeded'),
                Type.Literal('duration_too_short'),
                Type.Literal('invalid_media'),
                Type.Literal('empty_media'),
                Type.Literal('transcription'),
                Type.Literal('insufficient_balance'),
                Type.Literal('invoicing_limit_exceeded'),
              ],
              {
                description:
                  'Simple reason of why the transcription job failed. Check `failure_detail` for specific details and solutions',
                examples: ['download_failure'],
              },
            ),
            Type.Null(),
          ]),
        ),
        failure_detail: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Human-readable reason why the job failed',
              examples: ['Failed to download media file. Please check your url and file type'],
            }),
            Type.Null(),
          ]),
        ),
        filter_profanity: Type.Optional(
          Type.Any({
            description: 'User-supplied preference on whether to remove explicit words.',
          }),
        ),
        id: Type.Optional(
          Type.String({ description: 'Id of the job', examples: ['Umx5c6F7pH7r'] }),
        ),
        language: Type.Optional(
          Type.Any({ description: 'User-supplied language to transcribe the audio into.' }),
        ),
        media_url: Type.Optional(
          Type.Any({
            description:
              'Media url provided by the job submission. Null if the job was provided using a local file.',
          }),
        ),
        metadata: Type.Optional(
          Type.Any({ description: 'Optional metadata that was provided during job submission' }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Name of the file provided. Present when the file name is available',
              examples: ['sample_audio.mp3'],
            }),
            Type.Null(),
          ]),
        ),
        remove_disfluencies: Type.Optional(
          Type.Any({ description: 'User-supplied preference on whether to remove disfluencies.' }),
        ),
        skip_diarization: Type.Optional(
          Type.Any({ description: 'User-supplied preference on whether to skip diarization.' }),
        ),
        skip_punctuation: Type.Optional(
          Type.Any({ description: 'User-supplied preference on whether to skip punctuation.' }),
        ),
        speaker_channels_count: Type.Optional(
          Type.Any({ description: 'User-supplied number of speaker channels in the audio.' }),
        ),
        status: Type.Optional(
          Type.Union(
            [Type.Literal('in_progress'), Type.Literal('transcribed'), Type.Literal('failed')],
            { description: 'Current status of the job', examples: ['transcribed'] },
          ),
        ),
        type: Type.Optional(
          Type.Literal('async', {
            description:
              "Type of speech recognition performed. Currently the only supported values are 'async' for asynchronous jobs and `stream` for streaming jobs",
            examples: ['async'],
          }),
        ),
      },
      {
        description:
          'Rev.ai Transcription Job\n***\nNote: properties are not displayed in the returned object if they are null\n',
      },
    ),
    DescriptionlessJobOptionsSchema,
  ],
  {
    ref: 'Job',
    examples: [
      {
        created_on: '2018-05-05T23:23:22.29Z',
        delete_after_seconds: 50,
        id: 'Umx5c6F7pH7r',
        status: 'in_progress',
        type: 'async',
      },
    ],
  },
)

export type Job = Static<typeof JobSchema>

export const SubmitJobOptionsSchema = Type.Intersect(
  [
    Type.Object(
      {
        callback_url: Type.Optional(
          Type.Any({ description: 'Optional callback url to invoke when processing is complete' }),
        ),
        custom_vocabulary_id: Type.Optional(
          Type.Any({
            description:
              '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
          }),
        ),
        delete_after_seconds: Type.Optional(
          Type.Any({
            description:
              'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
          }),
        ),
        filter_profanity: Type.Optional(
          Type.Any({
            description:
              'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
          }),
        ),
        language: Type.Optional(
          Type.Any({
            description:
              'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
          }),
        ),
        metadata: Type.Optional(
          Type.Any({ description: 'Optional metadata that was provided during submission' }),
        ),
        remove_disfluencies: Type.Optional(
          Type.Any({
            description:
              "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
          }),
        ),
        skip_diarization: Type.Optional(
          Type.Any({
            description: 'Specify if speaker diarization will be skipped by the speech engine',
          }),
        ),
        skip_punctuation: Type.Optional(
          Type.Any({
            description:
              'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
          }),
        ),
        speaker_channels_count: Type.Optional(
          Type.Any({
            description:
              'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
          }),
        ),
      },
      { description: 'Rev.ai Job Options Object Model' },
    ),
    Type.Object({
      custom_vocabularies: Type.Optional(
        Type.Array(
          Type.Object(
            {
              phrases: Type.Array(Type.String(), {
                minItems: 1,
                maxItems: 6000,
                description:
                  'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                examples: [['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM']],
              }),
            },
            {
              description:
                'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
            },
          ),
          { minItems: 1, maxItems: 50 },
        ),
      ),
    }),
    DescriptionlessJobOptionsSchema,
  ],
  { ref: 'SubmitJobOptions' },
)

export type SubmitJobOptions = Static<typeof SubmitJobOptionsSchema>

export const SubmitJobMediaUrlOptionsSchema = Type.Intersect(
  [
    Type.Object({
      media_url: Type.String({
        maxLength: 2048,
        description:
          'Direct download media url. Ignored if submitting job from file. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
        examples: ['https://www.rev.ai/FTC_Sample_1.mp3'],
      }),
    }),
    SubmitJobOptionsSchema,
  ],
  { ref: 'SubmitJobMediaUrlOptions' },
)

export type SubmitJobMediaUrlOptions = Static<typeof SubmitJobMediaUrlOptionsSchema>

export const TranscriptSchema = Type.Object(
  {
    monologues: Type.Optional(
      Type.Array(
        Type.Object({
          elements: Type.Optional(
            Type.Array(
              Type.Object({
                confidence: Type.Optional(
                  Type.Union([
                    Type.Number({
                      minimum: 0,
                      maximum: 1,
                      description:
                        'Confidence score of the provided value. If the element `type` is `punct` or `unknown`, confidence will be `null`',
                      examples: [0.85],
                    }),
                    Type.Null(),
                  ]),
                ),
                ts: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description:
                        'The timestamp of the beginning of the element relative to the beginning of the audio in seconds (centisecond precision)',
                      examples: [0.75],
                    }),
                    Type.Null(),
                  ]),
                ),
                ts_end: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description:
                        'The timestamp of the end of the element relative to the beginning of the audio in seconds (centisecond precision)',
                      examples: [1.25],
                    }),
                    Type.Null(),
                  ]),
                ),
                type: Type.Optional(
                  Type.Union(
                    [Type.Literal('text'), Type.Literal('punct'), Type.Literal('unknown')],
                    {
                      description:
                        'Type of transcript element. If Rev.ai was unable to determine the spoken word, the `type` will be `unknown`.',
                      examples: ['text'],
                    },
                  ),
                ),
                value: Type.Optional(
                  Type.String({
                    description: 'Value of the transcript element.',
                    examples: ['Hello'],
                  }),
                ),
              }),
              { description: 'Array of transcript elements' },
            ),
          ),
          speaker: Type.Optional(
            Type.Integer({ description: 'Id of the speaker of the monologue', examples: [1] }),
          ),
        }),
      ),
    ),
  },
  {
    ref: 'Transcript',
    description:
      'Rev.ai Transcript Model\n***\nNote: properties are not displayed in the returned object if they are null\n\nJobs with skip_diarization set to true will only show a single speaker for the entire duration of the transcript.\n',
  },
)

export type Transcript = Static<typeof TranscriptSchema>

export const AcceptCaptionParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('application/x-subrip'), Type.Literal('text/vtt')])),
)
export const AcceptTranscriptParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('application/vnd.rev.transcript.v1.0+json'),
      Type.Literal('text/plain'),
    ]),
  ),
)
export const JobIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AccessTokenSecurityScheme = {
  description:
    'All API requests must be authorized with an `Authorization: Bearer` header\n\n> `-H "Authorization: Bearer $REV_ACCESS_TOKEN"`\n\nDevelopers can obtain their access token from their [settings page](https://rev.ai/access_token). This token need only be generated once and never expires.\n',
  scheme: 'bearer',
  type: 'http',
}

export const CaptionSrtResponse = {
  description: 'Caption in SubRip Text format',
  'x-content': { 'application/x-subrip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
export const CaptionVttResponse = {
  description: 'Caption in Web Video Text Tracks format',
  'x-content': { 'text/vtt': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object(
              {
                status: Type.Optional(
                  Type.Integer({ description: 'HTTP status code of the error' }),
                ),
                title: Type.Optional(
                  Type.String({ description: 'Short, human-readable summary of the problem type' }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'URI that identifies the problem' }),
                ),
              },
              { description: 'Problem details object returned on errors' },
            ),
            Type.Object({
              allowed_values: Type.Optional(
                Type.Array(Type.String(), { description: 'Allowed values for this request' }),
              ),
              current_value: Type.Optional(
                Type.String({ description: 'Value passed in given request' }),
              ),
              detail: Type.Optional(
                Type.String({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              ),
            }),
          ]),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object(
              {
                status: Type.Optional(
                  Type.Integer({ description: 'HTTP status code of the error' }),
                ),
                title: Type.Optional(
                  Type.String({ description: 'Short, human-readable summary of the problem type' }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'URI that identifies the problem' }),
                ),
              },
              { description: 'Problem details object returned on errors' },
            ),
            Type.Object({
              allowed_values: Type.Optional(
                Type.Array(Type.String(), { description: 'Allowed values for this request' }),
              ),
              current_value: Type.Optional(
                Type.String({ description: 'Value passed in given request' }),
              ),
              detail: Type.Optional(
                Type.String({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              ),
            }),
          ]),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object(
              {
                status: Type.Optional(
                  Type.Integer({ description: 'HTTP status code of the error' }),
                ),
                title: Type.Optional(
                  Type.String({ description: 'Short, human-readable summary of the problem type' }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'URI that identifies the problem' }),
                ),
              },
              { description: 'Problem details object returned on errors' },
            ),
            Type.Object({
              detail: Type.Optional(
                Type.String({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              ),
            }),
          ]),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object(
              {
                status: Type.Optional(
                  Type.Integer({ description: 'HTTP status code of the error' }),
                ),
                title: Type.Optional(
                  Type.String({ description: 'Short, human-readable summary of the problem type' }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'URI that identifies the problem' }),
                ),
              },
              { description: 'Problem details object returned on errors' },
            ),
            Type.Object({
              allowed_values: Type.Optional(
                Type.Array(Type.String(), { description: 'Allowed values for this request' }),
              ),
              current_value: Type.Optional(
                Type.String({ description: 'Value passed in given request' }),
              ),
              detail: Type.Optional(
                Type.String({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              ),
            }),
          ]),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object(
              {
                status: Type.Optional(
                  Type.Integer({ description: 'HTTP status code of the error' }),
                ),
                title: Type.Optional(
                  Type.String({ description: 'Short, human-readable summary of the problem type' }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'URI that identifies the problem' }),
                ),
              },
              { description: 'Problem details object returned on errors' },
            ),
            Type.Object({
              allowed_values: Type.Optional(
                Type.Array(Type.String(), { description: 'Allowed values for this request' }),
              ),
              current_value: Type.Optional(
                Type.String({ description: 'Value passed in given request' }),
              ),
              detail: Type.Optional(
                Type.String({
                  description:
                    'Human-readable explanation specific to this occurrence of the problem',
                }),
              ),
            }),
          ]),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              status: Type.Optional(Type.Integer({ description: 'HTTP status code of the error' })),
              title: Type.Optional(
                Type.String({ description: 'Short, human-readable summary of the problem type' }),
              ),
              type: Type.Optional(Type.String({ description: 'URI that identifies the problem' })),
            },
            { description: 'Problem details object returned on errors' },
          ),
        ),
      ),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.Optional(
              Type.String({
                description:
                  'Human-readable explanation specific to this occurrence of the problem',
              }),
            ),
            status: Type.Optional(Type.Integer({ description: 'HTTP status code of the error' })),
            title: Type.Optional(
              Type.String({ description: 'Short, human-readable summary of the problem type' }),
            ),
          }),
        ),
      ),
    },
  },
  description:
    'Payload Too Large\n***\nOnly returned when job is submitted using a local file as part of `multipart/form-data`. Use a `media_url`\nfor files larger than 2GBs\n',
}
export const TranscriptTextResponse = {
  description: 'Transcript in plain text format',
  'x-content': { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
