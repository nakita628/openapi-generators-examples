import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignConversationRequestSchema,
  CloseConversationRequestSchema,
  ConversationAttributeListSchema,
  ConversationAttributeSchema,
  ConversationDeletedSchema,
  ConversationListSchema,
  ConversationParticipantsResponseSchema,
  ConversationSchema,
  ConversationStreamTokenSchema,
  CreateConversationAttributeRequestSchema,
  CreateConversationRequestSchema,
  CreateConversationStreamTokenRequestSchema,
  CustomAttributesRequestSchema,
  CustomerRequestSchema,
  DeletedConversationListSchema,
  HandlingEventListSchema,
  HitlEventListSchema,
  MessageSchema,
  MultipleFilterSearchRequestSchema,
  OpenConversationRequestSchema,
  RatedConversationSchema,
  RedactConversationRequestSchema,
  ReplyConversationRequestSchema,
  SideConversationListSchema,
  SingleFilterSearchRequestSchema,
  SnoozeConversationRequestSchema,
  StartingAfterPagingSchema,
  TagSchema,
  TicketRequestCustomAttributesSchema,
  TicketSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversationIdTags: t.procedure
    .input(
      type({
        conversation_id: 'string',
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
  deleteConversationsConversationIdTagsTagId: t.procedure
    .input(
      type({
        conversation_id: 'string',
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
  getConversations: t.procedure
    .input(
      type({
        'per_page?': 'number.integer <= 150',
        'starting_after?': 'string',
        'include_monitors?': 'boolean',
        'include_scorecards?': 'boolean',
      }),
    )
    .output(ConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(CreateConversationRequestSchema)
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: 'number.integer',
        'display_as?': 'string',
        'include_translations?': 'boolean',
        'include_email_history?': 'boolean',
        'parts_created_after?': 'number.integer',
        'parts_created_before?': 'number.integer',
        'include_monitors?': 'boolean',
        'include_scorecards?': 'boolean',
      }),
    )
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      type({
        conversation_id: 'number.integer',
        'display_as?': 'string',
        'read?': type('boolean').describe('Mark a conversation as read within Intercom.'),
        'title?': type('string').describe('The title given to the conversation'),
        'custom_attributes?': CustomAttributesRequestSchema,
        'company_id?': type('string').describe(
          'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(type({ conversation_id: 'number.integer', 'retain_metrics?': 'boolean' }))
    .output(ConversationDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearch: t.procedure
    .input(
      type({
        'include_monitors?': 'boolean',
        'include_scorecards?': 'boolean',
        query: type(SingleFilterSearchRequestSchema).or(MultipleFilterSearchRequestSchema),
        'pagination?': StartingAfterPagingSchema,
        'sort?': type({
          field: type('string').describe(
            "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
          ),
          'order?': type("'ascending' | 'descending'").describe('The sort order.'),
        }).describe("How to sort the results. Without it, the endpoint's default order is used."),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(type({ conversation_id: 'string', body: ReplyConversationRequestSchema }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdParts: t.procedure
    .input(
      type({
        conversation_id: 'string',
        body: type(
          type(type(CloseConversationRequestSchema).or(SnoozeConversationRequestSchema)).or(
            OpenConversationRequestSchema,
          ),
        ).or(AssignConversationRequestSchema),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdCustomers: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'admin_id?': type('string').describe(
          'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
        ),
        'intercom_user_id?': type('string').describe(
          'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
        ),
        'user_id?': type('string').describe(
          'The `external_id` you have defined for the contact who is adding the new participant.',
        ),
        'email?': type('string').describe(
          'The email of the contact who is adding the new participant.',
        ),
        customer: CustomerRequestSchema.describe(
          'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
        ),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdCustomersContactId: t.procedure
    .input(
      type({
        conversation_id: 'string',
        contact_id: 'string',
        admin_id: type('string').describe('The `id` of the admin who is performing the action.'),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHandlingEvents: t.procedure
    .input(type({ id: 'string' }))
    .output(HandlingEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHitlEvents: t.procedure
    .input(type({ id: 'string' }))
    .output(HitlEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdSideConversations: t.procedure
    .input(type({ id: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer <= 50' }))
    .output(SideConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdRating: t.procedure
    .input(
      type({
        conversation_id: 'string',
        intercom_user_id: type('string').describe(
          'The unique identifier for the contact the rating request was sent to.',
        ),
        rating: type('number.integer >= 1 & number.integer <= 5').describe(
          'The rating, from 1 to 5.',
        ),
        'remark?': type('string').describe('Free text from the contact to go with the rating.'),
      }),
    )
    .output(RatedConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsRedact: t.procedure
    .input(RedactConversationRequestSchema)
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIdMerge: t.procedure
    .input(
      type({
        id: 'string',
        merge_into_conversation_id: type('number.integer').describe(
          'The ID of the primary (target) conversation to merge into.',
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdConvert: t.procedure
    .input(
      type({
        conversation_id: 'number.integer',
        ticket_type_id: type('string').describe(
          'The ID of the type of ticket you want to convert the conversation to',
        ),
        'ticket_state_id?': type('string').describe(
          'The ID of the ticket state associated with the ticket type.',
        ),
        'attributes?': TicketRequestCustomAttributesSchema,
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDeleted: t.procedure
    .input(
      type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 60', 'order?': 'string' }),
    )
    .output(DeletedConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsStreamToken: t.procedure
    .input(CreateConversationStreamTokenRequestSchema)
    .output(ConversationStreamTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsStreamToken: t.procedure
    .input(type({ external_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributes: t.procedure
    .input(type({ 'include_archived?': 'boolean' }))
    .output(ConversationAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributes: t.procedure
    .input(CreateConversationAttributeRequestSchema)
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ConversationAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').describe('Name of the attribute.'),
        'description?': type('string').describe('Readable description of the attribute.'),
        'multiline?': type('boolean').describe(
          '(String data type only) Whether this string attribute is multiline.',
        ),
        'required?': type('boolean').describe('Whether this attribute is required.'),
        'visible_to_team_ids?': type('string[]').describe(
          'Team IDs that can see this attribute. Empty array means all teams.',
        ),
        'reference?': type({
          type: type("'one' | 'many'").describe(
            'The cardinality of the relationship: `one` or `many`.',
          ),
          'object_type_id?': type('string').describe('The ID of the related custom object type.'),
        }).describe('(Relationship data type only) Reference configuration for related objects.'),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributesIdOptions: t.procedure
    .input(
      type({
        id: 'number.integer',
        label: type('string').describe('The label for the new option.'),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesIdOptionsOptionId: t.procedure
    .input(
      type({
        id: 'number.integer',
        option_id: 'string',
        label: type('string').describe('The updated label for the option.'),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesIdOptionsOptionId: t.procedure
    .input(type({ id: 'number.integer', option_id: 'string' }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
