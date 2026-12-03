import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.optionalKey(CollectionsSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          sort: Schema.optionalKey(TicketsSortSchema),
          filter: Schema.optionalKey(IssuesFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          assignees: Schema.optionalKey(Schema.Array(AssigneeSchema)),
          completed_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'When the ticket was completed',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
              jsonSchemaExamples: ['I am facing issues with my internet connection'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Due date of the ticket',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          id: IdSchema,
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The ticket's parent ID",
              jsonSchemaExamples: ['12345'],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['low', 'normal', 'high', 'urgent']).annotate({
              description: 'Priority of the ticket',
              jsonSchemaExamples: ['high'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
              jsonSchemaExamples: ['open'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject of the ticket',
              jsonSchemaExamples: ['Technical Support Request'],
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(CollectionTagSchema)),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "The ticket's type",
              jsonSchemaExamples: ['Technical'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          assignees: Schema.optionalKey(Schema.Array(AssigneeSchema)),
          completed_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'When the ticket was completed',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
              jsonSchemaExamples: ['I am facing issues with my internet connection'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Due date of the ticket',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          id: IdSchema,
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The ticket's parent ID",
              jsonSchemaExamples: ['12345'],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['low', 'normal', 'high', 'urgent']).annotate({
              description: 'Priority of the ticket',
              jsonSchemaExamples: ['high'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
              jsonSchemaExamples: ['open'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject of the ticket',
              jsonSchemaExamples: ['Technical Support Request'],
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(CollectionTagSchema)),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "The ticket's type",
              jsonSchemaExamples: ['Technical'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          ticket_id: Schema.String,
          sort: Schema.optionalKey(CommentsSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          ticket_id: Schema.String,
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body of the comment',
              jsonSchemaExamples: ['What internet provider do you use?'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          id: Schema.optionalKey(IdSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          ticket_id: Schema.String,
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCommentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          ticket_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          ticket_id: Schema.String,
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body of the comment',
              jsonSchemaExamples: ['What internet provider do you use?'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
