import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BodyAddVoiceV1VoicesAddPostSchema,
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyEditVoiceV1VoicesVoiceIdEditPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
  VoiceSettingsResponseModelSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/delete',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description:
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/history/:history_item_id/audio',
    tbValidator(
      'param',
      Type.Object({
        history_item_id: Type.String({
          description:
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/subscription',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/add',
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyAddVoiceV1VoicesAddPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/voices/settings/default', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/voices/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        with_settings: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/edit',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('form', BodyEditVoiceV1VoicesVoiceIdEditPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
        sample_id: Type.String({
          description:
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
        sample_id: Type.String({
          description:
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id/settings',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    tbValidator(
      'param',
      Type.Object({
        voice_id: Type.String({
          description:
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.String({
            description:
              "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
    tbValidator('json', VoiceSettingsResponseModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
