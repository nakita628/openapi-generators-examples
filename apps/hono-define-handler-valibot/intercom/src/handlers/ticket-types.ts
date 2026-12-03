import { Hono } from 'hono'
import {
  postTicketTypesTicketTypeIdAttributesHandler,
  putTicketTypesTicketTypeIdAttributesAttributeIdHandler,
  getTicketTypesHandler,
  postTicketTypesHandler,
  getTicketTypesTicketTypeIdHandler,
  putTicketTypesTicketTypeIdHandler,
} from '../routes'

export const ticketTypesHandler = new Hono()
  .post(
    '/ticket_types/:ticket_type_id/attributes',
    postTicketTypesTicketTypeIdAttributesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    putTicketTypesTicketTypeIdAttributesAttributeIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ticket_types',
    getTicketTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ticket_types',
    postTicketTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ticket_types/:ticket_type_id',
    getTicketTypesTicketTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ticket_types/:ticket_type_id',
    putTicketTypesTicketTypeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
