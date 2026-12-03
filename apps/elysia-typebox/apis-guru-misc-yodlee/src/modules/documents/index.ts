import { Elysia, t } from 'elysia'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.getDocumentsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Get Documents',
      description:
        'The get documents service allows customers to search or retrieve metadata related to documents. <br>The API returns the document as per the input parameters passed. If no date range is provided then all downloaded documents will be retrieved. Details of deleted documents or documents associated to closed providerAccount will not be returned. <br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
      operationId: 'getDocuments',
    },
  })
  .get('/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.downloadDocumentParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Download a Document',
      description:
        'The get document details service allows consumers to download a document. The document is provided in base64.<br>This API is a premium service which requires subscription in advance to use.  Please contact Yodlee Client Services for more information. <br>',
      operationId: 'downloadDocument',
    },
  })
  .delete('/documents/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.deleteDocumentParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Delete Document',
      description:
        'The delete document service allows the consumer to delete a document. The deleted document will not be returned in the get documents API. The HTTP response code is 204 (success without content).<br>Documents can be deleted only if the document related dataset attributes are subscribed.<br>',
      operationId: 'deleteDocument',
    },
  })
