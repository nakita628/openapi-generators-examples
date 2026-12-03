import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    balance_seconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'Amount of Rev.ai API credits remaining in seconds',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'jay@rev.ai', description: 'Email of developer account' }),
    ),
  },
  { description: 'Rev.ai Account Model' },
)

export const DescriptionlessJobOptionsSchema = t.Intersect([
  t.Object({
    metadata: t.Optional(
      t.Union([t.String({ maxLength: 512, example: 'sample metadata' }), t.Null()]),
    ),
  }),
  t.Object({
    callback_url: t.Optional(
      t.Union([t.String({ example: 'https://www.example.com/callback' }), t.Null()]),
    ),
  }),
  t.Object({
    custom_vocabulary_id: t.Optional(t.Union([t.String({ example: 'cvgnDwmB6iXevn' }), t.Null()])),
    delete_after_seconds: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 2592000, example: 50 }), t.Null()]),
    ),
    filter_profanity: t.Optional(t.Union([t.Boolean({ example: true, default: false }), t.Null()])),
    language: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { example: 'en', default: 'en' },
        ),
        t.Null(),
      ]),
    ),
    media_url: t.Optional(
      t.Union([
        t.String({ maxLength: 2048, example: 'https://www.rev.ai/FTC_Sample_1.mp3' }),
        t.Null(),
      ]),
    ),
    remove_disfluencies: t.Optional(
      t.Union([t.Boolean({ example: true, default: false }), t.Null()]),
    ),
    skip_diarization: t.Optional(t.Union([t.Boolean({ example: true, default: false }), t.Null()])),
    skip_punctuation: t.Optional(t.Union([t.Boolean({ example: true, default: false }), t.Null()])),
    speaker_channels_count: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 8, example: 2 }), t.Null()]),
    ),
  }),
])

