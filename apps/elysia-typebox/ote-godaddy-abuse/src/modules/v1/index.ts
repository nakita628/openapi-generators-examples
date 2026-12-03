import { Elysia, t } from 'elysia'
import { AbuseTicketCreateSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ AbuseTicketCreate: AbuseTicketCreateSchema })
  .get('/v1/abuse/tickets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTicketsQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['v1'],
      summary: 'List all abuse tickets ids that match user provided filters',
      operationId: 'getTickets',
    },
  })
  .post('/v1/abuse/tickets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbuseTicketCreate',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: { tags: ['v1'], summary: 'Create a new abuse ticket', operationId: 'createTicket' },
  })
  .get('/v1/abuse/tickets/:ticketId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTicketInfoParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['v1'],
      summary: 'Return the abuse ticket data for a given ticket id',
      operationId: 'getTicketInfo',
    },
  })
