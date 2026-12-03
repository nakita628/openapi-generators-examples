import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    balance_seconds: z
      .int()
      .meta({ description: 'Amount of Rev.ai API credits remaining in seconds', examples: [150] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of developer account', examples: ['jay@rev.ai'] })
      .exactOptional(),
  })
  .meta({ description: 'Rev.ai Account Model' })

export type Account = z.infer<typeof AccountSchema>

export const DescriptionlessJobOptionsSchema = z.intersection(
  z.intersection(
    z.object({
      metadata: z
        .string()
        .max(512)
        .nullable()
        .meta({ examples: ['sample metadata'] })
        .exactOptional(),
    }),
    z.object({
      callback_url: z
        .string()
        .nullable()
        .meta({ examples: ['https://www.example.com/callback'] })
        .exactOptional(),
    }),
  ),
  z.object({
    custom_vocabulary_id: z
      .string()
      .nullable()
      .meta({ examples: ['cvgnDwmB6iXevn'] })
      .exactOptional(),
    delete_after_seconds: z
      .int()
      .min(0)
      .max(2592000)
      .nullable()
      .meta({ examples: [50] })
      .exactOptional(),
    filter_profanity: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    language: z
      .enum([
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
      ])
      .nullable()
      .default('en')
      .meta({ examples: ['en'] })
      .exactOptional(),
    media_url: z
      .string()
      .max(2048)
      .nullable()
      .meta({ examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] })
      .exactOptional(),
    remove_disfluencies: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    skip_diarization: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    skip_punctuation: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    speaker_channels_count: z
      .int()
      .min(1)
      .max(8)
      .nullable()
      .meta({ examples: [2] })
      .exactOptional(),
  }),
)

export type DescriptionlessJobOptions = z.infer<typeof DescriptionlessJobOptionsSchema>

