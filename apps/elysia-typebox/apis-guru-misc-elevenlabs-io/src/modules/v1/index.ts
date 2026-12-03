import { Elysia, t } from 'elysia'
import {
  AddVoiceResponseModelSchema,
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
  BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
  ExtendedSubscriptionResponseModelSchema,
  FeedbackResponseModelSchema,
  FineTuningResponseModelSchema,
  GetHistoryResponseModelSchema,
  GetVoicesResponseModelSchema,
  HTTPValidationErrorSchema,
  HistoryItemResponseModelSchema,
  InvoiceResponseModelSchema,
  LanguageResponseModelSchema,
  RecordingResponseModelSchema,
  SampleResponseModelSchema,
  SubscriptionResponseModelSchema,
  TTSModelResponseModelSchema,
  UserResponseModelSchema,
  ValidationErrorSchema,
  VerificationAttemptResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSettingsResponseModelSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AddVoiceResponseModel: AddVoiceResponseModelSchema,
    BodyDeleteHistoryItemsV1HistoryDeletePost: BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
    BodyDownloadHistoryItemsV1HistoryDownloadPost:
      BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
    BodyTextToSpeechV1TextToSpeechVoiceIdPost: BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema,
    BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost:
      BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema,
    ExtendedSubscriptionResponseModel: ExtendedSubscriptionResponseModelSchema,
    FeedbackResponseModel: FeedbackResponseModelSchema,
    FineTuningResponseModel: FineTuningResponseModelSchema,
    GetHistoryResponseModel: GetHistoryResponseModelSchema,
    GetVoicesResponseModel: GetVoicesResponseModelSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HistoryItemResponseModel: HistoryItemResponseModelSchema,
    InvoiceResponseModel: InvoiceResponseModelSchema,
    LanguageResponseModel: LanguageResponseModelSchema,
    RecordingResponseModel: RecordingResponseModelSchema,
    SampleResponseModel: SampleResponseModelSchema,
    SubscriptionResponseModel: SubscriptionResponseModelSchema,
    TTSModelResponseModel: TTSModelResponseModelSchema,
    UserResponseModel: UserResponseModelSchema,
    ValidationError: ValidationErrorSchema,
    VerificationAttemptResponseModel: VerificationAttemptResponseModelSchema,
    VoiceResponseModel: VoiceResponseModelSchema,
    VoiceSettingsResponseModel: VoiceSettingsResponseModelSchema,
  })
  .get('/v1/history', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Get_generated_items_v1_history_getHeaders,
    response: { 200: 'GetHistoryResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['history'],
      summary: 'Get Generated Items',
      description: 'Returns metadata about all your generated audio.',
      operationId: 'Get_generated_items_v1_history_get',
    },
  })
  .post('/v1/history/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Delete_history_items_v1_history_delete_postHeaders,
    body: 'BodyDeleteHistoryItemsV1HistoryDeletePost',
    response: {
      200: V1Model.Delete_history_items_v1_history_delete_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['history'],
      summary: 'Delete History Items',
      description: 'Delete a number of history items by their IDs.',
      operationId: 'Delete_history_items_v1_history_delete_post',
    },
  })
  .post('/v1/history/download', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Download_history_items_v1_history_download_postHeaders,
    body: 'BodyDownloadHistoryItemsV1HistoryDownloadPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['history'],
      summary: 'Download History Items',
      description:
        'Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.',
      operationId: 'Download_history_items_v1_history_download_post',
    },
  })
  .delete('/v1/history/:history_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Delete_history_item_v1_history__history_item_id__deleteParams,
    headers: V1Model.Delete_history_item_v1_history__history_item_id__deleteHeaders,
    response: {
      200: V1Model.Delete_history_item_v1_history__history_item_id__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['history'],
      summary: 'Delete History Item',
      description: 'Delete a history item by its ID',
      operationId: 'Delete_history_item_v1_history__history_item_id__delete',
    },
  })
  .get('/v1/history/:history_item_id/audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Get_audio_from_history_item_v1_history__history_item_id__audio_getParams,
    headers: V1Model.Get_audio_from_history_item_v1_history__history_item_id__audio_getHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['history'],
      summary: 'Get Audio From History Item',
      description: 'Returns the audio of an history item.',
      operationId: 'Get_audio_from_history_item_v1_history__history_item_id__audio_get',
    },
  })
  .post('/v1/text-to-speech/:voice_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Text_to_speech_v1_text_to_speech__voice_id__postParams,
    headers: V1Model.Text_to_speech_v1_text_to_speech__voice_id__postHeaders,
    body: 'BodyTextToSpeechV1TextToSpeechVoiceIdPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-speech'],
      summary: 'Text To Speech',
      description: 'Converts text into speech using a voice of your choice and returns audio.',
      operationId: 'Text_to_speech_v1_text_to_speech__voice_id__post',
    },
  })
  .post('/v1/text-to-speech/:voice_id/stream', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Text_to_speech_v1_text_to_speech__voice_id__stream_postParams,
    headers: V1Model.Text_to_speech_v1_text_to_speech__voice_id__stream_postHeaders,
    body: 'BodyTextToSpeechV1TextToSpeechVoiceIdStreamPost',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['text-to-speech'],
      summary: 'Text To Speech',
      description:
        'Converts text into speech using a voice of your choice and returns audio as an audio stream.',
      operationId: 'Text_to_speech_v1_text_to_speech__voice_id__stream_post',
    },
  })
  .get('/v1/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Get_user_info_v1_user_getHeaders,
    response: { 200: 'UserResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['user'],
      summary: 'Get User Info',
      description: 'Gets information about the user',
      operationId: 'Get_user_info_v1_user_get',
    },
  })
  .get('/v1/user/subscription', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Get_user_subscription_info_v1_user_subscription_getHeaders,
    response: { 200: 'ExtendedSubscriptionResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['user'],
      summary: 'Get User Subscription Info',
      description: 'Gets extended information about the users subscription',
      operationId: 'Get_user_subscription_info_v1_user_subscription_get',
    },
  })
  .get('/v1/voices', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Get_voices_v1_voices_getHeaders,
    response: { 200: 'GetVoicesResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voices',
      description: 'Gets a list of all available voices for a user.',
      operationId: 'Get_voices_v1_voices_get',
    },
  })
  .post('/v1/voices/add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Add_voice_v1_voices_add_postHeaders,
    body: V1Model.Add_voice_v1_voices_add_postBody,
    response: { 200: 'AddVoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Add Voice',
      description: 'Add a new voice to your collection of voices in VoiceLab.',
      operationId: 'Add_voice_v1_voices_add_post',
    },
  })
  .get('/v1/voices/settings/default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VoiceSettingsResponseModel' },
    detail: {
      tags: ['voices'],
      summary: 'Get Default Voice Settings.',
      description:
        'Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Get_default_voice_settings__v1_voices_settings_default_get',
    },
  })
  .get('/v1/voices/:voice_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Get_voice_v1_voices__voice_id__getParams,
    query: V1Model.Get_voice_v1_voices__voice_id__getQuery,
    headers: V1Model.Get_voice_v1_voices__voice_id__getHeaders,
    response: { 200: 'VoiceResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voice',
      description: 'Returns metadata about a specific voice.',
      operationId: 'Get_voice_v1_voices__voice_id__get',
    },
  })
  .delete('/v1/voices/:voice_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Delete_voice_v1_voices__voice_id__deleteParams,
    headers: V1Model.Delete_voice_v1_voices__voice_id__deleteHeaders,
    response: {
      200: V1Model.Delete_voice_v1_voices__voice_id__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['voices'],
      summary: 'Delete Voice',
      description: 'Deletes a voice by its ID.',
      operationId: 'Delete_voice_v1_voices__voice_id__delete',
    },
  })
  .post('/v1/voices/:voice_id/edit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Edit_voice_v1_voices__voice_id__edit_postParams,
    headers: V1Model.Edit_voice_v1_voices__voice_id__edit_postHeaders,
    body: V1Model.Edit_voice_v1_voices__voice_id__edit_postBody,
    response: {
      200: V1Model.Edit_voice_v1_voices__voice_id__edit_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['voices'],
      summary: 'Edit Voice',
      description: 'Edit a voice created by you.',
      operationId: 'Edit_voice_v1_voices__voice_id__edit_post',
    },
  })
  .delete('/v1/voices/:voice_id/samples/:sample_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Delete_sample_v1_voices__voice_id__samples__sample_id__deleteParams,
    headers: V1Model.Delete_sample_v1_voices__voice_id__samples__sample_id__deleteHeaders,
    response: {
      200: V1Model.Delete_sample_v1_voices__voice_id__samples__sample_id__deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['samples'],
      summary: 'Delete Sample',
      description: 'Removes a sample by its ID.',
      operationId: 'Delete_sample_v1_voices__voice_id__samples__sample_id__delete',
    },
  })
  .get('/v1/voices/:voice_id/samples/:sample_id/audio', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_getParams,
    headers:
      V1Model.Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_getHeaders,
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['samples'],
      summary: 'Get Audio From Sample',
      description: 'Returns the audio corresponding to a sample attached to a voice.',
      operationId: 'Get_audio_from_sample_v1_voices__voice_id__samples__sample_id__audio_get',
    },
  })
  .get('/v1/voices/:voice_id/settings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Get_voice_settings_v1_voices__voice_id__settings_getParams,
    headers: V1Model.Get_voice_settings_v1_voices__voice_id__settings_getHeaders,
    response: { 200: 'VoiceSettingsResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices'],
      summary: 'Get Voice Settings',
      description:
        'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Get_voice_settings_v1_voices__voice_id__settings_get',
    },
  })
  .post('/v1/voices/:voice_id/settings/edit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Edit_voice_settings_v1_voices__voice_id__settings_edit_postParams,
    headers: V1Model.Edit_voice_settings_v1_voices__voice_id__settings_edit_postHeaders,
    body: V1Model.Edit_voice_settings_v1_voices__voice_id__settings_edit_postBody,
    response: {
      200: V1Model.Edit_voice_settings_v1_voices__voice_id__settings_edit_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['voices'],
      summary: 'Edit Voice Settings',
      description:
        'Edit your settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      operationId: 'Edit_voice_settings_v1_voices__voice_id__settings_edit_post',
    },
  })
