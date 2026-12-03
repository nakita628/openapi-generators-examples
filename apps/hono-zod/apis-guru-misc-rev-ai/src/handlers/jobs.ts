import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubmitJobMediaUrlOptionsSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs',
    sValidator('json', SubmitJobMediaUrlOptionsSchema),
    sValidator(
      'form',
      z.object({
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/:id/captions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        speaker_channel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.enum(['application/x-subrip', 'text/vtt']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id/transcript',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.enum(['application/vnd.rev.transcript.v1.0+json', 'text/plain']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
