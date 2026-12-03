import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateTicketTypeRequestSchema,
  TicketTypeAttributeSchema,
  TicketTypeListSchema,
  TicketTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ticketTypesRouter = t.router({
  postTicketTypesTicketTypeIdAttributes: t.procedure
    .input(
      type({
        ticket_type_id: 'string',
        name: type('string').describe('The name of the ticket type attribute'),
        'description?': type('string').describe(
          'The description of the attribute presented to the teammate or contact',
        ),
        data_type: type(
          "'string' | 'list' | 'integer' | 'decimal' | 'boolean' | 'datetime' | 'files'",
        ).describe('The data type of the attribute'),
        'required_to_create?': type('boolean').describe(
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        ),
        'required_to_create_for_contacts?': type('boolean').describe(
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        ),
        'visible_on_create?': type('boolean').describe(
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        ),
        'visible_to_contacts?': type('boolean').describe(
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        ),
        'multiline?': type('boolean').describe(
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        ),
        'list_items?': type('string').describe(
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        ),
        'allow_multiple_values?': type('boolean').describe(
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        ),
      }),
    )
    .output(TicketTypeAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeIdAttributesAttributeId: t.procedure
    .input(
      type({
        ticket_type_id: 'string',
        attribute_id: 'string',
        'name?': type('string').describe('The name of the ticket type attribute'),
        'description?': type('string').describe(
          'The description of the attribute presented to the teammate or contact',
        ),
        'required_to_create?': type('boolean').describe(
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        ),
        'required_to_create_for_contacts?': type('boolean').describe(
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        ),
        'visible_on_create?': type('boolean').describe(
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        ),
        'visible_to_contacts?': type('boolean').describe(
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        ),
        'multiline?': type('boolean').describe(
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        ),
        'list_items?': type('string').describe(
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        ),
        'allow_multiple_values?': type('boolean').describe(
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        ),
        'archived?': type('boolean').describe(
          'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
        ),
      }),
    )
    .output(TicketTypeAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypes: t.procedure.output(TicketTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTicketTypes: t.procedure
    .input(CreateTicketTypeRequestSchema)
    .output(TicketTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypesTicketTypeId: t.procedure
    .input(type({ ticket_type_id: 'string' }))
    .output(TicketTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeId: t.procedure
    .input(
      type({
        ticket_type_id: 'string',
        'name?': type('string').describe('The name of the ticket type.'),
        'description?': type('string').describe('The description of the ticket type.'),
        'category?': type("'Customer' | 'Back-office' | 'Tracker'").describe(
          'Category of the Ticket Type.',
        ),
        'icon?': type('string').describe('The icon of the ticket type.'),
        'archived?': type('boolean').describe('The archived status of the ticket type.'),
        'is_internal?': type('boolean').describe(
          'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
        ),
      }),
    )
    .output(TicketTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
