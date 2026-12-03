import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        ticket_id: z
          .string()
          .meta({
            description:
              'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
            examples: ['123'],
          }),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', z.xor([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the tag which is given by Intercom',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['780'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    sValidator('param', z.object({ ticket_id: z.string(), tag_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['123'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({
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
    sValidator('param', z.object({ ticket_id: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    sValidator('param', z.object({ ticket_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ChangeTicketTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
