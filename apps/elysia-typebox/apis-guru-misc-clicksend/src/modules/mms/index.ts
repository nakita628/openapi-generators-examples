import { Elysia, t } from 'elysia'
import { MmsModel } from './model'

export const mms = new Elysia()
  .put('/mms/cancel-all', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['MMS'], summary: 'Cancel All MMS', operationId: 'Cancel All MMS' },
  })
  .get('/mms/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: MmsModel.ExportMMSHistoryParams,
    response: { 200: t.Void() },
    detail: { tags: ['MMS'], summary: 'Export MMS History', operationId: 'Export MMS History' },
  })
  .post('/mms/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: MmsModel.GetPriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['MMS'],
      summary: 'Get Price',
      operationId: 'Get Price',
      security: [{ basic: [] }],
    },
  })
  .get('/mms/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['MMS'],
      summary: 'Get all Delivery Receipts',
      operationId: 'Get all Delivery Receipts',
    },
  })
  .put('/mms/receipts-read', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['MMS'],
      summary: 'Mark Receipts As Read',
      operationId: 'Mark Receipts As Read',
    },
  })
  .get('/mms/receipts/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MmsModel.GetDeliveryReceiptParams,
    response: { 200: t.Void() },
    detail: { tags: ['MMS'], summary: 'Get Delivery Receipt', operationId: 'Get Delivery Receipt' },
  })
  .post('/mms/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: MmsModel.SendMMSBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['MMS'],
      summary: 'Send MMS',
      operationId: 'Send MMS',
      security: [{ basic: [] }],
    },
  })
  .put('/mms/:message_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: MmsModel.CancelMMSParams,
    response: { 200: t.Void() },
    detail: { tags: ['MMS'], summary: 'Cancel MMS', operationId: 'Cancel MMS' },
  })
