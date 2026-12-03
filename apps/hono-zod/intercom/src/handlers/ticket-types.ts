import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ ticket_type_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    sValidator('param', z.object({ ticket_type_id: z.string(), attribute_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ticket_types',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types/:ticket_type_id',
    sValidator('param', z.object({ ticket_type_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id',
    sValidator('param', z.object({ ticket_type_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
