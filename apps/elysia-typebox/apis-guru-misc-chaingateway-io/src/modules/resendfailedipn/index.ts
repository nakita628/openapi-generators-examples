import { Elysia } from 'elysia'
import { ResendFailedIPNSchema, ResendFailedIPNRequestSchema } from '../../components/schemas'
import { ResendfailedipnModel } from './model'

export const resendfailedipn = new Elysia()
  .model({
    ResendFailedIPN: ResendFailedIPNSchema,
    ResendFailedIPNRequest: ResendFailedIPNRequestSchema,
  })
  .post('/resendFailedIPN', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ResendfailedipnModel.resendFailedIPNHeaders,
    body: 'ResendFailedIPNRequest',
    response: { 200: 'ResendFailedIPN' },
    detail: {
      tags: ['Subscription/IPN Requests'],
      summary: 'resendFailedIPN',
      description: 'Returns all subscriptions/IPNs created with an account.',
      operationId: 'resendFailedIPN',
    },
  })
