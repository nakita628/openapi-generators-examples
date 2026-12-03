import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      balance_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of Rev.ai API credits remaining in seconds'),
        v.metadata({ examples: [150] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email of developer account'),
        v.metadata({ examples: ['jay@rev.ai'] }),
      ),
    }),
  ),
  v.description('Rev.ai Account Model'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const DescriptionlessJobOptionsSchema = v.intersect([
  v.partial(
    v.object({
      metadata: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
        v.metadata({ examples: ['sample metadata'] }),
      ),
    }),
  ),
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['https://www.example.com/callback'] }),
      ),
    }),
  ),
  v.object({
    custom_vocabulary_id: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['cvgnDwmB6iXevn'] })),
    ),
    delete_after_seconds: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2592000))),
        v.metadata({ examples: [50] }),
      ),
    ),
    filter_profanity: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.metadata({ examples: [true] }),
    ),
    language: v.pipe(
      v.optional(
        v.nullable(
          v.picklist([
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
        ),
        'en',
      ),
      v.metadata({ examples: ['en'] }),
    ),
    media_url: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2048))),
        v.metadata({ examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
      ),
    ),
    remove_disfluencies: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.metadata({ examples: [true] }),
    ),
    skip_diarization: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.metadata({ examples: [true] }),
    ),
    skip_punctuation: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.metadata({ examples: [true] }),
    ),
    speaker_channels_count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(8))),
        v.metadata({ examples: [2] }),
      ),
    ),
  }),
])

export type DescriptionlessJobOptions = v.InferOutput<typeof DescriptionlessJobOptionsSchema>

