import { Elysia, t } from 'elysia'
import {
  AggregationPipelinePostSchema,
  CustomAtomSchema,
  CustomOutputPostSchema,
  DocumentIdsSchema,
  DocumentModelGetSchema,
  EnrichmentModelPostSchema,
  EvaluationAtomSchema,
  ExcelAtomSchema,
  FileModelGetSchema,
  FilterAtomSchema,
  FilterModelSchema,
  FilterOIdListModelSchema,
  FilterOIdModelSchema,
  FilterOIdModelDocSchema,
  FilterTimeModelSchema,
  FilterTimingsFieldModelSchema,
  FilterTimingsModelSchema,
  SectionAtomSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  StatusDataPostSchema,
  TableAnnotationPostSchema,
  TimingsModelGetSchema,
  VersionCompareSchema,
  VersionPostSchema,
  WorkflowModelSchema,
  AnnotationsSchema,
  CellsSchema,
  ColumnBoundSchema,
  LinesSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    AggregationPipelinePost: AggregationPipelinePostSchema,
    CustomAtom: CustomAtomSchema,
    CustomOutputPost: CustomOutputPostSchema,
    DocumentIds: DocumentIdsSchema,
    DocumentModelGet: DocumentModelGetSchema,
    EnrichmentModelPost: EnrichmentModelPostSchema,
    EvaluationAtom: EvaluationAtomSchema,
    ExcelAtom: ExcelAtomSchema,
    FileModelGet: FileModelGetSchema,
    FilterAtom: FilterAtomSchema,
    FilterModel: FilterModelSchema,
    FilterOIdListModel: FilterOIdListModelSchema,
    FilterOIdModel: FilterOIdModelSchema,
    FilterOIdModelDoc: FilterOIdModelDocSchema,
    FilterTimeModel: FilterTimeModelSchema,
    FilterTimingsFieldModel: FilterTimingsFieldModelSchema,
    FilterTimingsModel: FilterTimingsModelSchema,
    SectionAtom: SectionAtomSchema,
    StateModelGet: StateModelGetSchema,
    StatusDataModel: StatusDataModelSchema,
    StatusDataPost: StatusDataPostSchema,
    TableAnnotationPost: TableAnnotationPostSchema,
    TimingsModelGet: TimingsModelGetSchema,
    VersionCompare: VersionCompareSchema,
    VersionPost: VersionPostSchema,
    WorkflowModel: WorkflowModelSchema,
    Annotations: AnnotationsSchema,
    Cells: CellsSchema,
    ColumnBound: ColumnBoundSchema,
    Lines: LinesSchema,
  })
  .post('/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsModel.post_simple_documents_resourceBody,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Upload a new document',
      description:
        'This endpoint is a simplified version of the upload document to inbox one - synchronous mode.\n\nThe upload file will be upload to the given inbox if provided, else fallback to the **invoice** inbox.\nThe file will be processed synchronously, ie the request will blocks until the document was processed\n*or* until it timeout; in this case the document might **not** be correctly processed.\n\n\nFor a more reliable processing use the /documents/{inbox_id} endpoint in async mode\n\n\n**Permission required:** upload',
      operationId: 'post_simple_documents_resource',
    },
  })
  .post('/documents/custom_output', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomOutputPost',
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Generate custom output for documents',
      description:
        'Using the provided filter on documents, will generate a custom output.\n\n**Note:** only excel output is supported at the moment.\n\n**Permission required:** review',
      operationId: 'post_document_custom_output_resource',
    },
  })
  .post('/documents/enrich', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnrichmentModelPost',
    response: { 200: t.Void(), 403: t.Void() },
    detail: { tags: ['documents'], operationId: 'post_enrichment_resource' },
  })
  .post('/documents/file_query/:data_type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_data_resourceParams,
    body: 'DocumentIds',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: { tags: ['documents'], operationId: 'post_document_data_resource' },
  })
  .post('/documents/query/:query_type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_queryParams,
    body: 'AggregationPipelinePost',
    response: { 200: t.Void() },
    detail: { tags: ['documents'], operationId: 'post_document_query' },
  })
  .get('/documents/:document_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_delete_resourceParams,
    response: { 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get the document',
      description:
        'Simple endpoint that will fetch the given document\n\n**Permission required:** review',
      operationId: 'get_document_delete_resource',
    },
  })
  .delete('/documents/:document_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.delete_document_delete_resourceParams,
    query: DocumentsModel.delete_document_delete_resourceQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Delete the document',
      description:
        'how parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\n**WARNING** The removal (of source files and in the database) is permanent\n\n\n**Permission required:** review',
      operationId: 'delete_document_delete_resource',
    },
  })
  .post('/documents/:document_id/compare_versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_compare_versions_resourceParams,
    body: 'VersionCompare',
    response: { 200: t.Void(), 403: t.Void() },
    detail: { tags: ['documents'], operationId: 'post_document_compare_versions_resource' },
  })
  .get('/documents/:document_id/custom_output', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_transform_resourceParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get custom output formatted document',
      description:
        'If you have a custom output configured (this is set by contract.fit team), This allows you to\nget the custom output formatted document.\n\n\n**Permission required:** review',
      operationId: 'get_document_transform_resource',
    },
  })
  .post('/documents/:document_id/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_submit_eval_resourceParams,
    body: 'VersionPost',
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Submit a feedback',
      description:
        'Send a feedback for the given document and optionally evaluate.\n\nWhen a document is to be reviewed, this endpoint is used to send the user feedback.\n\n**Permission required:** submit',
      operationId: 'post_document_submit_eval_resource',
    },
  })
  .get('/documents/:document_id/last_version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_last_version_resourceParams,
    query: DocumentsModel.get_document_last_version_resourceQuery,
    response: { 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get latest version',
      description:
        'Get the latest possible version for this document, optionally with constraints on the source or name\n\n**Permission required:** review',
      operationId: 'get_document_last_version_resource',
    },
  })
  .get('/documents/:document_id/original_file', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_original_file_resourceParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get document original file',
      description:
        'Return the document original file, as attachment.\n\n**Permission required:** review',
      operationId: 'get_document_original_file_resource',
    },
  })
  .get('/documents/:document_id/page/:page_range', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_page_image_resourceParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: { tags: ['documents'], operationId: 'get_document_page_image_resource' },
  })
  .get('/documents/:document_id/page_thumbnail/:page_range', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_page_image_thumbnail_resourceParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: { tags: ['documents'], operationId: 'get_document_page_image_thumbnail_resource' },
  })
  .post('/documents/:document_id/process_table_annotation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_process_table_annotationParams,
    body: 'TableAnnotationPost',
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Process a table-level annotation',
      description:
        'A fast and convenient annotation tool that converts a table-level annotation to cell-level feedback.\n\n**Permission required:** review',
      operationId: 'post_document_process_table_annotation',
    },
  })
  .post('/documents/:document_id/reprocess', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_reprocess_document_resourceParams,
    query: DocumentsModel.post_reprocess_document_resourceQuery,
    headers: DocumentsModel.post_reprocess_document_resourceHeaders,
    response: { 200: 'DocumentModelGet', 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Schedule document reprocessing',
      description:
        'This endpoint schedules (async) reprocessing for the given document;\nit will call the async processing with the given desired version name,\nsimilar to the async document upload but skipping OCR.\nIt works asynchronously, so results need to be consulted by a separate call (or webhook)\n\n\n**Permission required:** upload',
      operationId: 'post_reprocess_document_resource',
    },
  })
  .get('/documents/:document_id/reverse/:page_range', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_reverse_resourceParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: { tags: ['documents'], operationId: 'get_document_reverse_resource' },
  })
  .post('/documents/:document_id/status_data', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_document_status_data_resourceParams,
    headers: DocumentsModel.post_document_status_data_resourceHeaders,
    body: 'StatusDataPost',
    response: { 200: 'DocumentModelGet', 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Update document status',
      description:
        'Update the given document status data with the request user and date.\n\nEach document defines some status:\n- lock\n- escalate\n- reject\n- delete\n- archive\n- submitted\n\nThese fields have 3 attributes:\n- status true / false\n- since: datetime (UTC)\n- by: user ID\n\nBy calling this endpoint you can update the given status data with the request user\n(the one authenticated) and the current datetime.\n**Note** : You cannot pass a user in the request nor a datetime\n\n**Permission required:** review',
      operationId: 'post_document_status_data_resource',
    },
  })
  .get('/documents/:document_id/text', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_text_resourceParams,
    response: { 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get the document text',
      description:
        'Return the optimal text for the document; will either be the OCR text, the native text,\nthe raw text or a translated version.\n\nTo ease the data volume from the DB, we lazy load only the relevant text for the document.\n\n**Permission required:** review',
      operationId: 'get_document_text_resource',
    },
  })
  .get('/documents/:document_id/workflow', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.get_document_workflow_resourceParams,
    headers: DocumentsModel.get_document_workflow_resourceHeaders,
    response: { 200: 'WorkflowModel', 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Get the document Workflow',
      description: '**WARNING experimental use only**\n\n\n**Permission required:** upload',
      operationId: 'get_document_workflow_resource',
    },
  })
  .post('/documents/:document_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.post_documents_resourceParams,
    body: DocumentsModel.post_documents_resourceBody,
    response: { 200: t.Void(), 403: t.Void(), 415: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Upload a new doc to the inbox',
      description:
        'This endpoint uploads a new file to the given inbox and will process the file.\n\n## Upload mode: sync\n\nWhen sync=true (default), the call will block and wait for the processing to complete.\n\nIf you have a custom output configured (this is set by contract.fit team),\npassing mimetype *application/vnd.cf.custom* will allow you to get the custom output formatted result\n\nSince it might yield inconsistent results if a timeout is raised while waiting,\nit is recommended to use the **async** mode.\n\n## Upload mode: async\n\nWhen sync=false, the call will schedule the processing and return without waiting for completion.\nIt will return the document ID, so that the processed document can be retrieved at a later date.\n\n**Permission required:** upload',
      operationId: 'post_documents_resource',
    },
  })
  .patch('/documents/:document_id/copy_inbox', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.patch_document_copy_resourceParams,
    body: 'DocumentIds',
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Copy documents to another inbox',
      description:
        'Copy documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted, no duplicates\nwill be created\n\n\n**Permission required:** review',
      operationId: 'patch_document_copy_resource',
    },
  })
  .patch('/documents/:document_id/move_inbox', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.patch_document_move_resourceParams,
    body: 'DocumentIds',
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['documents'],
      summary: 'Move documents to another inbox',
      description:
        'Move documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted.\n\n\n**Permission required:** review',
      operationId: 'patch_document_move_resource',
    },
  })
