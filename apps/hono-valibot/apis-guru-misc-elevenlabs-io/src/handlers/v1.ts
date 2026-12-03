import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator('json', BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    sValidator(
      'param',
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('How would you describe the voice?')),
        ),
        files: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description('One or more audio files to clone the voice from'),
        ),
        labels: v.optional(
          v.pipe(v.string(), v.description('Serialized labels dictionary for the voice.')),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        with_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If set will return settings information corresponding to the voice, requires authorization.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('How would you describe the voice?')),
        ),
        files: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
            v.description('Audio files to add to the voice'),
          ),
        ),
        labels: v.optional(
          v.pipe(v.string(), v.description('Serialized labels dictionary for the voice.')),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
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
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'xi-api-key': v.pipe(
            v.string(),
            v.description(
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(VoiceSettingsResponseModelSchema, v.description('The settings for a specific voice.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