export const JobSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          callback_url: v.pipe(v.any(), v.description('Callback url provided by the user.')),
          completed_on: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date and time the job was completed, whether successfully or failing, in ISO-8601 UTC form',
            ),
            v.metadata({ examples: ['2018-05-05T23:28:22.29Z'] }),
          ),
          created_on: v.pipe(
            v.string(),
            v.description('The date and time the job was created in ISO-8601 UTC form'),
            v.metadata({ examples: ['2018-05-05T23:23:22.29Z'] }),
          ),
          custom_vocabulary_id: v.pipe(
            v.any(),
            v.description(
              'User-supplied custom vocabulary ID to be used with job for transcription.',
            ),
          ),
          delete_after_seconds: v.pipe(
            v.any(),
            v.description(
              'Amount of time after job completion when job is auto-deleted. Present only when preference set in job request.',
            ),
          ),
          duration_seconds: v.pipe(
            v.nullable(v.number()),
            v.description(
              'Duration of the file in seconds. Null if the file could not be retrieved or there was not a valid media file',
            ),
            v.metadata({ examples: [324.36] }),
          ),
          failure: v.pipe(
            v.nullable(
              v.picklist([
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
            ),
            v.description(
              'Simple reason of why the transcription job failed. Check `failure_detail` for specific details and solutions',
            ),
            v.metadata({ examples: ['download_failure'] }),
          ),
          failure_detail: v.pipe(
            v.nullable(v.string()),
            v.description('Human-readable reason why the job failed'),
            v.metadata({
              examples: ['Failed to download media file. Please check your url and file type'],
            }),
          ),
          filter_profanity: v.pipe(
            v.any(),
            v.description('User-supplied preference on whether to remove explicit words.'),
          ),
          id: v.pipe(
            v.string(),
            v.description('Id of the job'),
            v.metadata({ examples: ['Umx5c6F7pH7r'] }),
          ),
          language: v.pipe(
            v.any(),
            v.description('User-supplied language to transcribe the audio into.'),
          ),
          media_url: v.pipe(
            v.any(),
            v.description(
              'Media url provided by the job submission. Null if the job was provided using a local file.',
            ),
          ),
          metadata: v.pipe(
            v.any(),
            v.description('Optional metadata that was provided during job submission'),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('Name of the file provided. Present when the file name is available'),
            v.metadata({ examples: ['sample_audio.mp3'] }),
          ),
          remove_disfluencies: v.pipe(
            v.any(),
            v.description('User-supplied preference on whether to remove disfluencies.'),
          ),
          skip_diarization: v.pipe(
            v.any(),
            v.description('User-supplied preference on whether to skip diarization.'),
          ),
          skip_punctuation: v.pipe(
            v.any(),
            v.description('User-supplied preference on whether to skip punctuation.'),
          ),
          speaker_channels_count: v.pipe(
            v.any(),
            v.description('User-supplied number of speaker channels in the audio.'),
          ),
          status: v.pipe(
            v.picklist(['in_progress', 'transcribed', 'failed']),
            v.description('Current status of the job'),
            v.metadata({ examples: ['transcribed'] }),
          ),
          type: v.pipe(
            v.literal('async'),
            v.description(
              "Type of speech recognition performed. Currently the only supported values are 'async' for asynchronous jobs and `stream` for streaming jobs",
            ),
            v.metadata({ examples: ['async'] }),
          ),
        }),
      ),
      v.description(
        'Rev.ai Transcription Job\n***\nNote: properties are not displayed in the returned object if they are null\n',
      ),
    ),
    DescriptionlessJobOptionsSchema,
  ]),
  v.metadata({
    examples: [
      {
        created_on: '2018-05-05T23:23:22.29Z',
        delete_after_seconds: 50,
        id: 'Umx5c6F7pH7r',
        status: 'in_progress',
        type: 'async',
      },
    ],
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const SubmitJobOptionsSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        callback_url: v.pipe(
          v.any(),
          v.description('Optional callback url to invoke when processing is complete'),
        ),
        custom_vocabulary_id: v.pipe(
          v.any(),
          v.description(
            '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
          ),
        ),
        delete_after_seconds: v.pipe(
          v.any(),
          v.description(
            'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
          ),
        ),
        filter_profanity: v.pipe(
          v.any(),
          v.description(
            'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
          ),
        ),
        language: v.pipe(
          v.any(),
          v.description(
            'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
          ),
        ),
        metadata: v.pipe(
          v.any(),
          v.description('Optional metadata that was provided during submission'),
        ),
        remove_disfluencies: v.pipe(
          v.any(),
          v.description(
            "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
          ),
        ),
        skip_diarization: v.pipe(
          v.any(),
          v.description('Specify if speaker diarization will be skipped by the speech engine'),
        ),
        skip_punctuation: v.pipe(
          v.any(),
          v.description(
            'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
          ),
        ),
        speaker_channels_count: v.pipe(
          v.any(),
          v.description(
            'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
          ),
        ),
      }),
    ),
    v.description('Rev.ai Job Options Object Model'),
  ),
  v.partial(
    v.object({
      custom_vocabularies: v.pipe(
        v.array(
          v.pipe(
            v.object({
              phrases: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(6000)),
                v.description(
                  'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                ),
                v.metadata({
                  examples: [['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM']],
                }),
              ),
            }),
            v.description(
              'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  ),
  DescriptionlessJobOptionsSchema,
])

export type SubmitJobOptions = v.InferOutput<typeof SubmitJobOptionsSchema>

export const SubmitJobMediaUrlOptionsSchema = v.intersect([
  v.object({
    media_url: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2048)),
      v.description(
        'Direct download media url. Ignored if submitting job from file. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
      ),
      v.metadata({ examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
    ),
  }),
  SubmitJobOptionsSchema,
])

export type SubmitJobMediaUrlOptions = v.InferOutput<typeof SubmitJobMediaUrlOptionsSchema>

export const TranscriptSchema = v.pipe(
  v.partial(
    v.object({
      monologues: v.array(
        v.partial(
          v.object({
            elements: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    confidence: v.pipe(
                      v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                      v.description(
                        'Confidence score of the provided value. If the element `type` is `punct` or `unknown`, confidence will be `null`',
                      ),
                      v.metadata({ examples: [0.85] }),
                    ),
                    ts: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'The timestamp of the beginning of the element relative to the beginning of the audio in seconds (centisecond precision)',
                      ),
                      v.metadata({ examples: [0.75] }),
                    ),
                    ts_end: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'The timestamp of the end of the element relative to the beginning of the audio in seconds (centisecond precision)',
                      ),
                      v.metadata({ examples: [1.25] }),
                    ),
                    type: v.pipe(
                      v.picklist(['text', 'punct', 'unknown']),
                      v.description(
                        'Type of transcript element. If Rev.ai was unable to determine the spoken word, the `type` will be `unknown`.',
                      ),
                      v.metadata({ examples: ['text'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('Value of the transcript element.'),
                      v.metadata({ examples: ['Hello'] }),
                    ),
                  }),
                ),
              ),
              v.description('Array of transcript elements'),
            ),
            speaker: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Id of the speaker of the monologue'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description(
    'Rev.ai Transcript Model\n***\nNote: properties are not displayed in the returned object if they are null\n\nJobs with skip_diarization set to true will only show a single speaker for the entire duration of the transcript.\n',
  ),
)

export type Transcript = v.InferOutput<typeof TranscriptSchema>

export const AcceptCaptionParamsSchema = v.picklist(['application/x-subrip', 'text/vtt'])
export const AcceptTranscriptParamsSchema = v.picklist([
  'application/vnd.rev.transcript.v1.0+json',
  'text/plain',
])
export const JobIdParamsSchema = v.string()

export const AccessTokenSecurityScheme = {
  description:
    'All API requests must be authorized with an `Authorization: Bearer` header\n\n> `-H "Authorization: Bearer $REV_ACCESS_TOKEN"`\n\nDevelopers can obtain their access token from their [settings page](https://rev.ai/access_token). This token need only be generated once and never expires.\n',
  scheme: 'bearer',
  type: 'http',
}

export const CaptionSrtResponse = {
  description: 'Caption in SubRip Text format',
  'x-content': { 'application/x-subrip': { schema: v.string() } },
}
export const CaptionVttResponse = {
  description: 'Caption in Web Video Text Tracks format',
  'x-content': { 'text/vtt': { schema: v.string() } },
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
      schema: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP status code of the error'),
              ),
              title: v.pipe(
                v.string(),
                v.description('Short, human-readable summary of the problem type'),
              ),
              type: v.pipe(v.string(), v.description('URI that identifies the problem')),
            }),
          ),
          v.description('Problem details object returned on errors'),
        ),
        v.partial(
          v.object({
            allowed_values: v.pipe(
              v.array(v.string()),
              v.description('Allowed values for this request'),
            ),
            current_value: v.pipe(v.string(), v.description('Value passed in given request')),
            detail: v.pipe(
              v.string(),
              v.description(
                'Human-readable explanation specific to this occurrence of the problem',
              ),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP status code of the error'),
              ),
              title: v.pipe(
                v.string(),
                v.description('Short, human-readable summary of the problem type'),
              ),
              type: v.pipe(v.string(), v.description('URI that identifies the problem')),
            }),
          ),
          v.description('Problem details object returned on errors'),
        ),
        v.partial(
          v.object({
            allowed_values: v.pipe(
              v.array(v.string()),
              v.description('Allowed values for this request'),
            ),
            current_value: v.pipe(v.string(), v.description('Value passed in given request')),
            detail: v.pipe(
              v.string(),
              v.description(
                'Human-readable explanation specific to this occurrence of the problem',
              ),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP status code of the error'),
              ),
              title: v.pipe(
                v.string(),
                v.description('Short, human-readable summary of the problem type'),
              ),
              type: v.pipe(v.string(), v.description('URI that identifies the problem')),
            }),
          ),
          v.description('Problem details object returned on errors'),
        ),
        v.partial(
          v.object({
            detail: v.pipe(
              v.string(),
              v.description(
                'Human-readable explanation specific to this occurrence of the problem',
              ),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP status code of the error'),
              ),
              title: v.pipe(
                v.string(),
                v.description('Short, human-readable summary of the problem type'),
              ),
              type: v.pipe(v.string(), v.description('URI that identifies the problem')),
            }),
          ),
          v.description('Problem details object returned on errors'),
        ),
        v.partial(
          v.object({
            allowed_values: v.pipe(
              v.array(v.string()),
              v.description('Allowed values for this request'),
            ),
            current_value: v.pipe(v.string(), v.description('Value passed in given request')),
            detail: v.pipe(
              v.string(),
              v.description(
                'Human-readable explanation specific to this occurrence of the problem',
              ),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP status code of the error'),
              ),
              title: v.pipe(
                v.string(),
                v.description('Short, human-readable summary of the problem type'),
              ),
              type: v.pipe(v.string(), v.description('URI that identifies the problem')),
            }),
          ),
          v.description('Problem details object returned on errors'),
        ),
        v.partial(
          v.object({
            allowed_values: v.pipe(
              v.array(v.string()),
              v.description('Allowed values for this request'),
            ),
            current_value: v.pipe(v.string(), v.description('Value passed in given request')),
            detail: v.pipe(
              v.string(),
              v.description(
                'Human-readable explanation specific to this occurrence of the problem',
              ),
            ),
          }),
        ),
      ]),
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
      schema: v.pipe(
        v.partial(
          v.object({
            status: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('HTTP status code of the error'),
            ),
            title: v.pipe(
              v.string(),
              v.description('Short, human-readable summary of the problem type'),
            ),
            type: v.pipe(v.string(), v.description('URI that identifies the problem')),
          }),
        ),
        v.description('Problem details object returned on errors'),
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
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.description('Human-readable explanation specific to this occurrence of the problem'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP status code of the error'),
          ),
          title: v.pipe(
            v.string(),
            v.description('Short, human-readable summary of the problem type'),
          ),
        }),
      ),
    },
  },
  description:
    'Payload Too Large\n***\nOnly returned when job is submitted using a local file as part of `multipart/form-data`. Use a `media_url`\nfor files larger than 2GBs\n',
}
export const TranscriptTextResponse = {
  description: 'Transcript in plain text format',
  'x-content': { 'text/plain': { schema: v.string() } },
}

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
    }),
  ),
  response: v.array(JobSchema),
})

