import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'param',
      type({
        ticket_id: type('string').describe(
          'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
        ),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', type(ContactReplyTicketRequestSchema).or(AdminReplyTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
        admin_id: type('string').describe(
          'The unique identifier for the admin which is given by Intercom.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    sValidator('param', type({ ticket_id: 'string', tag_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        admin_id: type('string').describe(
          'The unique identifier for the admin which is given by Intercom.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        conversation_id: type('string').describe(
          'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    sValidator('param', type({ ticket_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    sValidator('param', type({ ticket_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', ChangeTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
