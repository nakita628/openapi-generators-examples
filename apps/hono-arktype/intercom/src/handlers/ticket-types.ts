import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateTicketTypeAttributeRequestSchema,
  CreateTicketTypeRequestSchema,
  IntercomVersionSchema,
  UpdateTicketTypeAttributeRequestSchema,
  UpdateTicketTypeRequestSchema,
} from '../components'

export const ticketTypesHandler = new Hono()
  .post(
    '/ticket_types/:ticket_type_id/attributes',
    sValidator('param', type({ ticket_type_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    sValidator('param', type({ ticket_type_id: 'string', attribute_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ticket_types',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types/:ticket_type_id',
    sValidator('param', type({ ticket_type_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id',
    sValidator('param', type({ ticket_type_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
