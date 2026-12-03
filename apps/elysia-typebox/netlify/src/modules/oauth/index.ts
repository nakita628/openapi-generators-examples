import { Elysia } from 'elysia'
import { AccessTokenSchema, ErrorSchema, TicketSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ AccessToken: AccessTokenSchema, Error: ErrorSchema, Ticket: TicketSchema })
  .post('/oauth/tickets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OauthModel.createTicketQuery,
    body: OauthModel.createTicketBody,
    response: { 201: 'Ticket', 401: 'Error', 422: 'Error', default: 'Error' },
    detail: { tags: ['ticket'], summary: 'Create an OAuth ticket', operationId: 'createTicket' },
  })
  .get('/oauth/tickets/:ticket_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthModel.showTicketParams,
    response: { 200: 'Ticket', default: 'Error' },
    detail: { tags: ['ticket'], summary: 'Get an OAuth ticket', operationId: 'showTicket' },
  })
  .post('/oauth/tickets/:ticket_id/exchange', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthModel.exchangeTicketParams,
    response: { 201: 'AccessToken', default: 'Error' },
    detail: {
      tags: ['accessToken'],
      summary: 'Exchange an OAuth ticket for an access token',
      operationId: 'exchangeTicket',
    },
  })
