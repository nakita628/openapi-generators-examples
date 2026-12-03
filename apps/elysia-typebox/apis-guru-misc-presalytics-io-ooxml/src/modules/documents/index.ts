import { Elysia, t } from 'elysia'
import {
  ChildObjectsSchema,
  DocumentSchema,
  DocumentCloneDTOSchema,
  DocumentTypeSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    ChildObjects: ChildObjectsSchema,
    Document: DocumentSchema,
    DocumentCloneDTO: DocumentCloneDTOSchema,
    DocumentType: DocumentTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .post('/Documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsModel.documents_postBody,
    response: { 200: DocumentsModel.documents_postResponse200, 400: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Documents: Upload',
      description:
        'Upload an OpenOfficeXml document (e.g., .xlsx, .pptx) for processing by the API.',
      operationId: 'documents_post',
    },
  })
  .get('/Documents/ChildObjects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_childobjects_get_idParams,
    response: {
      200: DocumentsModel.documents_childobjects_get_idResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Documents'],
      summary: 'DocumentsController: Get Dependent Objects Tree',
      description:
        'This endpoint is helpful for helping users and bots identify dependent objects to this DocumentsController and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
      operationId: 'documents_childobjects_get_id',
    },
  })
  .post('/Documents/Clone/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_clone_post_idParams,
    body: 'DocumentCloneDTO',
    response: { 200: 'Document', 400: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Documents: Clone an existing Ooxml Document to new Parent Story',
      description: 'Clone A Document that has already been uploaded to a new Story',
      operationId: 'documents_clone_post_id',
    },
  })
  .get('/Documents/DocumentType', () => { throw new Error('Not implemented') }, {
    response: {
      200: DocumentsModel.documents_documenttype_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the DocumentType type. Use the Id from oneof the returned elements on to make changes to elements in the Documents object space.',
      operationId: 'documents_documenttype_get',
    },
  })
  .get('/Documents/DocumentType/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_documenttype_typeid_get_type_idParams,
    response: { 200: 'DocumentType', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'documents_documenttype_typeid_get_type_id',
    },
  })
  .get('/Documents/DocumentType/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_documenttype_get_idParams,
    response: { 200: 'DocumentType', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Documents/DocumentType'],
      summary: 'DocumentType: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a DocumentType object by its primary key (id)',
      operationId: 'documents_documenttype_get_id',
    },
  })
  .get('/Documents/Download/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_download_get_id_orginalParams,
    query: DocumentsModel.documents_download_get_id_orginalQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Documents: Download',
      description: 'Download the into a bytestream for client-side processing.',
      operationId: 'documents_download_get_id_orginal',
    },
  })
  .get('/Documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_get_idParams,
    response: { 200: 'Document', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Documents: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Documents object by its primary key (id)',
      operationId: 'documents_get_id',
    },
  })
  .delete('/Documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.documents_delete_idParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Documents: Delete by Id',
      description:
        'Permantly delete a document from the Ooxml Automation API. Note that is does not make changes to the related Presalytics APIs.\r\nPlease use the delete endpoint in the story API to ensure that stories are not left with orphaned references to the Ooxml Automation API.',
      operationId: 'documents_delete_id',
    },
  })
