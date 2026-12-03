import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/delete',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    sValidator(
      'param',
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .meta({ description: 'How would you describe the voice?' })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'One or more audio files to clone the voice from' }),
        labels: z
          .string()
          .meta({ description: 'Serialized labels dictionary for the voice.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        with_settings: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If set will return settings information corresponding to the voice, requires authorization.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .meta({ description: 'How would you describe the voice?' })
          .exactOptional(),
        files: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'Audio files to add to the voice' })
          .exactOptional(),
        labels: z
          .string()
          .meta({ description: 'Serialized labels dictionary for the voice.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/settings',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    sValidator(
      'param',
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xi-api-key': z
          .string()
          .meta({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      VoiceSettingsResponseModelSchema.meta({ description: 'The settings for a specific voice.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