export const JobSchema = z
  .intersection(
    z
      .object({
        callback_url: z
          .any()
          .meta({ description: 'Callback url provided by the user.' })
          .exactOptional(),
        completed_on: z
          .string()
          .nullable()
          .meta({
            description:
              'The date and time the job was completed, whether successfully or failing, in ISO-8601 UTC form',
            examples: ['2018-05-05T23:28:22.29Z'],
          })
          .exactOptional(),
        created_on: z
          .string()
          .meta({
            description: 'The date and time the job was created in ISO-8601 UTC form',
            examples: ['2018-05-05T23:23:22.29Z'],
          })
          .exactOptional(),
        custom_vocabulary_id: z
          .any()
          .meta({
            description:
              'User-supplied custom vocabulary ID to be used with job for transcription.',
          })
          .exactOptional(),
        delete_after_seconds: z
          .any()
          .meta({
            description:
              'Amount of time after job completion when job is auto-deleted. Present only when preference set in job request.',
          })
          .exactOptional(),
        duration_seconds: z
          .number()
          .nullable()
          .meta({
            description:
              'Duration of the file in seconds. Null if the file could not be retrieved or there was not a valid media file',
            examples: [324.36],
          })
          .exactOptional(),
        failure: z
          .enum([
            'internal_processing',
            'download_failure',
            'duration_exceeded',
            'duration_too_short',
            'invalid_media',
            'empty_media',
            'transcription',
            'insufficient_balance',
            'invoicing_limit_exceeded',
          ])
          .nullable()
          .meta({
            description:
              'Simple reason of why the transcription job failed. Check `failure_detail` for specific details and solutions',
            examples: ['download_failure'],
          })
          .exactOptional(),
        failure_detail: z
          .string()
          .nullable()
          .meta({
            description: 'Human-readable reason why the job failed',
            examples: ['Failed to download media file. Please check your url and file type'],
          })
          .exactOptional(),
        filter_profanity: z
          .any()
          .meta({ description: 'User-supplied preference on whether to remove explicit words.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Id of the job', examples: ['Umx5c6F7pH7r'] })
          .exactOptional(),
        language: z
          .any()
          .meta({ description: 'User-supplied language to transcribe the audio into.' })
          .exactOptional(),
        media_url: z
          .any()
          .meta({
            description:
              'Media url provided by the job submission. Null if the job was provided using a local file.',
          })
          .exactOptional(),
        metadata: z
          .any()
          .meta({ description: 'Optional metadata that was provided during job submission' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the file provided. Present when the file name is available',
            examples: ['sample_audio.mp3'],
          })
          .exactOptional(),
        remove_disfluencies: z
          .any()
          .meta({ description: 'User-supplied preference on whether to remove disfluencies.' })
          .exactOptional(),
        skip_diarization: z
          .any()
          .meta({ description: 'User-supplied preference on whether to skip diarization.' })
          .exactOptional(),
        skip_punctuation: z
          .any()
          .meta({ description: 'User-supplied preference on whether to skip punctuation.' })
          .exactOptional(),
        speaker_channels_count: z
          .any()
          .meta({ description: 'User-supplied number of speaker channels in the audio.' })
          .exactOptional(),
        status: z
          .enum(['in_progress', 'transcribed', 'failed'])
          .meta({ description: 'Current status of the job', examples: ['transcribed'] })
          .exactOptional(),
        type: z
          .literal('async')
          .meta({
            description:
              "Type of speech recognition performed. Currently the only supported values are 'async' for asynchronous jobs and `stream` for streaming jobs",
            examples: ['async'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Rev.ai Transcription Job\n***\nNote: properties are not displayed in the returned object if they are null\n',
      }),
    DescriptionlessJobOptionsSchema,
  )
  .meta({
    examples: [
      {
        created_on: '2018-05-05T23:23:22.29Z',
        delete_after_seconds: 50,
        id: 'Umx5c6F7pH7r',
        status: 'in_progress',
        type: 'async',
      },
    ],
  })

export type Job = z.infer<typeof JobSchema>

export const SubmitJobOptionsSchema = z.intersection(
  z.intersection(
    z
      .object({
        callback_url: z
          .any()
          .meta({ description: 'Optional callback url to invoke when processing is complete' })
          .exactOptional(),
        custom_vocabulary_id: z
          .any()
          .meta({
            description:
              '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
          })
          .exactOptional(),
        delete_after_seconds: z
          .any()
          .meta({
            description:
              'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
          })
          .exactOptional(),
        filter_profanity: z
          .any()
          .meta({
            description:
              'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
          })
          .exactOptional(),
        language: z
          .any()
          .meta({
            description:
              'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
          })
          .exactOptional(),
        metadata: z
          .any()
          .meta({ description: 'Optional metadata that was provided during submission' })
          .exactOptional(),
        remove_disfluencies: z
          .any()
          .meta({
            description:
              "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
          })
          .exactOptional(),
        skip_diarization: z
          .any()
          .meta({
            description: 'Specify if speaker diarization will be skipped by the speech engine',
          })
          .exactOptional(),
        skip_punctuation: z
          .any()
          .meta({
            description:
              'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
          })
          .exactOptional(),
        speaker_channels_count: z
          .any()
          .meta({
            description:
              'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
          })
          .exactOptional(),
      })
      .meta({ description: 'Rev.ai Job Options Object Model' }),
    z.object({
      custom_vocabularies: z
        .array(
          z
            .object({
              phrases: z
                .array(z.string())
                .min(1)
                .max(6000)
                .meta({
                  description:
                    'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                  examples: [['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM']],
                }),
            })
            .meta({
              description:
                'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
            }),
        )
        .min(1)
        .max(50)
        .exactOptional(),
    }),
  ),
  DescriptionlessJobOptionsSchema,
)

export type SubmitJobOptions = z.infer<typeof SubmitJobOptionsSchema>

export const SubmitJobMediaUrlOptionsSchema = z.intersection(
  z.object({
    media_url: z
      .string()
      .max(2048)
      .meta({
        description:
          'Direct download media url. Ignored if submitting job from file. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
        examples: ['https://www.rev.ai/FTC_Sample_1.mp3'],
      }),
  }),
  SubmitJobOptionsSchema,
)

export type SubmitJobMediaUrlOptions = z.infer<typeof SubmitJobMediaUrlOptionsSchema>

export const TranscriptSchema = z
  .object({
    monologues: z
      .array(
        z.object({
          elements: z
            .array(
              z.object({
                confidence: z
                  .number()
                  .min(0)
                  .max(1)
                  .nullable()
                  .meta({
                    description:
                      'Confidence score of the provided value. If the element `type` is `punct` or `unknown`, confidence will be `null`',
                    examples: [0.85],
                  })
                  .exactOptional(),
                ts: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      'The timestamp of the beginning of the element relative to the beginning of the audio in seconds (centisecond precision)',
                    examples: [0.75],
                  })
                  .exactOptional(),
                ts_end: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      'The timestamp of the end of the element relative to the beginning of the audio in seconds (centisecond precision)',
                    examples: [1.25],
                  })
                  .exactOptional(),
                type: z
                  .enum(['text', 'punct', 'unknown'])
                  .meta({
                    description:
                      'Type of transcript element. If Rev.ai was unable to determine the spoken word, the `type` will be `unknown`.',
                    examples: ['text'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Value of the transcript element.', examples: ['Hello'] })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of transcript elements' })
            .exactOptional(),
          speaker: z
            .int()
            .meta({ description: 'Id of the speaker of the monologue', examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Rev.ai Transcript Model\n***\nNote: properties are not displayed in the returned object if they are null\n\nJobs with skip_diarization set to true will only show a single speaker for the entire duration of the transcript.\n',
  })

export type Transcript = z.infer<typeof TranscriptSchema>

export const AcceptCaptionParamsSchema = z.enum(['application/x-subrip', 'text/vtt'])
export const AcceptTranscriptParamsSchema = z.enum([
  'application/vnd.rev.transcript.v1.0+json',
  'text/plain',
])
export const JobIdParamsSchema = z.string()

export const AccessTokenSecurityScheme = {
  description:
    'All API requests must be authorized with an `Authorization: Bearer` header\n\n> `-H "Authorization: Bearer $REV_ACCESS_TOKEN"`\n\nDevelopers can obtain their access token from their [settings page](https://rev.ai/access_token). This token need only be generated once and never expires.\n',
  scheme: 'bearer',
  type: 'http',
}

export const CaptionSrtResponse = {
  description: 'Caption in SubRip Text format',
  'x-content': { 'application/x-subrip': { schema: z.string() } },
}
export const CaptionVttResponse = {
  description: 'Caption in Web Video Text Tracks format',
  'x-content': { 'text/vtt': { schema: z.string() } },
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
      schema: z.intersection(
        z
          .object({
            status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
            title: z
              .string()
              .meta({ description: 'Short, human-readable summary of the problem type' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'URI that identifies the problem' })
              .exactOptional(),
          })
          .meta({ description: 'Problem details object returned on errors' }),
        z.object({
          allowed_values: z
            .array(z.string())
            .meta({ description: 'Allowed values for this request' })
            .exactOptional(),
          current_value: z
            .string()
            .meta({ description: 'Value passed in given request' })
            .exactOptional(),
          detail: z
            .string()
            .meta({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            })
            .exactOptional(),
        }),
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
      schema: z.intersection(
        z
          .object({
            status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
            title: z
              .string()
              .meta({ description: 'Short, human-readable summary of the problem type' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'URI that identifies the problem' })
              .exactOptional(),
          })
          .meta({ description: 'Problem details object returned on errors' }),
        z.object({
          allowed_values: z
            .array(z.string())
            .meta({ description: 'Allowed values for this request' })
            .exactOptional(),
          current_value: z
            .string()
            .meta({ description: 'Value passed in given request' })
            .exactOptional(),
          detail: z
            .string()
            .meta({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            })
            .exactOptional(),
        }),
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
      schema: z.intersection(
        z
          .object({
            status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
            title: z
              .string()
              .meta({ description: 'Short, human-readable summary of the problem type' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'URI that identifies the problem' })
              .exactOptional(),
          })
          .meta({ description: 'Problem details object returned on errors' }),
        z.object({
          detail: z
            .string()
            .meta({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            })
            .exactOptional(),
        }),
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
      schema: z.intersection(
        z
          .object({
            status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
            title: z
              .string()
              .meta({ description: 'Short, human-readable summary of the problem type' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'URI that identifies the problem' })
              .exactOptional(),
          })
          .meta({ description: 'Problem details object returned on errors' }),
        z.object({
          allowed_values: z
            .array(z.string())
            .meta({ description: 'Allowed values for this request' })
            .exactOptional(),
          current_value: z
            .string()
            .meta({ description: 'Value passed in given request' })
            .exactOptional(),
          detail: z
            .string()
            .meta({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            })
            .exactOptional(),
        }),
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
      schema: z.intersection(
        z
          .object({
            status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
            title: z
              .string()
              .meta({ description: 'Short, human-readable summary of the problem type' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'URI that identifies the problem' })
              .exactOptional(),
          })
          .meta({ description: 'Problem details object returned on errors' }),
        z.object({
          allowed_values: z
            .array(z.string())
            .meta({ description: 'Allowed values for this request' })
            .exactOptional(),
          current_value: z
            .string()
            .meta({ description: 'Value passed in given request' })
            .exactOptional(),
          detail: z
            .string()
            .meta({
              description: 'Human-readable explanation specific to this occurrence of the problem',
            })
            .exactOptional(),
        }),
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
      schema: z
        .object({
          status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
          title: z
            .string()
            .meta({ description: 'Short, human-readable summary of the problem type' })
            .exactOptional(),
          type: z.string().meta({ description: 'URI that identifies the problem' }).exactOptional(),
        })
        .meta({ description: 'Problem details object returned on errors' }),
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
      schema: z.object({
        detail: z
          .string()
          .meta({
            description: 'Human-readable explanation specific to this occurrence of the problem',
          })
          .exactOptional(),
        status: z.int().meta({ description: 'HTTP status code of the error' }).exactOptional(),
        title: z
          .string()
          .meta({ description: 'Short, human-readable summary of the problem type' })
          .exactOptional(),
      }),
    },
  },
  description:
    'Payload Too Large\n***\nOnly returned when job is submitted using a local file as part of `multipart/form-data`. Use a `media_url`\nfor files larger than 2GBs\n',
}
export const TranscriptTextResponse = {
  description: 'Transcript in plain text format',
  'x-content': { 'text/plain': { schema: z.string() } },
}

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getJobsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    starting_after: z.string().exactOptional(),
  }),
  response: z.array(JobSchema),
})

export const postJobsHandler = defineHandler({
  form: z.object({
    media: z
      .file()
      .meta({
        description:
          'Limited to files less than 2GB in size. If the file is larger than 2GB, submit a transcription job using `media_url`. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
      })
      .exactOptional(),
    options: z
      .intersection(
        z.intersection(
          z
            .object({
              callback_url: z
                .any()
                .meta({
                  description: 'Optional callback url to invoke when processing is complete',
                })
                .exactOptional(),
              custom_vocabulary_id: z
                .any()
                .meta({
                  description:
                    '**This feature is in beta.** You can supply the id of a pre-completed custom vocabulary that you submitted through the [Custom Vocabularies API](https://rev.ai/docs/streaming#operation/SubmitCustomVocabulary) instead of uploading the list of phrases using the `custom_vocabularies` parameter. Using `custom_vocabulary_id` or `custom_vocabularies` with the same list of phrases yields the same transcription result, but `custom_vocabulary_id` allows your submission to finish processing faster by 6 seconds on average. \n\nYou cannot use both `custom_vocabulary_id` and `custom_vocabularies` at the same time, and doing so will result in a 400 response. If the supplied id represents an incomplete, deleted, or non-existent custom vocabulary then you will receive a 404 response.\n',
                })
                .exactOptional(),
              delete_after_seconds: z
                .any()
                .meta({
                  description:
                    'Specify the number of seconds after job completion when job is auto-deleted. It may take up to 2 minutes after the scheduled time for the job to be deleted.\nThe number of seconds provided must range from `0` seconds to `2592000` seconds (30 days).\n',
                })
                .exactOptional(),
              filter_profanity: z
                .any()
                .meta({
                  description:
                    'Enabling this option will filter for approx. 600 profanities, which cover most use cases. If a transcribed word matches a word on this list, then all the characters of that word will be replaced by asterisks except for the first and last character.\n',
                })
                .exactOptional(),
              language: z
                .any()
                .meta({
                  description:
                    'You can provide a language parameter for transcribing audio in one of the following languages:\n\n| Language   | ISO 639 Language Code                                |\n|------------|-----------------------------------------------|\n| Arabic | ar |\n| Bulgarian  | bg |\n| Catalan    | ca |\n| Croatian   | hr |\n| Czech  | cs |\n| Danish | da |\n| Dutch  | nl |\n| English    | en |\n| Finnish    | fi |\n| French | fr |\n| German | de |\n| Greek  | el |\n| Hindi  | hi |\n| Hungarian  | hu |\n| Italian    | it |\n| Japanese   | ja |\n| Korean | ko |\n| Lithuanian | lt |\n| Latvian    | lv |\n| Malay  | ms |\n| Mandarin   | cmn |\n| Norwegian  | no |\n| Polish | pl |\n| Portuguese | pt |\n| Romanian   | ro |\n| Russian    | ru |\n| Slovak | sk |\n| Slovenian  | sl |\n| Spanish    | es |\n| Swedish    | sv |\n| Turkish    | tr |\nLanguage parameter is provided as a [ISO 639-1 language code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes), with the exception of Mandarin (cmn) which is supplied as an [ISO 639-3 language code](https://en.wikipedia.org/wiki/ISO_639-3).\n\nOnly 1 language can be selected per audio, i.e. no multiple languages in one transcription job. Additionally, the following parameters may **not** be used with non-English languages: `skip_punctuation`, `remove_disfluencies`, `filter_profanity`, `speaker_channels_count`, `custom_vocabulary_id`.\n',
                })
                .exactOptional(),
              metadata: z
                .any()
                .meta({ description: 'Optional metadata that was provided during submission' })
                .exactOptional(),
              remove_disfluencies: z
                .any()
                .meta({
                  description:
                    "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
                })
                .exactOptional(),
              skip_diarization: z
                .any()
                .meta({
                  description:
                    'Specify if speaker diarization will be skipped by the speech engine',
                })
                .exactOptional(),
              skip_punctuation: z
                .any()
                .meta({
                  description:
                    'Specify if "punct" type elements will be skipped by the speech engine. For JSON outputs, this includes removing spaces. For text outputs,\nwords will still be delimited by a space\n',
                })
                .exactOptional(),
              speaker_channels_count: z
                .any()
                .meta({
                  description:
                    'Use to specify the total number of unique speaker channels in the audio.\n\nGiven the number of audio channels provided, each channel will be transcribed\nseparately and the channel id assigned to the `speaker` label. The final output will be a combination of all individual channel outputs. Overlapping `monologues` will have ordering broken\nby the order in which the first spoken `element` of each `monologue` occurs. If `speaker_channels_count` is greater than the actual channels in the audio,\nthe job will fail with `invalid_media`.\n\n**Note:**\n  - The amount charged will be the duration of the file multiplied by the number of channels specified.\n  - When using `speaker_channels_count` each channel will be diarized as one speaker, and the value of `skip_diarization` will be ignored if provided\n',
                })
                .exactOptional(),
            })
            .meta({ description: 'Rev.ai Job Options Object Model' }),
          z.object({
            custom_vocabularies: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .object({
                        phrases: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()).min(1).max(6000),
                          )
                          .meta({
                            description:
                              'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
                            examples: [
                              ['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM'],
                            ],
                          }),
                      })
                      .meta({
                        description:
                          'Contains a collection of phrases. Custom vocabulary informs and biases the speech recognition to find those phrases (at the cost of slightly slower transcription).',
                      }),
                  )
                  .min(1)
                  .max(50),
              )
              .exactOptional(),
          }),
        ),
        z.intersection(
          z.intersection(
            z.object({
              metadata: z
                .string()
                .max(512)
                .nullable()
                .meta({ examples: ['sample metadata'] })
                .exactOptional(),
            }),
            z.object({
              callback_url: z
                .string()
                .nullable()
                .meta({ examples: ['https://www.example.com/callback'] })
                .exactOptional(),
            }),
          ),
          z.object({
            custom_vocabulary_id: z
              .string()
              .nullable()
              .meta({ examples: ['cvgnDwmB6iXevn'] })
              .exactOptional(),
            delete_after_seconds: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(2592000),
                  )
                  .nullable()
                  .meta({ examples: [50] }),
              )
              .exactOptional(),
            filter_profanity: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .stringbool()
                  .nullable()
                  .default(false)
                  .meta({ examples: [true] }),
              )
              .exactOptional(),
            language: z
              .enum([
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
              ])
              .nullable()
              .default('en')
              .meta({ examples: ['en'] })
              .exactOptional(),
            media_url: z
              .string()
              .max(2048)
              .nullable()
              .meta({ examples: ['https://www.rev.ai/FTC_Sample_1.mp3'] })
              .exactOptional(),
            remove_disfluencies: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .stringbool()
                  .nullable()
                  .default(false)
                  .meta({ examples: [true] }),
              )
              .exactOptional(),
            skip_diarization: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .stringbool()
                  .nullable()
                  .default(false)
                  .meta({ examples: [true] }),
              )
              .exactOptional(),
            skip_punctuation: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .stringbool()
                  .nullable()
                  .default(false)
                  .meta({ examples: [true] }),
              )
              .exactOptional(),
            speaker_channels_count: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(8),
                  )
                  .nullable()
                  .meta({ examples: [2] }),
              )
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
  }),
  json: SubmitJobMediaUrlOptionsSchema,
  response: JobSchema,
})

export const getJobsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: JobSchema,
})

export const deleteJobsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getJobsIdCaptionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    speaker_channel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ accept: z.enum(['application/x-subrip', 'text/vtt']).exactOptional() }),
})

export const getJobsIdTranscriptHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    accept: z.enum(['application/vnd.rev.transcript.v1.0+json', 'text/plain']).exactOptional(),
  }),
  response: TranscriptSchema,
})
