import { Elysia, t } from 'elysia'
import { VoiceModel } from './model'

export const voice = new Elysia()
  .put('/voice/cancel-all', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Cancel all Voice Calls',
      operationId: 'Cancel all Voice Calls',
    },
  })
  .get('/voice/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: VoiceModel.ExportVoiceHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Export Voice History',
      operationId: 'Export Voice History',
    },
  })
  .get('/voice/lang', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Voice'], summary: 'Voice Languages', operationId: 'Voice Languages' },
  })
  .post('/voice/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: VoiceModel.postVoicePriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Calculate Price',
      operationId: 'postVoicePrice',
      security: [{ basic: [] }],
    },
  })
  .get('/voice/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Voice'], summary: 'Get Voice receipts', operationId: 'Get Voice receipts' },
  })
  .post('/voice/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: VoiceModel.postVoiceReceiptsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Add a Test Delivery Receipt',
      operationId: 'postVoiceReceipts',
    },
  })
  .put('/voice/receipts-read?date_before=:date_before', ({ params }) => { throw new Error('Not implemented') }, {
    params: VoiceModel.MarkedVoiceReceiptsAsReadParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Marked Voice Receipts as Read',
      operationId: 'Marked Voice Receipts as Read',
    },
  })
  .get('/voice/receipts/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VoiceModel.GetSpecificVoiceReceiptParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Get Specific Voice Receipt',
      operationId: 'Get Specific Voice Receipt',
    },
  })
  .post('/voice/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: VoiceModel.SendAVoiceCallBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Send a Voice Call',
      description:
        'You can post **up to 1000 messages** with each API call.\n\nWe support some SSML tags allowing custom breaks or pauses to be entered, and the readout rate to be altered. [More info](https://help.clicksend.com/voice/how-to-adjust-tts-voice-calls).',
      operationId: 'Send a Voice Call',
      security: [{ basic: [] }],
    },
  })
  .put('/voice/:message_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: VoiceModel.CancelASpecificVoiceCallParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Voice'],
      summary: 'Cancel a Specific Voice Call',
      operationId: 'Cancel a Specific Voice Call',
    },
  })
