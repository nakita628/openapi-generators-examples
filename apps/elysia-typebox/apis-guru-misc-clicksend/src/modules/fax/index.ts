import { Elysia, t } from 'elysia'
import { FaxModel } from './model'

export const fax = new Elysia()
  .get('/fax/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxModel.ExportFaxHistoryParams,
    response: { 200: t.Void() },
    detail: { tags: ['Fax'], summary: 'Export Fax History', operationId: 'Export Fax History' },
  })
  .post('/fax/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: FaxModel.postFaxPriceBody,
    response: { 200: t.Void() },
    detail: { tags: ['Fax'], summary: 'Calculate Price', operationId: 'postFaxPrice' },
  })
  .get('/fax/receipts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Fax'],
      summary: 'List of Fax Delivery Receipts',
      operationId: 'List of Fax Delivery Receipts',
    },
  })
  .post('/fax/receipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: FaxModel.AddATestDeliveryReceiptBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fax'],
      summary: 'Add a Test Delivery Receipt',
      operationId: 'Add a Test Delivery Receipt',
    },
  })
  .put('/fax/receipts-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: FaxModel.MarkFaxDeliveryReceiptsAsReadBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fax'],
      summary: 'Mark Fax Delivery Receipts as read',
      operationId: 'Mark Fax Delivery Receipts as read',
    },
  })
  .get('/fax/receipts/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxModel.GetASpecificFaxDeliveryReceiptParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fax'],
      summary: 'Get a Specific Fax Delivery Receipt',
      operationId: 'Get a Specific Fax Delivery Receipt',
    },
  })
  .post('/fax/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: FaxModel.SendFaxBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fax'],
      summary: 'Send Fax',
      description:
        '**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/fax/send` endpoint.',
      operationId: 'Send Fax',
    },
  })
