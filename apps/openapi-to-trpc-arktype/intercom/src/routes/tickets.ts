import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConversationSchema,
  CreateTicketRequestSchema,
  JobsSchema,
  SearchRequestSchema,
  TagSchema,
  TicketDeletedSchema,
  TicketListSchema,
  TicketReplySchema,
  TicketSchema,
} from '../components'

const t = initTRPC.create()

export const ticketsRouter = t.router({
  postTicketsTicketIdReply: t.procedure
    .input(
      type({
        ticket_id: type('string').describe(
          'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
        ),
        'skip_notifications?': type('boolean').describe(
          'Option to disable notifications when replying to a Ticket.',
        ),
      }),
    )
    .output(TicketReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdTags: t.procedure
    .input(
      type({
        ticket_id: 'string',
        id: type('string').describe('The unique identifier for the tag which is given by Intercom'),
        admin_id: type('string').describe(
          'The unique identifier for the admin which is given by Intercom.',
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdTagsTagId: t.procedure
    .input(
      type({
        ticket_id: 'string',
        tag_id: 'string',
        admin_id: type('string').describe(
          'The unique identifier for the admin which is given by Intercom.',
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdLinkedConversations: t.procedure
    .input(
      type({
        ticket_id: 'string',
        conversation_id: type('string').describe(
          'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdLinkedConversationsId: t.procedure
    .input(type({ ticket_id: 'string', id: 'string' }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTickets: t.procedure
    .input(CreateTicketRequestSchema)
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsEnqueue: t.procedure
    .input(CreateTicketRequestSchema)
    .output(JobsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketId: t.procedure
    .input(type({ ticket_id: 'string' }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: 'string',
        'skip_notifications?': type('boolean').describe(
          'Option to disable notifications when a Ticket is updated.',
        ),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketId: t.procedure
    .input(type({ ticket_id: 'string' }))
    .output(TicketDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdChangeType: t.procedure
    .input(
      type({
        ticket_id: 'string',
        ticket_type_id: type('string').describe(
          'The ID of the new ticket type. Must be in the same category as the current type.',
        ),
        ticket_state_id: type('string').describe(
          'The ID of the ticket state for the new ticket type.',
        ),
        'ticket_attributes?': type({}).describe(
          'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
        ),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsSearch: t.procedure
    .input(SearchRequestSchema)
    .output(TicketListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
