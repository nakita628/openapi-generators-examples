import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddVoiceResponseModelSchema,
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
  ExtendedSubscriptionResponseModelSchema,
  GetHistoryResponseModelSchema,
  GetVoicesResponseModelSchema,
  HTTPValidationErrorSchema,
  UserResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSettingsResponseModelSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    describeRoute({
      description: 'Returns metadata about all your generated audio.',
      operationId: 'Get_generated_items_v1_history_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetHistoryResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Generated Items',
      tags: ['history'],
    }),
    validator(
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
    describeRoute({
      deprecated: true,
      description: 'Delete a number of history items by their IDs.',
      operationId: 'Delete_history_items_v1_history_delete_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Delete History Items',
      tags: ['history'],
    }),
    validator(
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
    validator('json', BodyDeleteHistoryItemsV1HistoryDeletePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/history/download',
    describeRoute({
      description:
        'Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.',
      operationId: 'Download_history_items_v1_history_download_post',
      responses: {
        '200': { description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Download History Items',
      tags: ['history'],
    }),
    validator(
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
    validator('json', BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/history/:history_item_id',
    describeRoute({
      description: 'Delete a history item by its ID',
      operationId: 'Delete_history_item_v1_history__history_item_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Delete History Item',
      tags: ['history'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Returns the audio of an history item.',
      operationId: 'Get_audio_from_history_item_v1_history__history_item_id__audio_get',
      responses: {
        '200': { content: { 'audio/mpeg': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Audio From History Item',
      tags: ['history'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Converts text into speech using a voice of your choice and returns audio.',
      operationId: 'Text_to_speech_v1_text_to_speech__voice_id__post',
      responses: {
        '200': { content: { 'audio/mpeg': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Text To Speech',
      tags: ['text-to-speech'],
    }),
    validator(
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
    validator(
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
    validator('json', BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    describeRoute({
      description:
        'Converts text into speech using a voice of your choice and returns audio as an audio stream.',
      operationId: 'Text_to_speech_v1_text_to_speech__voice_id__stream_post',
      responses: {
        '200': { description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Text To Speech',
      tags: ['text-to-speech'],
    }),
    validator(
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
    validator(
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
    validator('json', BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    describeRoute({
      description: 'Gets information about the user',
      operationId: 'Get_user_info_v1_user_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get User Info',
      tags: ['user'],
    }),
    validator(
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
    describeRoute({
      description: 'Gets extended information about the users subscription',
      operationId: 'Get_user_subscription_info_v1_user_subscription_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ExtendedSubscriptionResponseModelSchema) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get User Subscription Info',
      tags: ['user'],
    }),
    validator(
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
    describeRoute({
      description: 'Gets a list of all available voices for a user.',
      operationId: 'Get_voices_v1_voices_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetVoicesResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voices',
      tags: ['voices'],
    }),
    validator(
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
    describeRoute({
      description: 'Add a new voice to your collection of voices in VoiceLab.',
      operationId: 'Add_voice_v1_voices_add_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AddVoiceResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Add Voice',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
  .get(
    '/v1/voices/settings/default',
    describeRoute({
      description:
        'Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Get_default_voice_settings__v1_voices_settings_default_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VoiceSettingsResponseModelSchema) } },
          description: 'Successful Response',
        },
      },
      summary: 'Get Default Voice Settings.',
      tags: ['voices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices/:voice_id',
    describeRoute({
      description: 'Returns metadata about a specific voice.',
      operationId: 'Get_voice_v1_voices__voice_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VoiceResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voice',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description: 'Deletes a voice by its ID.',
      operationId: 'Delete_voice_v1_voices__voice_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Delete Voice',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Edit a voice created by you.',
      operationId: 'Edit_voice_v1_voices__voice_id__edit_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Edit Voice',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      description: 'Removes a sample by its ID.',
      operationId: 'Delete_sample_v1_voices__voice_id__samples__sample_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Delete Sample',
      tags: ['samples'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Returns the audio corresponding to a sample attached to a voice.',
      operationId: 'Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_get',
      responses: {
        '200': { content: { 'audio/*': {} }, description: 'Successful Response' },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Audio From Sample',
      tags: ['samples'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Get_voice_settings_v1_voices__voice_id__settings_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VoiceSettingsResponseModelSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voice Settings',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Edit your settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Edit_voice_settings_v1_voices__voice_id__settings_edit_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Edit Voice Settings',
      tags: ['voices'],
    }),
    validator(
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
    validator(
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
    validator(
      'json',
      VoiceSettingsResponseModelSchema.meta({ description: 'The settings for a specific voice.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
