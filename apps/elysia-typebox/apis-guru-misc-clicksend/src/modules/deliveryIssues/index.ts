import { Elysia, t } from 'elysia'
import { DeliveryIssuesModel } from './model'

export const deliveryIssues = new Elysia()
  .get('/delivery-issues', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Delivery Issues'],
      summary: 'Get Delivery Issues',
      operationId: 'Get Delivery Issues',
    },
  })
  .post('/delivery-issues', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeliveryIssuesModel.CreateDeliveryIssueBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Delivery Issues'],
      summary: 'Create Delivery Issue',
      operationId: 'Create Delivery Issue',
    },
  })
