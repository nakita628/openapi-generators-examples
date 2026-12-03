import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AnnotationsSchema,
  ColumnBoundSchema,
  CustomOutputPostSchema,
  DocumentModelGetSchema,
  EnrichmentModelPostSchema,
  FilterModelSchema,
  LinesSchema,
  SectionAtomSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  TimingsModelGetSchema,
  WorkflowModelSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  postDocuments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsCustomOutput: t.procedure
    .input(Schema.toStandardSchemaV1(CustomOutputPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsEnrich: t.procedure
    .input(Schema.toStandardSchemaV1(EnrichmentModelPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsFileQueryDataType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('document'))),
          document_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsQueryQueryType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_type: Schema.String,
          filter: Schema.optionalKey(FilterModelSchema),
          type: Schema.optionalKey(
            Schema.Literals([
              'inbox',
              'get-todo-count',
              'get-todo-escalated-count',
              'get-oldest-todo',
              'get-oldest-escalated-todo',
              'get-finished-me',
              'get-finished-team',
              'next-document',
              'prev-document',
              'get-next-uuid',
              'avg-time',
            ]).annotate({ jsonSchemaExamples: ['inbox'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          how: Schema.optionalKey(Schema.Literals(['FULL', 'SOURCE_FILES'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdCompareVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          cmp_version_1: Schema.String,
          cmp_version_2: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdCustomOutput: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          annotations: Schema.optionalKey(AnnotationsSchema),
          cmp_version: Schema.optionalKey(Schema.String),
          evaluate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          lines: Schema.optionalKey(LinesSchema),
          name: Schema.optionalKey(Schema.String),
          sections: Schema.optionalKey(Schema.Array(SectionAtomSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdLastVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          is_evaluated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdOriginalFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPagePageRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPageThumbnailPageRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ document_id: Schema.String, page_range: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdProcessTableAnnotation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          bottom_right: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(3, 3)),
          ),
          columns: Schema.optionalKey(Schema.Array(ColumnBoundSchema)),
          first_row_y_bounds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(2, 2)),
          ),
          header_bottom_y: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          top_left: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isBetweenLength(3, 3)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdReprocess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('reprocessed'))),
          reviewer: Schema.Literals(['Human', 'Machine']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Machine')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdReversePageRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdStatusData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String,
          escalate: Schema.optionalKey(StateModelGetSchema),
          last_version: Schema.optionalKey(Schema.String),
          lock: Schema.optionalKey(StateModelGetSchema),
          opened_by: Schema.optionalKey(StateModelGetSchema),
          reject: Schema.optionalKey(StateModelGetSchema),
          status_data: Schema.optionalKey(StatusDataModelSchema),
          submitted: Schema.optionalKey(StateModelGetSchema),
          timings: Schema.optionalKey(TimingsModelGetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdText: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsInboxIdCopyInbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          document_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsInboxIdMoveInbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          document_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
