import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  SupportRequestInputSchema,
  SupportRequestInputPrioritySchema,
} from '../../components/schemas'
import { SupportRequestsModel } from './model'

export const supportRequests = new Elysia()
  .model({
    Error: ErrorSchema,
    SupportRequestInput: SupportRequestInputSchema,
    SupportRequestInputPriority: SupportRequestInputPrioritySchema,
  })
  .post('/support-requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupportRequestInput',
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['SupportRequest'],
      summary: 'Create a support ticket',
      description: 'Support Ticket.',
      operationId: 'requestSuppert',
    },
  })
