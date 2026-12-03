import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  DocumentSchema,
  OwnerEntitySchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    Document: DocumentSchema,
    OwnerEntity: OwnerEntitySchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocumentsModel.postDocumentsHeaders,
    body: 'Document',
    response: {
      200: 'Document',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Upload a document for verification checks',
      description:
        'Uploads a document for verification checks.\n\n Adyen uses the information from the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities) to run automated verification checks. If these checks fail, you will be notified to provide additional documents.\n\n You should only upload documents when Adyen requests additional information for the legal entity.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-documents',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/documents/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.getDocumentsIdParams,
    query: DocumentsModel.getDocumentsIdQuery,
    response: {
      200: 'Document',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Get a document',
      description:
        'Returns a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-documents-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.deleteDocumentsIdParams,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        'Deletes a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'delete-documents-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/documents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.patchDocumentsIdParams,
    headers: DocumentsModel.patchDocumentsIdHeaders,
    body: 'Document',
    response: {
      200: 'Document',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Update a document',
      description:
        'Updates a document.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'patch-documents-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
