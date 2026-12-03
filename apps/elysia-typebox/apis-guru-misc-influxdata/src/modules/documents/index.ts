import { Elysia, t } from 'elysia'
import {
  DocumentSchema,
  DocumentCreateSchema,
  DocumentListEntrySchema,
  DocumentMetaSchema,
  DocumentUpdateSchema,
  DocumentsSchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    Document: DocumentSchema,
    DocumentCreate: DocumentCreateSchema,
    DocumentListEntry: DocumentListEntrySchema,
    DocumentMeta: DocumentMetaSchema,
    DocumentUpdate: DocumentUpdateSchema,
    Documents: DocumentsSchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
  })
  .get('/documents/templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.GetDocumentsTemplatesQuery,
    headers: DocumentsModel.GetDocumentsTemplatesHeaders,
    response: { 200: 'Documents', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'List all templates',
      operationId: 'GetDocumentsTemplates',
    },
  })
  .post('/documents/templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocumentsModel.PostDocumentsTemplatesHeaders,
    body: 'DocumentCreate',
    response: { 201: 'Document', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Create a template',
      operationId: 'PostDocumentsTemplates',
    },
  })
  .get('/documents/templates/:templateID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetDocumentsTemplatesIDParams,
    headers: DocumentsModel.GetDocumentsTemplatesIDHeaders,
    response: { 200: 'Document', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Retrieve a template',
      operationId: 'GetDocumentsTemplatesID',
    },
  })
  .put('/documents/templates/:templateID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.PutDocumentsTemplatesIDParams,
    headers: DocumentsModel.PutDocumentsTemplatesIDHeaders,
    body: 'DocumentUpdate',
    response: { 200: 'Document', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Update a template',
      operationId: 'PutDocumentsTemplatesID',
    },
  })
  .delete('/documents/templates/:templateID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.DeleteDocumentsTemplatesIDParams,
    headers: DocumentsModel.DeleteDocumentsTemplatesIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a template',
      operationId: 'DeleteDocumentsTemplatesID',
    },
  })
  .get('/documents/templates/:templateID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetDocumentsTemplatesIDLabelsParams,
    headers: DocumentsModel.GetDocumentsTemplatesIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'List all labels for a template',
      operationId: 'GetDocumentsTemplatesIDLabels',
    },
  })
  .post('/documents/templates/:templateID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.PostDocumentsTemplatesIDLabelsParams,
    headers: DocumentsModel.PostDocumentsTemplatesIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Add a label to a template',
      operationId: 'PostDocumentsTemplatesIDLabels',
    },
  })
  .delete('/documents/templates/:templateID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.DeleteDocumentsTemplatesIDLabelsIDParams,
    headers: DocumentsModel.DeleteDocumentsTemplatesIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a label from a template',
      operationId: 'DeleteDocumentsTemplatesIDLabelsID',
    },
  })
