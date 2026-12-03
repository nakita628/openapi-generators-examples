import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  DocumentFailuresSchema,
  DocumentSplitSchema,
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateRequestManualSchema,
  DocumentSplitCreateRequestPageSelectionSchema,
  DocumentSplitCreateRequestSmartSchema,
  DocumentSplitCreateRequestTypeSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitFailuresSchema,
  DocumentSplitOutputSchema,
  DocumentSplitPageRangeSchema,
  DocumentSplitPageSelectionSchema,
  DocumentSplitPageSelectionItemSchema,
  DocumentSplitPageSelectionPageRangeSchema,
  DocumentSplitPageSelectionSegmentSchema,
  DocumentSplitPageSelectionSinglePageSchema,
  DocumentSplitsSchema,
  EnterpriseReferenceSchema,
  FileReferenceSchema,
  FolderReferenceSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { DocumentSplitsModel } from './model'

export const documentSplits = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocumentFailures: DocumentFailuresSchema,
    DocumentSplit: DocumentSplitSchema,
    DocumentSplitCreateRequest: DocumentSplitCreateRequestSchema,
    DocumentSplitCreateRequestManual: DocumentSplitCreateRequestManualSchema,
    DocumentSplitCreateRequestPageSelection: DocumentSplitCreateRequestPageSelectionSchema,
    DocumentSplitCreateRequestSmart: DocumentSplitCreateRequestSmartSchema,
    DocumentSplitCreateRequestType: DocumentSplitCreateRequestTypeSchema,
    DocumentSplitCreateResponse: DocumentSplitCreateResponseSchema,
    DocumentSplitFailures: DocumentSplitFailuresSchema,
    DocumentSplitOutput: DocumentSplitOutputSchema,
    DocumentSplitPageRange: DocumentSplitPageRangeSchema,
    DocumentSplitPageSelection: DocumentSplitPageSelectionSchema,
    DocumentSplitPageSelectionItem: DocumentSplitPageSelectionItemSchema,
    DocumentSplitPageSelectionPageRange: DocumentSplitPageSelectionPageRangeSchema,
    DocumentSplitPageSelectionSegment: DocumentSplitPageSelectionSegmentSchema,
    DocumentSplitPageSelectionSinglePage: DocumentSplitPageSelectionSinglePageSchema,
    DocumentSplits: DocumentSplitsSchema,
    EnterpriseReference: EnterpriseReferenceSchema,
    FileReference: FileReferenceSchema,
    FolderReference: FolderReferenceSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/document_splits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocumentSplitsModel.getDocumentSplitsV20260Query,
    headers: DocumentSplitsModel.getDocumentSplitsV20260Headers,
    response: {
      200: 'DocumentSplits',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Document Split'],
      summary: 'List Document Split jobs',
      description:
        'Returns a paginated list of Document Split jobs accessible to the\nauthenticated user.',
      operationId: 'get_document_splits_v2026.0',
    },
  })
  .post('/document_splits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocumentSplitsModel.postDocumentSplitsV20260Headers,
    body: 'DocumentSplitCreateRequest',
    response: {
      202: 'DocumentSplitCreateResponse',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Document Split'],
      summary: 'Create Document Split job',
      description:
        'Initiates a Document Split job for the supplied source file. The job runs\nasynchronously; clients can poll the returned job ID to track progress.\n\nAll split-specific input lives under `split_input`. When\n`split_input.split_type` is `manual`, provide\n`split_input.split_definition` (continuous page ranges; `version` may be\nomitted or `v_1`). When `split_input.split_type` is `page_selection`,\nprovide `split_input.page_selection` (non-linear page segments; `version`\nmay be omitted or `v_2`). `split_input.prompt` must not be provided for\neither of those variants. When `split_input.split_type` is `smart`,\n`split_input.prompt` is required and neither\n`split_input.split_definition` nor `split_input.page_selection` must be\nprovided.',
      operationId: 'post_document_splits_v2026.0',
    },
  })
  .get('/document_splits/:document_split_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentSplitsModel.getDocumentSplitsIdV20260Params,
    headers: DocumentSplitsModel.getDocumentSplitsIdV20260Headers,
    response: {
      200: 'DocumentSplit',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Document Split'],
      summary: 'Get Document Split job by ID',
      description:
        'Returns details for a single Document Split job identified by its ID,\nincluding the current status, the input definition, and any output files\nproduced by the job.',
      operationId: 'get_document_splits_id_v2026.0',
    },
  })
