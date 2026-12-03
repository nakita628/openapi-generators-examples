import { t, type UnwrapSchema } from 'elysia'
import { VoiceSettingsResponseModelSchema } from '../../components/schemas'

export const V1Model = {
  Get_generated_items_v1_history_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_history_items_v1_history_delete_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_history_items_v1_history_delete_postResponse200: t.Unknown(),
  Download_history_items_v1_history_download_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_history_item_v1_history__history_item_id__deleteParams: t.Object({
    history_item_id: t.String({
      title: 'History Item Id',
      description:
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
    }),
  }),
  Delete_history_item_v1_history__history_item_id__deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_history_item_v1_history__history_item_id__deleteResponse200: t.Unknown(),
  Get_audio_from_history_item_v1_history__history_item_id__audio_getParams: t.Object({
    history_item_id: t.String({
      title: 'History Item Id',
      description:
        'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
    }),
  }),
  Get_audio_from_history_item_v1_history__history_item_id__audio_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Text_to_speech_v1_text_to_speech__voice_id__postParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Text_to_speech_v1_text_to_speech__voice_id__postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Text_to_speech_v1_text_to_speech__voice_id__stream_postParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Text_to_speech_v1_text_to_speech__voice_id__stream_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Get_user_info_v1_user_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Get_user_subscription_info_v1_user_subscription_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Get_voices_v1_voices_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Add_voice_v1_voices_add_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Add_voice_v1_voices_add_postBody: t.Form(
    {
      description: t.Optional(
        t.String({ title: 'Description', description: 'How would you describe the voice?' }),
      ),
      files: t.Files({
        title: 'Files',
        description: 'One or more audio files to clone the voice from',
      }),
      labels: t.Optional(
        t.String({ title: 'Labels', description: 'Serialized labels dictionary for the voice.' }),
      ),
      name: t.String({
        title: 'Name',
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
    },
    { title: 'Body_Add_voice_v1_voices_add_post' },
  ),
  Get_voice_v1_voices__voice_id__getParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Get_voice_v1_voices__voice_id__getQuery: t.Object({
    with_settings: t.Optional(
      t.Boolean({
        title: 'With Settings',
        description:
          'If set will return settings information corresponding to the voice, requires authorization.',
        default: false,
      }),
    ),
  }),
  Get_voice_v1_voices__voice_id__getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_voice_v1_voices__voice_id__deleteParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Delete_voice_v1_voices__voice_id__deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_voice_v1_voices__voice_id__deleteResponse200: t.Unknown(),
  Edit_voice_v1_voices__voice_id__edit_postParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Edit_voice_v1_voices__voice_id__edit_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Edit_voice_v1_voices__voice_id__edit_postBody: t.Form(
    {
      description: t.Optional(
        t.String({ title: 'Description', description: 'How would you describe the voice?' }),
      ),
      files: t.Optional(
        t.Files({ title: 'Files', description: 'Audio files to add to the voice' }),
      ),
      labels: t.Optional(
        t.String({ title: 'Labels', description: 'Serialized labels dictionary for the voice.' }),
      ),
      name: t.String({
        title: 'Name',
        description:
          'The name that identifies this voice. This will be displayed in the dropdown of the website.',
      }),
    },
    { title: 'Body_Edit_voice_v1_voices__voice_id__edit_post' },
  ),
  Edit_voice_v1_voices__voice_id__edit_postResponse200: t.Unknown(),
  Delete_sample_v1_voices__voice_id__samples__sample_id__deleteParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      title: 'Sample Id',
      description:
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
    }),
  }),
  Delete_sample_v1_voices__voice_id__samples__sample_id__deleteHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Delete_sample_v1_voices__voice_id__samples__sample_id__deleteResponse200: t.Unknown(),
  Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_getParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
    sample_id: t.String({
      title: 'Sample Id',
      description:
        'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
    }),
  }),
  Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Get_voice_settings_v1_voices__voice_id__settings_getParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Get_voice_settings_v1_voices__voice_id__settings_getHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Edit_voice_settings_v1_voices__voice_id__settings_edit_postParams: t.Object({
    voice_id: t.String({
      title: 'Voice Id',
      description:
        'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
    }),
  }),
  Edit_voice_settings_v1_voices__voice_id__settings_edit_postHeaders: t.Object({
    'xi-api-key': t.Optional(
      t.String({
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
  Edit_voice_settings_v1_voices__voice_id__settings_edit_postBody: VoiceSettingsResponseModelSchema,
  Edit_voice_settings_v1_voices__voice_id__settings_edit_postResponse200: t.Unknown(),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
