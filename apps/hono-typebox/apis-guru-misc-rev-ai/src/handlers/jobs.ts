import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SubmitJobMediaUrlOptionsSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs',
    tbValidator('json', SubmitJobMediaUrlOptionsSchema),
    tbValidator(
      'form',
      Type.Object({
        media: Type.Optional(
          Type.String({
            description:
              'Limited to files less than 2GB in size. If the file is larger than 2GB, submit a transcription job using `media_url`. **Note:** Media files longer than 17 hours are not supported for English transcription, and media files longer than 12 hours are not supported for non-English transcription. For non-English jobs, expected turnaround time can be up to 6 hours.',
          }),
        ),
        options: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                callback_url: Type.Optional(
                  Type.Any({
                    description: 'Optional callback url to invoke when processing is complete',
                  }),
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
                  Type.Any({
                    description: 'Optional metadata that was provided during submission',
                  }),
                ),
                remove_disfluencies: Type.Optional(
                  Type.Any({
                    description:
                      "Currently we only define disfluencies as 'ums' and 'uhs'. When set to true, disfluencies will be not appear in the transcript.\n",
                  }),
                ),
                skip_diarization: Type.Optional(
                  Type.Any({
                    description:
                      'Specify if speaker diarization will be skipped by the speech engine',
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
            Type.Intersect([
              Type.Object({
                metadata: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 512, examples: ['sample metadata'] }),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                callback_url: Type.Optional(
                  Type.Union([
                    Type.String({ examples: ['https://www.example.com/callback'] }),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Object({
                custom_vocabulary_id: Type.Optional(
                  Type.Union([Type.String({ examples: ['cvgnDwmB6iXevn'] }), Type.Null()]),
                ),
                delete_after_seconds: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 2592000,
                        () => 'must be <= 2592000',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                filter_profanity: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ]),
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
                    Type.String({
                      maxLength: 2048,
                      examples: ['https://www.rev.ai/FTC_Sample_1.mp3'],
                    }),
                    Type.Null(),
                  ]),
                ),
                remove_disfluencies: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ]),
                ),
                skip_diarization: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ]),
                ),
                skip_punctuation: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Null(),
                  ]),
                ),
                speaker_channels_count: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 8,
                        () => 'must be <= 8',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
              }),
            ]),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/jobs/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/jobs/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/:id/captions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        speaker_channel: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.Union([Type.Literal('application/x-subrip'), Type.Literal('text/vtt')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:id/transcript',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(
          Type.Union([
            Type.Literal('application/vnd.rev.transcript.v1.0+json'),
            Type.Literal('text/plain'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
