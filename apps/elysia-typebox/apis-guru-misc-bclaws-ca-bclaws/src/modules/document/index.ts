import { Elysia, t } from 'elysia'
import { DocumentModel } from './model'

export const document = new Elysia()
  .get('/document/id/:aspectId/:civixIndexId/:civixDocumentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentModel.getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['document'],
      summary: 'Retrieves a specific document from the BCLaws legislative repository (HTML format)',
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      operationId: 'getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentId',
    },
  })
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        DocumentModel.getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdSearchBySearchStringParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['document'],
        summary:
          'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (HTML format)',
        description:
          'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
        operationId: 'getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdSearchBySearchString',
      },
    },
  )
  .get('/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentModel.getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXmlParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['document'],
      summary: 'Retrieves a specific document from the BCLaws legislative repository (XML format)',
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      operationId: 'getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXml',
    },
  })
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        DocumentModel.getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXmlSearchBySearchStringParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['document'],
        summary:
          'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (XML format)',
        description:
          'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
        operationId:
          'getDocumentIdByAspectIdByCivixIndexIdByCivixDocumentIdXmlSearchBySearchString',
      },
    },
  )
