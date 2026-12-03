import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  JobSchema,
  SubmitJobMediaUrlOptionsSchema,
  TranscriptSchema,
  InvalidCaptionFormatResponse,
  InvalidDeletionStateResponse,
  InvalidJobPropertyCaptionsResponse,
  InvalidJobStateResponse,
  InvalidTranscriptFormatResponse,
  JobNotFoundResponse,
  PayloadTooLargeResponse,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      description:
        'Gets a list of transcription jobs submitted within the last 30 days in reverse chronological order up to the provided `limit` number of jobs per call. **Note:** Jobs older than 30 days will not be listed. Pagination is supported via passing the last job `id` from a previous call into `starting_after`.',
      operationId: 'GetListOfJobs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(JobSchema)) } },
          description: 'List of Rev.ai Transcription Jobs',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                parameter: { limit: ['The max value for limit is 1000'] },
                status: 400,
                title: "Your request parameters didn't validate",
                type: 'https://www.rev.ai/api/v1/errors/invalid-parameters',
              },
              schema: resolver(
                v.intersect([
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
                      parameters: v.pipe(
                        v.object({}),
                        v.description(
                          'Invalid properties object where each property is the key, mapped to a list of reasons why the property is invalid',
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
      },
      summary: 'Get List of Jobs',
      tags: ['Jobs'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs',
    describeRoute({
      description:
        'Starts an asynchronous job to transcribe speech-to-text for a media file. Media files can be specified in two ways, either by including a public url to the media in the transcription job `options` or by uploading a local file as part of a multipart/form request.',
      operationId: 'SubmitTranscriptionJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobSchema) } },
          description: 'Transcription Job Details',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                parameter: { media_url: ['The media_url field is required'] },
                status: 400,
                title: "Your request parameters didn't validate",
                type: 'https://www.rev.ai/api/v1/errors/invalid-parameters',
              },
              schema: resolver(
                v.intersect([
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
                      parameters: v.pipe(
                        v.object({}),
                        v.description(
                          'Invalid properties object where each property is the key, mapped to a list of reasons why the property is invalid',
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
        '413': PayloadTooLargeResponse,
      },
      summary: 'Submit Transcription Job',
      tags: ['Jobs'],
    }),
    validator('json', SubmitJobMediaUrlOptionsSchema),
    validator(
      'form',
      v.partial(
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
                            examples: [
                              ['Paul McCartney', 'Amelia Earhart', 'Weiss-Bergman', 'BLM'],
                            ],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id',
    describeRoute({
      description: 'Returns information about a transcription job',
      operationId: 'GetJobById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Failed Job': {
                  value: {
                    completed_on: '2018-05-05T23:23:24.11Z',
                    created_on: '2018-05-05T23:23:22.29Z',
                    failure: 'download_failure',
                    failure_detail:
                      'Failed to download media file. Please check your url and file type',
                    id: 'Umx5c6F7pH7r',
                    language: 'en',
                    status: 'failed',
                  },
                },
                'New Job': {
                  value: {
                    created_on: '2018-05-05T23:23:22.29Z',
                    id: 'Umx5c6F7pH7r',
                    language: 'en',
                    status: 'in_progress',
                  },
                },
                'Transcribed Job': {
                  value: {
                    callback_url: 'https://www.example.com/callback',
                    completed_on: '2018-05-05T23:45:13.41Z',
                    created_on: '2018-05-05T23:23:22.29Z',
                    duration_seconds: 356.24,
                    id: 'Umx5c6F7pH7r',
                    language: 'en',
                    media_url: 'https://www.rev.ai/FTC_Sample_1.mp3',
                    status: 'transcribed',
                  },
                },
              },
              schema: resolver(JobSchema),
            },
          },
          description: 'Transcription Job Details',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: { status: 401, title: 'Authorization has been denied for this request' },
              schema: resolver(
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
                  }),
                ),
              ),
            },
          },
          description:
            'Request Unauthorized\n***\nCaused by an old or invalid [access token](#section/Authentication/Access-Token), try regenerating your token on your [access token page](https://rev.ai/access_token).\n',
        },
        '404': JobNotFoundResponse,
      },
      summary: 'Get Job By Id',
      tags: ['Jobs'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/jobs/:id',
    describeRoute({
      description:
        "Deletes a transcription job. All data related to the job, such as input media and transcript, will be permanently deleted. A job can only be deleted once it's completed (either with success or failure).",
      operationId: 'DeleteJobById',
      responses: {
        '204': { description: 'Job was successfully deleted' },
        '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
        '404': JobNotFoundResponse,
        '409': InvalidDeletionStateResponse,
      },
      summary: 'Delete Job by Id',
      tags: ['Jobs'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id/captions',
    describeRoute({
      description:
        'Returns the caption output for a transcription job. We currently support SubRip (SRT) and Web Video Text Tracks (VTT) output.\nCaption output format can be specified in the `Accept` header. Returns SRT by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete caption file. This is rare, but not impossible.\n',
      operationId: 'GetCaptions',
      responses: {
        '200': {
          content: {
            'application/x-subrip': {
              examples: {
                'SubRip Text (SRT)': {
                  value:
                    '1\n00:00:01,210 --> 00:00:04,840\nHello there, this is a example captions output\n\n2\n00:00:07,350 --> 00:00:10,970\nEach caption group is in the SubRip Text\nfile format\n',
                },
              },
              schema: { $ref: '#/components/responses/CaptionSrt' },
            },
            'text/vtt': {
              examples: {
                'WebVTT (VTT)': {
                  value:
                    'WebVTT\n\n1\n00:00:01,210 ==> 00:00:04,840\nHello there,\nthis is an example captions output\n\n2\n00:00:07,350 --> 00:00:10,970\nEach caption group is in the vtt\nfile format\n',
                },
              },
              schema: { $ref: '#/components/responses/CaptionVtt' },
            },
          },
          description:
            'Rev.ai API Captions\n***\nNote: Caption output format is required in the Accept header. The supported headers are `application/x-subrip` and `text/vtt`.\n([SRT](https://en.wikipedia.org/wiki/SubRip))\n',
        },
        '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
        '404': JobNotFoundResponse,
        '405': InvalidJobPropertyCaptionsResponse,
        '406': InvalidCaptionFormatResponse,
        '409': InvalidJobStateResponse,
      },
      summary: 'Get Captions',
      tags: ['Captions'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    validator(
      'header',
      v.partial(v.object({ accept: v.picklist(['application/x-subrip', 'text/vtt']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id/transcript',
    describeRoute({
      description:
        'Returns the transcript for a completed transcription job. Transcript can be returned as either JSON or plaintext format. Transcript output format can be specified in the `Accept` header. Returns JSON by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete transcript. This is rare, but not impossible. To guarantee 100% completeness, we recommend capturing all final hypothesis when you receive them on the client.\n',
      operationId: 'GetTranscriptById',
      responses: {
        '200': {
          content: {
            'application/vnd.rev.transcript.v1.0+json': {
              examples: {
                'skip_diarization false && skip_punctuation false': {
                  value: {
                    monologues: [
                      {
                        elements: [
                          { confidence: 1, end_ts: 1.5, ts: 0.5, type: 'text', value: 'Hello' },
                          { type: 'punct', value: ' ' },
                          { confidence: 0.8, end_ts: 2.85, ts: 1.75, type: 'text', value: 'World' },
                          { type: 'punct', value: '.' },
                        ],
                        speaker: 1,
                      },
                      {
                        elements: [
                          { confidence: 1, end_ts: 3.5, ts: 3, type: 'text', value: 'monologues' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 3.9, ts: 3.6, type: 'text', value: 'are' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 4.3, ts: 4, type: 'text', value: 'a' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 5.5, ts: 4.5, type: 'text', value: 'block' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 6.14, ts: 5.75, type: 'text', value: 'of' },
                          { type: 'punct', value: ' ' },
                          { type: 'unknown', value: '<inaudible>' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 7.78, ts: 6.5, type: 'text', value: 'text' },
                          { type: 'punct', value: '.' },
                        ],
                        speaker: 2,
                      },
                    ],
                  },
                },
                'skip_diarization false && skip_punctuation true': {
                  value: {
                    monologues: [
                      {
                        elements: [
                          { confidence: 1, end_ts: 1.5, ts: 0.5, type: 'text', value: 'Hello' },
                          { confidence: 0.8, end_ts: 2.85, ts: 1.75, type: 'text', value: 'World' },
                        ],
                        speaker: 1,
                      },
                      {
                        elements: [
                          { confidence: 1, end_ts: 3.5, ts: 3, type: 'text', value: 'monologues' },
                          { confidence: 1, end_ts: 3.9, ts: 3.6, type: 'text', value: 'are' },
                          { confidence: 1, end_ts: 4.3, ts: 4, type: 'text', value: 'a' },
                          { confidence: 1, end_ts: 5.5, ts: 4.5, type: 'text', value: 'block' },
                          { confidence: 1, end_ts: 6.14, ts: 5.75, type: 'text', value: 'of' },
                          { type: 'unknown', value: '<inaudible>' },
                          { confidence: 1, end_ts: 7.78, ts: 6.5, type: 'text', value: 'text' },
                        ],
                        speaker: 2,
                      },
                    ],
                  },
                },
                'skip_diarization true && skip_punctuation false': {
                  value: {
                    monologues: [
                      {
                        elements: [
                          { confidence: 1, end_ts: 1.5, ts: 0.5, type: 'text', value: 'Hello' },
                          { type: 'punct', value: ' ' },
                          { confidence: 0.8, end_ts: 2.85, ts: 1.75, type: 'text', value: 'World' },
                          { type: 'punct', value: '.' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 3.5, ts: 3, type: 'text', value: 'monologues' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 3.9, ts: 3.6, type: 'text', value: 'are' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 4.3, ts: 4, type: 'text', value: 'a' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 5.5, ts: 4.5, type: 'text', value: 'block' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 6.14, ts: 5.75, type: 'text', value: 'of' },
                          { type: 'punct', value: ' ' },
                          { type: 'unknown', value: '<inaudible>' },
                          { type: 'punct', value: ' ' },
                          { confidence: 1, end_ts: 7.78, ts: 6.5, type: 'text', value: 'text' },
                          { type: 'punct', value: '.' },
                        ],
                        speaker: 1,
                      },
                    ],
                  },
                },
                'skip_diarization true && skip_punctuation true': {
                  value: {
                    monologues: [
                      {
                        elements: [
                          { confidence: 1, end_ts: 1.5, ts: 0.5, type: 'text', value: 'Hello' },
                          { confidence: 0.8, end_ts: 2.85, ts: 1.75, type: 'text', value: 'World' },
                          { confidence: 1, end_ts: 3.5, ts: 3, type: 'text', value: 'monologues' },
                          { confidence: 1, end_ts: 3.9, ts: 3.6, type: 'text', value: 'are' },
                          { confidence: 1, end_ts: 4.3, ts: 4, type: 'text', value: 'a' },
                          { confidence: 1, end_ts: 5.5, ts: 4.5, type: 'text', value: 'block' },
                          { confidence: 1, end_ts: 6.14, ts: 5.75, type: 'text', value: 'of' },
                          { type: 'unknown', value: '<inaudible>' },
                          { confidence: 1, end_ts: 7.78, ts: 6.5, type: 'text', value: 'text' },
                        ],
                        speaker: 1,
                      },
                    ],
                  },
                },
              },
              schema: resolver(TranscriptSchema),
            },
            'text/plain': {
              examples: {
                'skip_diarization false && skip_punctuation false': {
                  value:
                    'Speaker 0:    00:00:00    Hello there, this is a sample transcript in plain text.\nSpeaker 1:    00:00:43    Words are returned with spaces between them.\n',
                },
                'skip_diarization false && skip_punctuation true': {
                  value:
                    'Speaker 0:    00:00:00    Hello there this is a sample transcript in plain text\nSpeaker 1:    00:00:43    Words are returned with spaces between them\n',
                },
                'skip_diarization true && skip_punctuation false': {
                  value:
                    'Speaker 0:    00:00:01    Hello there, this is a sample transcript in plain text. Words are returned with spaces between them.\n',
                },
                'skip_diarization true && skip_punctuation true': {
                  value:
                    'Speaker 0:    00:00:01    Hello there this is a sample transcript in plain text Words are returned with spaces between them\n',
                },
              },
              schema: { $ref: '#/components/responses/TranscriptText' },
            },
          },
          description:
            "Rev.ai API Transcript\n***\nNote: Transcript output format is required in the Accept header. Output can either be in Rev's JSON format or plaintext.\n",
        },
        '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
        '404': JobNotFoundResponse,
        '406': InvalidTranscriptFormatResponse,
        '409': InvalidJobStateResponse,
      },
      summary: 'Get Transcript By Id',
      tags: ['Transcript'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          accept: v.picklist(['application/vnd.rev.transcript.v1.0+json', 'text/plain']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
