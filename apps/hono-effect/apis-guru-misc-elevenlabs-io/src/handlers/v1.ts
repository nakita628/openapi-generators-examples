import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
  VoiceSettingsResponseModelSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BodyDeleteHistoryItemsV1HistoryDeletePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'How would you describe the voice?' }),
          ),
          files: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
          ).annotate({ description: 'One or more audio files to clone the voice from' }),
          labels: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
          ),
          name: Schema.String.annotate({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_settings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'If set will return settings information corresponding to the voice, requires authorization.',
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'How would you describe the voice?' }),
          ),
          files: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({ description: 'Audio files to add to the voice' }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serialized labels dictionary for the voice.' }),
          ),
          name: Schema.String.annotate({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xi-api-key': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        VoiceSettingsResponseModelSchema.annotate({
          description: 'The settings for a specific voice.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
