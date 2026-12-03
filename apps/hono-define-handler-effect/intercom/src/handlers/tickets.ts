import { Hono } from 'hono'
import {
  postTicketsTicketIdReplyHandler,
  postTicketsTicketIdTagsHandler,
  deleteTicketsTicketIdTagsTagIdHandler,
  postTicketsTicketIdLinkedConversationsHandler,
  deleteTicketsTicketIdLinkedConversationsIdHandler,
  postTicketsHandler,
  postTicketsEnqueueHandler,
  getTicketsTicketIdHandler,
  putTicketsTicketIdHandler,
  deleteTicketsTicketIdHandler,
  postTicketsTicketIdChangeTypeHandler,
  postTicketsSearchHandler,
} from '../routes'

export const ticketsHandler = new Hono()
  .post(
    '/tickets/:ticket_id/reply',
    postTicketsTicketIdReplyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets/:ticket_id/tags',
    postTicketsTicketIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    deleteTicketsTicketIdTagsTagIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    postTicketsTicketIdLinkedConversationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    deleteTicketsTicketIdLinkedConversationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets',
    postTicketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets/enqueue',
    postTicketsEnqueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tickets/:ticket_id',
    getTicketsTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tickets/:ticket_id',
    putTicketsTicketIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tickets/:ticket_id',
    deleteTicketsTicketIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets/:ticket_id/change_type',
    postTicketsTicketIdChangeTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tickets/search',
    postTicketsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
