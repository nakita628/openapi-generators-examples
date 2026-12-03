import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/delete',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator('json', BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      type({
        history_item_id: type('string').describe(
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    sValidator(
      'param',
      type({
        history_item_id: type('string').describe(
          'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('How would you describe the voice?'),
        files: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe('One or more audio files to clone the voice from'),
        'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
        name: type('string').describe(
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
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
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'with_settings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If set will return settings information corresponding to the voice, requires authorization.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'description?': type('string').describe('How would you describe the voice?'),
        'files?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe('Audio files to add to the voice'),
        'labels?': type('string').describe('Serialized labels dictionary for the voice.'),
        name: type('string').describe(
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe(
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
        sample_id: type('string').describe(
          'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/settings',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    sValidator(
      'param',
      type({
        voice_id: type('string').describe(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'xi-api-key?': type('string').describe(
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        ),
      }),
    ),
    sValidator(
      'json',
      VoiceSettingsResponseModelSchema.describe('The settings for a specific voice.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
