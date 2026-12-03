import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AdminReplyTicketRequestSchema,
  ChangeTicketTypeRequestSchema,
  ContactReplyTicketRequestSchema,
  CreateTicketRequestSchema,
  IntercomVersionSchema,
  SearchRequestSchema,
  UpdateTicketRequestSchema,
} from '../components'

export const ticketsHandler = new Hono()
  .post(
    '/tickets/:ticket_id/reply',
    tbValidator(
      'param',
      Type.Object({
        ticket_id: Type.String({
          description:
            'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
          examples: ['123'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description: 'The unique identifier for the tag which is given by Intercom',
          examples: ['7522907'],
        }),
        admin_id: Type.String({
          description: 'The unique identifier for the admin which is given by Intercom.',
          examples: ['780'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String(), tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        admin_id: Type.String({
          description: 'The unique identifier for the admin which is given by Intercom.',
          examples: ['123'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description:
            'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
          examples: ['204'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    tbValidator('param', Type.Object({ ticket_id: Type.String(), id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', ChangeTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
