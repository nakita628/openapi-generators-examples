import { Elysia, t } from 'elysia'
import {
  BuyMuseumTicketsSchema,
  DateSchema,
  EmailSchema,
  EventIdSchema,
  MuseumTicketsConfirmationSchema,
  TicketSchema,
  TicketConfirmationSchema,
  TicketIdSchema,
  TicketMessageSchema,
  TicketTypeSchema,
} from '../../components/schemas'
import { TicketsModel } from './model'

export const tickets = new Elysia()
  .model({
    BuyMuseumTickets: BuyMuseumTicketsSchema,
    Date: DateSchema,
    Email: EmailSchema,
    EventId: EventIdSchema,
    MuseumTicketsConfirmation: MuseumTicketsConfirmationSchema,
    Ticket: TicketSchema,
    TicketConfirmation: TicketConfirmationSchema,
    TicketId: TicketIdSchema,
    TicketMessage: TicketMessageSchema,
    TicketType: TicketTypeSchema,
  })
  .post('/tickets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuyMuseumTickets',
    response: { 201: 'MuseumTicketsConfirmation', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tickets'],
      summary: 'Buy museum tickets',
      description: 'Purchase museum tickets for general entry or special events.',
      operationId: 'buyMuseumTickets',
    },
  })
  .get('/tickets/:ticketId/qr', ({ params }) => { throw new Error('Not implemented') }, {
    params: TicketsModel.getTicketCodeParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tickets'],
      summary: 'Get ticket QR code',
      description: 'Return an image of your ticket with scannable QR code. Used for event entry.',
      operationId: 'getTicketCode',
    },
  })
