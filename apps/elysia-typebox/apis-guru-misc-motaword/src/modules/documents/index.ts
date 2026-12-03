import { Elysia } from 'elysia'
import {
  ContinuousProjectDocumentSchema,
  DocumentSchema,
  DocumentLinksSchema,
  DocumentListSchema,
  DocumentSubjectsSchema,
  ErrorSchema,
  HrefSchema,
  LinksMetaSchema,
  ManualFileSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  ProgressSchema,
  ProgressLinkSchema,
  ProgressSubSchema,
  ProjectStatusSchema,
  RegeneratePreviewResponseSchema,
  UseAsDraftPayloadSchema,
  UseAsRegularPayloadSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    ContinuousProjectDocument: ContinuousProjectDocumentSchema,
    Document: DocumentSchema,
    DocumentLinks: DocumentLinksSchema,
    DocumentList: DocumentListSchema,
    DocumentSubjects: DocumentSubjectsSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    ManualFile: ManualFileSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    Progress: ProgressSchema,
    ProgressLink: ProgressLinkSchema,
    ProgressSub: ProgressSubSchema,
    ProjectStatus: ProjectStatusSchema,
    RegeneratePreviewResponse: RegeneratePreviewResponseSchema,
    UseAsDraftPayload: UseAsDraftPayloadSchema,
    UseAsRegularPayload: UseAsRegularPayloadSchema,
  })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.getDocumentsQuery,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['Document'],
      summary: 'View your documents',
      description:
        'View a list of files and documents that you have translations for. This endpoint lets you view your MotaWord account as a multilingual translated file repository, without needing to go through your projects to interact with files in them.',
      operationId: 'getDocuments',
    },
  })
  .get('/documents/subjects', () => { throw new Error('Not implemented') }, {
    response: { 200: DocumentsModel.getAllDocumentSubjectsResponse200 },
    detail: {
      tags: ['Document'],
      summary: 'Get a list of subjects of projects',
      description: 'Get a list of subjects of projects',
      operationId: 'getAllDocumentSubjects',
    },
  })
  .get('/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getDocumentParams,
    response: { 200: 'ContinuousProjectDocument' },
    detail: {
      tags: ['Document'],
      summary: 'View a single document',
      description: 'View a single document from your MotaWord account with its translation info.',
      operationId: 'getDocument',
    },
  })
  .get('/documents/:documentId/progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getDocumentProgressParams,
    response: { 200: 'Progress', 404: 'Error' },
    detail: {
      tags: ['Document'],
      summary: 'View a document translation progress',
      description:
        'View the translation or proofreading progress of a document in your account. You can also track the progress of a document under the project that it was ordered with.',
      operationId: 'getDocumentProgress',
    },
  })
  .post('/documents/:documentId/regenerate_preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.regeneratePreviewParams,
    response: { 200: 'RegeneratePreviewResponse' },
    detail: {
      tags: ['Document'],
      summary: 'Regenerate preview and return preview URL for given file',
      description: 'Regenerate preview and return preview URL for given file',
      operationId: 'regeneratePreview',
    },
  })
  .get('/documents/:documentId/similars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getSimilarDocumentsParams,
    query: DocumentsModel.getSimilarDocumentsQuery,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['Document'],
      summary: 'Find documents similar to this document.',
      description:
        'Find documents similar to this document. Optionally, include translation information.',
      operationId: 'getSimilarDocuments',
    },
  })
  .post('/documents/:documentId/use_as_draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.useAsDraftParams,
    body: 'UseAsDraftPayload',
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['Document'],
      summary:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      description:
        'Use the translation of given source manual document as manual draft source for the given target document.',
      operationId: 'useAsDraft',
    },
  })
  .post('/documents/:documentId/use_as_regular', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.useAsRegularParams,
    body: 'UseAsRegularPayload',
    response: { 200: 'OperationStatus' },
    detail: {
      tags: ['Document'],
      summary: 'Use the translation of the given manual document as a regular file.',
      description: 'Use the translation of the given manual document as a regular file.',
      operationId: 'useAsRegular',
    },
  })
  .get('/:userId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getUserDocumentsParams,
    query: DocumentsModel.getUserDocumentsQuery,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['Document'],
      summary: 'Get a list of your documents',
      description: 'Get a list of your documents',
      operationId: 'getUserDocuments',
    },
  })