export const postJobsHandler = defineHandler({
  form: v.partial(
    v.object({
      media: v.pipe(
        v.file(),
        v.description(
          'Limited to files less than 2GB in size. If the file is larger than 2GB, submit a transcription job using `media_url`. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
        ),
      ),
      options: v.intersect([
        v.pipe(
          v.partial(
            v.object({
              callback_url: v.pipe(
                v.any(),
                v.description('Optional callback url to invoke when processing is complete'),
              ),
              custom_vocabulary_id: v.pipe(
                v.any(),
                v.description(
                  '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
                ),
              ),
              delete_after_seconds: v.pipe(
                v.any(),
                v.description(
                  'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
                ),
              ),
              filter_profanity: v.pipe(
                v.any(),
                v.description(
                  'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
                ),
              ),
              language: v.pipe(
                v.any(),
                v.description(
                  'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
                ),
              ),
              metadata: v.pipe(
                v.any(),
                v.description('Optional metadata that was provided during submission'),
              ),
              remove_disfluencies: v.pipe(
                v.any(),
                v.description(
                  "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
                ),
              ),
              skip_diarization: v.pipe(
                v.any(),
                v.description(
                  'Specify if speaker diarization will be skipped by the speech engine',
                ),
              ),
              skip_punctuation: v.pipe(
                v.any(),
                v.description(
                  'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
                ),
              ),
              speaker_channels_count: v.pipe(
                v.any(),
                v.description(
                  'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
                ),
              ),
            }),
          ),
          v.description('Rev.ai Job Options Object Model'),
        ),
        v.partial(
          v.object({
            custom_vocabularies: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    phrases: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                        v.minLength(1),
                        v.maxLength(6000),
                      ),
                      v.description(
                        'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                      ),
                      v.metadata({
                        examples: [['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM']],
                      }),
                    ),
                  }),
                  v.description(
                    'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
                  ),
                ),
              ),
              v.minLength(1),
              v.maxLength(50),
            ),
          }),
        ),
        v.intersect([
          v.partial(
            v.object({
              metadata: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
                v.metadata({ examples: ['sample metadata'] }),
              ),
            }),
          ),
          v.partial(
            v.object({
              callback_url: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['https://www.example.com/callback'] }),
              ),
            }),
          ),
          v.object({
            custom_vocabulary_id: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['cvgnDwmB6iXevn'] })),
            ),
            delete_after_seconds: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0, maximum: 2592000 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                      v.maxValue(2592000),
                    ),
                  ),
                ),
                v.metadata({ examples: [50] }),
              ),
            ),
            filter_profanity: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                ),
                'false',
              ),
              v.metadata({ examples: [true] }),
            ),
            language: v.pipe(
              v.optional(
                v.nullable(
                  v.picklist([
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
                ),
                'en',
              ),
              v.metadata({ examples: ['en'] }),
            ),
            media_url: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(2048))),
                v.metadata({ examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] }),
              ),
            ),
            remove_disfluencies: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                ),
                'false',
              ),
              v.metadata({ examples: [true] }),
            ),
            skip_diarization: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                ),
                'false',
              ),
              v.metadata({ examples: [true] }),
            ),
            skip_punctuation: v.pipe(
              v.optional(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                ),
                'false',
              ),
              v.metadata({ examples: [true] }),
            ),
            speaker_channels_count: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 8 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(8),
                    ),
                  ),
                ),
                v.metadata({ examples: [2] }),
              ),
            ),
          }),
        ]),
      ]),
    }),
  ),
  json: SubmitJobMediaUrlOptionsSchema,
  response: JobSchema,
})

export const getJobsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: JobSchema,
})

export const deleteJobsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getJobsIdCaptionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      speaker_channel: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.picklist(['application/x-subrip', 'text/vtt']) })),
})

export const getJobsIdTranscriptHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(
    v.object({ accept: v.picklist(['application/vnd.rev.transcript.v1.0+json', 'text/plain']) }),
  ),
  response: TranscriptSchema,
})
