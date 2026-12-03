import { Hono } from 'hono'
import {
  putVoiceCancelAllHandler,
  getVoiceHistoryExportFilenameFilenameHandler,
  getVoiceHistoryDateFromDateFromDateToDateToHandler,
  getVoiceLangHandler,
  postVoicePriceHandler,
  getVoiceReceiptsHandler,
  postVoiceReceiptsHandler,
  putVoiceReceiptsReadDateBeforeDateBeforeHandler,
  getVoiceReceiptsMessageIdHandler,
  postVoiceSendHandler,
  putVoiceMessageIdCancelHandler,
} from '../routes'

export const voiceHandler = new Hono()
  .put(
    '/voice/cancel-all',
    putVoiceCancelAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice/history/export?filename=:filename',
    getVoiceHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    getVoiceHistoryDateFromDateFromDateToDateToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice/lang',
    getVoiceLangHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice/price',
    postVoicePriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice/receipts',
    getVoiceReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice/receipts',
    postVoiceReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice/receipts-read?date_before=:date_before',
    putVoiceReceiptsReadDateBeforeDateBeforeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice/receipts/:message_id',
    getVoiceReceiptsMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice/send',
    postVoiceSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice/:message_id/cancel',
    putVoiceMessageIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
