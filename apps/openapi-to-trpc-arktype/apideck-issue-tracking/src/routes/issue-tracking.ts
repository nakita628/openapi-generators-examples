import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssigneeSchema,
  CollectionTagSchema,
  CollectionsSortSchema,
  CommentsSortSchema,
  CreateCommentResponseSchema,
  CreateTicketResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  DeleteCommentResponseSchema,
  DeleteTicketResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionTagsResponseSchema,
  GetCollectionUserResponseSchema,
  GetCollectionUsersResponseSchema,
  GetCollectionsResponseSchema,
  GetCommentResponseSchema,
  GetCommentsResponseSchema,
  GetTicketResponseSchema,
  GetTicketsResponseSchema,
  IdSchema,
  IssuesFilterSchema,
  TicketsSortSchema,
  UpdateCommentResponseSchema,
  UpdateTicketResponseSchema,
  UpdatedAtSchema,
} from '../components'

const t = initTRPC.create()

export const issueTrackingRouter = t.router({
  getIssueTrackingCollections: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'sort?': CollectionsSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTags: t.procedure
    .input(
      type({
        collection_id: 'string',
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetCollectionTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        collection_id: 'string',
        'sort?': TicketsSortSchema,
        'filter?': IssuesFilterSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        collection_id: 'string',
        'assignees?': type(AssigneeSchema).array(),
        'completed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the ticket was completed'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string').describe(
          "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
        ),
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Due date of the ticket'),
        id: IdSchema,
        'parent_id?': type('string').describe("The ticket's parent ID"),
        'priority?': type("'low' | 'normal' | 'high' | 'urgent'").describe(
          'Priority of the ticket',
        ),
        'status?': type('string | null').describe(
          'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
        ),
        'subject?': type('string').describe('Subject of the ticket'),
        'tags?': type(CollectionTagSchema).array(),
        'type?': type('string').describe("The ticket's type"),
        'updated_at?': UpdatedAtSchema,
      }),
    )
    .output(CreateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: 'string',
        'raw?': 'boolean',
        collection_id: 'string',
        'fields?': 'string | null',
      }),
    )
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(type({ ticket_id: 'string', 'raw?': 'boolean', collection_id: 'string' }))
    .output(DeleteTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      type({
        ticket_id: 'string',
        'raw?': 'boolean',
        collection_id: 'string',
        'assignees?': type(AssigneeSchema).array(),
        'completed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the ticket was completed'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string').describe(
          "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
        ),
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Due date of the ticket'),
        id: IdSchema,
        'parent_id?': type('string').describe("The ticket's parent ID"),
        'priority?': type("'low' | 'normal' | 'high' | 'urgent'").describe(
          'Priority of the ticket',
        ),
        'status?': type('string | null').describe(
          'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
        ),
        'subject?': type('string').describe('Subject of the ticket'),
        'tags?': type(CollectionTagSchema).array(),
        'type?': type('string').describe("The ticket's type"),
        'updated_at?': UpdatedAtSchema,
      }),
    )
    .output(UpdateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        collection_id: 'string',
        ticket_id: 'string',
        'sort?': CommentsSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        collection_id: 'string',
        ticket_id: 'string',
        'body?': type('string').describe('Body of the comment'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'id?': IdSchema,
        'updated_at?': UpdatedAtSchema,
      }),
    )
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        collection_id: 'string',
        ticket_id: 'string',
        'fields?': 'string | null',
      }),
    )
    .output(GetCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', collection_id: 'string', ticket_id: 'string' }))
    .output(DeleteCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        collection_id: 'string',
        ticket_id: 'string',
        'body?': type('string').describe('Body of the comment'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'updated_at?': UpdatedAtSchema,
      }),
    )
    .output(UpdateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsers: t.procedure
    .input(
      type({
        collection_id: 'string',
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetCollectionUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsersId: t.procedure
    .input(
      type({
        collection_id: 'string',
        id: 'string',
        'raw?': 'boolean',
        'fields?': 'string | null',
      }),
    )
    .output(GetCollectionUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
