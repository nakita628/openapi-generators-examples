import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
  WebhookSchema,
  WebhooksCreatePayloadSchema,
  WebhooksListResponseSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
    Webhook: WebhookSchema,
    WebhooksCreatePayload: WebhooksCreatePayloadSchema,
    WebhooksListResponse: WebhooksListResponseSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.LISTWebhooksQuery,
    response: { 200: 'WebhooksListResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description:
        'Requests to this endpoint return a list of your webhooks (with all their details). You can filter what the webhook list that the API returns using the parameters described below.',
      operationId: 'LIST-webhooks',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhooksCreatePayload',
    response: { 201: 'Webhook', 400: 'BadRequest' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description:
        'Webhooks can push notifications to your server, rather than polling api.video for changes. We currently offer four events: \n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
      operationId: 'POST-webhooks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.GETWebhookParams,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Show Webhook details',
      description: 'This call provides the same JSON information provided on Webjhook creation.',
      operationId: 'GET-Webhook',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.DELETEWebhookParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a Webhook',
      description: 'This endpoint will delete the indicated webhook.',
      operationId: 'DELETE-webhook',
      security: [{ bearerAuth: [] }],
    },
  })
