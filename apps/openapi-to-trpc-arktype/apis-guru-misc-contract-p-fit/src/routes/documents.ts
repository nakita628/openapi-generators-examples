import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  postDocumentsCustomOutput: t.procedure.input(CustomOutputPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsEnrich: t.procedure.input(EnrichmentModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDocumentsFileQueryDataType: t.procedure
    .input(type({ data_type: 'string', 'document_ids?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsQueryQueryType: t.procedure
    .input(
      type({
        query_type: 'string',
        'filter?': FilterModelSchema,
        'type?':
          "'inbox' | 'get-todo-count' | 'get-todo-escalated-count' | 'get-oldest-todo' | 'get-oldest-escalated-todo' | 'get-finished-me' | 'get-finished-team' | 'next-document' | 'prev-document' | 'get-next-uuid' | 'avg-time'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure.input(type({ document_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDocumentsDocumentId: t.procedure
    .input(type({ document_id: 'string', 'how?': "'FULL' | 'SOURCE_FILES'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdCompareVersions: t.procedure
    .input(
      type({
        document_id: 'string',
        cmp_version_1: 'string',
        cmp_version_2: 'string',
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdCustomOutput: t.procedure
    .input(type({ document_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdFeedback: t.procedure
    .input(
      type({
        document_id: 'string',
        'annotations?': AnnotationsSchema,
        'cmp_version?': 'string',
        'evaluate?': 'boolean',
        'lines?': LinesSchema,
        'name?': 'string',
        'sections?': type(SectionAtomSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdLastVersion: t.procedure
    .input(
      type({
        document_id: 'string',
        'name?': 'string',
        'source?': 'string',
        'is_evaluated?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdOriginalFile: t.procedure
    .input(type({ document_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPagePageRange: t.procedure
    .input(type({ page_range: 'string', document_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdPageThumbnailPageRange: t.procedure
    .input(type({ document_id: 'string', page_range: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdProcessTableAnnotation: t.procedure
    .input(
      type({
        document_id: 'string',
        'bottom_right?': type('number.integer[]').and(type('unknown[] == 3')),
        'columns?': type(ColumnBoundSchema).array(),
        'first_row_y_bounds?': type('number.integer[]').and(type('unknown[] == 2')),
        'header_bottom_y?': 'number.integer',
        'name?': 'string',
        'top_left?': type('number.integer[]').and(type('unknown[] == 3')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdReprocess: t.procedure
    .input(type({ document_id: 'string', 'name?': 'string', 'reviewer?': "'Human' | 'Machine'" }))
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdReversePageRange: t.procedure
    .input(type({ page_range: 'string', document_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdStatusData: t.procedure
    .input(
      type({
        document_id: 'string',
        'escalate?': StateModelGetSchema,
        'last_version?': 'string',
        'lock?': StateModelGetSchema,
        'opened_by?': StateModelGetSchema,
        'reject?': StateModelGetSchema,
        'status_data?': StatusDataModelSchema,
        'submitted?': StateModelGetSchema,
        'timings?': TimingsModelGetSchema,
      }),
    )
    .output(DocumentModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdText: t.procedure.input(type({ document_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentIdWorkflow: t.procedure
    .input(type({ document_id: 'string' }))
    .output(WorkflowModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsInboxId: t.procedure.input(type({ inbox_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDocumentsInboxIdCopyInbox: t.procedure
    .input(type({ inbox_id: 'string', 'document_ids?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsInboxIdMoveInbox: t.procedure
    .input(type({ inbox_id: 'string', 'document_ids?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
