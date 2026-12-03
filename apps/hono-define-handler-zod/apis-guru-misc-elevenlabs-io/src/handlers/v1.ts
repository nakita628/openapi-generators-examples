import { Hono } from 'hono'
import {
  getV1HistoryHandler,
  postV1HistoryDeleteHandler,
  postV1HistoryDownloadHandler,
  deleteV1HistoryHistoryItemIdHandler,
  getV1HistoryHistoryItemIdAudioHandler,
  postV1TextToSpeechVoiceIdHandler,
  postV1TextToSpeechVoiceIdStreamHandler,
  getV1UserHandler,
  getV1UserSubscriptionHandler,
  getV1VoicesHandler,
  postV1VoicesAddHandler,
  getV1VoicesSettingsDefaultHandler,
  getV1VoicesVoiceIdHandler,
  deleteV1VoicesVoiceIdHandler,
  postV1VoicesVoiceIdEditHandler,
  deleteV1VoicesVoiceIdSamplesSampleIdHandler,
  getV1VoicesVoiceIdSamplesSampleIdAudioHandler,
  getV1VoicesVoiceIdSettingsHandler,
  postV1VoicesVoiceIdSettingsEditHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/history',
    getV1HistoryHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/history/delete',
    postV1HistoryDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/history/download',
    postV1HistoryDownloadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/history/:history_item_id',
    deleteV1HistoryHistoryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/history/:history_item_id/audio',
    getV1HistoryHistoryItemIdAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id',
    postV1TextToSpeechVoiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/text-to-speech/:voice_id/stream',
    postV1TextToSpeechVoiceIdStreamHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user',
    getV1UserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user/subscription',
    getV1UserSubscriptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices',
    getV1VoicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/add',
    postV1VoicesAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/settings/default',
    getV1VoicesSettingsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id',
    getV1VoicesVoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/:voice_id',
    deleteV1VoicesVoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/:voice_id/edit',
    postV1VoicesVoiceIdEditHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/voices/:voice_id/samples/:sample_id',
    deleteV1VoicesVoiceIdSamplesSampleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id/samples/:sample_id/audio',
    getV1VoicesVoiceIdSamplesSampleIdAudioHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices/:voice_id/settings',
    getV1VoicesVoiceIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/voices/:voice_id/settings/edit',
    postV1VoicesVoiceIdSettingsEditHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