export const JobSchema = t.Intersect(
  [
    t.Object(
      {
        callback_url: t.Optional(t.Unknown()),
        completed_on: t.Optional(
          t.Union([
            t.String({
              example: '2018-05-05T23:28:22.29Z',
              description:
                'The date and time the job was completed, whether successfully or failing, in ISO-8601 UTC form',
            }),
            t.Null(),
          ]),
        ),
        created_on: t.Optional(
          t.String({
            example: '2018-05-05T23:23:22.29Z',
            description: 'The date and time the job was created in ISO-8601 UTC form',
          }),
        ),
        custom_vocabulary_id: t.Optional(t.Unknown()),
        delete_after_seconds: t.Optional(t.Unknown()),
        duration_seconds: t.Optional(
          t.Union([
            t.Number({
              format: 'double',
              example: 324.36,
              description:
                'Duration of the file in seconds. Null if the file could not be retrieved or there was not a valid media file',
            }),
            t.Null(),
          ]),
        ),
        failure: t.Optional(
          t.Union([
            t.UnionEnum(
              [
                'internal_processing',
                'download_failure',
                'duration_exceeded',
                'duration_too_short',
                'invalid_media',
                'empty_media',
                'transcription',
                'insufficient_balance',
                'invoicing_limit_exceeded',
              ],
              {
                example: 'download_failure',
                description:
                  'Simple reason of why the transcription job failed. Check `failure_detail` for specific details and solutions',
                default: undefined,
              },
            ),
            t.Null(),
          ]),
        ),
        failure_detail: t.Optional(
          t.Union([
            t.String({
              example: 'Failed to download media file. Please check your url and file type',
              description: 'Human-readable reason why the job failed',
            }),
            t.Null(),
          ]),
        ),
        filter_profanity: t.Optional(t.Unknown()),
        id: t.Optional(t.String({ example: 'Umx5c6F7pH7r', description: 'Id of the job' })),
        language: t.Optional(t.Unknown()),
        media_url: t.Optional(t.Unknown()),
        metadata: t.Optional(t.Unknown()),
        name: t.Optional(
          t.Union([
            t.String({
              example: 'sample_audio.mp3',
              description: 'Name of the file provided. Present when the file name is available',
            }),
            t.Null(),
          ]),
        ),
        remove_disfluencies: t.Optional(t.Unknown()),
        skip_diarization: t.Optional(t.Unknown()),
        skip_punctuation: t.Optional(t.Unknown()),
        speaker_channels_count: t.Optional(t.Unknown()),
        status: t.Optional(
          t.UnionEnum(['in_progress', 'transcribed', 'failed'], {
            example: 'transcribed',
            description: 'Current status of the job',
            default: undefined,
          }),
        ),
        type: t.Optional(
          t.Literal('async', {
            example: 'async',
            description:
              "Type of speech recognition performed. Currently the only supported values are 'async' for asynchronous jobs and `stream` for streaming jobs",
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
    example: {
      created_on: '2018-05-05T23:23:22.29Z',
      delete_after_seconds: 50,
      id: 'Umx5c6F7pH7r',
      status: 'in_progress',
      type: 'async',
    },
  },
)

export const SubmitJobOptionsSchema = t.Intersect([
  t.Object(
    {
      callback_url: t.Optional(t.Unknown()),
      custom_vocabulary_id: t.Optional(t.Unknown()),
      delete_after_seconds: t.Optional(t.Unknown()),
      filter_profanity: t.Optional(t.Unknown()),
      language: t.Optional(t.Unknown()),
      metadata: t.Optional(t.Unknown()),
      remove_disfluencies: t.Optional(t.Unknown()),
      skip_diarization: t.Optional(t.Unknown()),
      skip_punctuation: t.Optional(t.Unknown()),
      speaker_channels_count: t.Optional(t.Unknown()),
    },
    { description: 'Rev.ai Job Options Object Model' },
  ),
  t.Object({
    custom_vocabularies: t.Optional(
      t.Array(
        t.Object(
          {
            phrases: t.Array(t.String({ title: 'phrase' }), {
              minItems: 1,
              maxItems: 6000,
              example: ['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM'],
              description:
                'Array of phrases not found in normal dictionary. Add technical jargon, proper nouns and uncommon phrases as strings in this array to add them to the lexicon for this job. \n\nA phrase must contain at least 1 alpha character but may contain any non-numeric character from the Basic Latin set. A phrase can contain up to 12 words. Each word can contain up to 34 characters.\n\n**Note**: Only 6000 phrases can be used per transcription job. For more details, check [Custom Vocabularies](https://www.rev.ai/docs/overview#section/Features/Custom-Vocabularies).\n',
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
])

export const SubmitJobMediaUrlOptionsSchema = t.Intersect([
  t.Object({
    media_url: t.String({
      maxLength: 2048,
      example: 'https://www.rev.ai/FTC_Sample_1.mp3',
      description:
        'Direct download media url. Ignored if submitting job from file. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
    }),
  }),
  SubmitJobOptionsSchema,
])

export const TranscriptSchema = t.Object(
  {
    monologues: t.Optional(
      t.Array(
        t.Object({
          elements: t.Optional(
            t.Array(
              t.Object({
                confidence: t.Optional(
                  t.Union([
                    t.Number({
                      format: 'double',
                      minimum: 0,
                      maximum: 1,
                      example: 0.85,
                      description:
                        'Confidence score of the provided value. If the element `type` is `punct` or `unknown`, confidence will be `null`',
                    }),
                    t.Null(),
                  ]),
                ),
                ts: t.Optional(
                  t.Union([
                    t.Number({
                      format: 'double',
                      example: 0.75,
                      description:
                        'The timestamp of the beginning of the element relative to the beginning of the audio in seconds (centisecond precision)',
                    }),
                    t.Null(),
                  ]),
                ),
                ts_end: t.Optional(
                  t.Union([
                    t.Number({
                      format: 'double',
                      example: 1.25,
                      description:
                        'The timestamp of the end of the element relative to the beginning of the audio in seconds (centisecond precision)',
                    }),
                    t.Null(),
                  ]),
                ),
                type: t.Optional(
                  t.UnionEnum(['text', 'punct', 'unknown'], {
                    example: 'text',
                    description:
                      'Type of transcript element. If Rev.ai was unable to determine the spoken word, the `type` will be `unknown`.',
                    default: undefined,
                  }),
                ),
                value: t.Optional(
                  t.String({ example: 'Hello', description: 'Value of the transcript element.' }),
                ),
              }),
              { description: 'Array of transcript elements' },
            ),
          ),
          speaker: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'Id of the speaker of the monologue',
            }),
          ),
        }),
      ),
    ),
  },
  {
    description:
      'Rev.ai Transcript Model\n***\nNote: properties are not displayed in the returned object if they are null\n\nJobs with skip_diarization set to true will only show a single speaker for the entire duration of the transcript.\n',
  },
)
