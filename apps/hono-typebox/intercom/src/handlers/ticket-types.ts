import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ ticket_type_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    tbValidator(
      'param',
      Type.Object({ ticket_type_id: Type.String(), attribute_id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateTicketTypeAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ticket_types',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types/:ticket_type_id',
    tbValidator('param', Type.Object({ ticket_type_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id',
    tbValidator('param', Type.Object({ ticket_type_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
