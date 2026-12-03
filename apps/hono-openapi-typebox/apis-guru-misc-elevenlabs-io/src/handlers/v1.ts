import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddVoiceResponseModelSchema,
  BodyAddVoiceV1VoicesAddPostSchema,
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyEditVoiceV1VoicesVoiceIdEditPostSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    describeRoute({
      description: 'Returns metadata about all your generated audio.',
      operationId: 'Get_generated_items_v1_history_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetHistoryResponseModelSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Generated Items',
      tags: ['history'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Delete History Items',
      tags: ['history'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BodyDeleteHistoryItemsV1HistoryDeletePostSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Download History Items',
      tags: ['history'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Delete History Item',
      tags: ['history'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          history_item_id: Type.String({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Returns the audio of an history item.',
      operationId: 'Get_audio_from_history_item_v1_history__history_item_id__audio_get',
      responses: {
        '200': { content: { 'audio/mpeg': {} }, description: 'Successful Response' },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Audio From History Item',
      tags: ['history'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          history_item_id: Type.String({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Converts text into speech using a voice of your choice and returns audio.',
      operationId: 'Text_to_speech_v1_text_to_speech__voice_id__post',
      responses: {
        '200': { content: { 'audio/mpeg': {} }, description: 'Successful Response' },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Text To Speech',
      tags: ['text-to-speech'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Text To Speech',
      tags: ['text-to-speech'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    describeRoute({
      description: 'Gets information about the user',
      operationId: 'Get_user_info_v1_user_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseModelSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get User Info',
      tags: ['user'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Gets extended information about the users subscription',
      operationId: 'Get_user_subscription_info_v1_user_subscription_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtendedSubscriptionResponseModelSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get User Subscription Info',
      tags: ['user'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Gets a list of all available voices for a user.',
      operationId: 'Get_voices_v1_voices_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetVoicesResponseModelSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voices',
      tags: ['voices'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Add a new voice to your collection of voices in VoiceLab.',
      operationId: 'Add_voice_v1_voices_add_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddVoiceResponseModelSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Add Voice',
      tags: ['voices'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(BodyAddVoiceV1VoicesAddPostSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VoiceSettingsResponseModelSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VoiceResponseModelSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voice',
      tags: ['voices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Deletes a voice by its ID.',
      operationId: 'Delete_voice_v1_voices__voice_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Delete Voice',
      tags: ['voices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Edit a voice created by you.',
      operationId: 'Edit_voice_v1_voices__voice_id__edit_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Edit Voice',
      tags: ['voices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(BodyEditVoiceV1VoicesVoiceIdEditPostSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Delete Sample',
      tags: ['samples'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description: 'Returns the audio corresponding to a sample attached to a voice.',
      operationId: 'Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_get',
      responses: {
        '200': { content: { 'audio/*': {} }, description: 'Successful Response' },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Audio From Sample',
      tags: ['samples'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
    describeRoute({
      description:
        'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Get_voice_settings_v1_voices__voice_id__settings_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VoiceSettingsResponseModelSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Get Voice Settings',
      tags: ['voices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Edit Voice Settings',
      tags: ['voices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          voice_id: Type.String({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xi-api-key': Type.Optional(
            Type.String({
              description:
                "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VoiceSettingsResponseModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
