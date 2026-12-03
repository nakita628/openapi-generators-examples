import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.description(
            'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
          ),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', v.union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['780'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    sValidator('param', v.object({ ticket_id: v.string(), tag_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
          ),
          v.metadata({ examples: ['204'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    sValidator('param', v.object({ ticket_id: v.string(), id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    sValidator('param', v.object({ ticket_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', ChangeTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
