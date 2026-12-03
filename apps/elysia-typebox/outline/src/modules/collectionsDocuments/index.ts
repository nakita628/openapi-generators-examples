import { Elysia } from 'elysia'
import { ErrorSchema, NavigationNodeSchema } from '../../components/schemas'
import { CollectionsDocumentsModel } from './model'

export const collectionsDocuments = new Elysia()
  .model({ Error: ErrorSchema, NavigationNode: NavigationNodeSchema })
  .post('/collections.documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsDocumentsModel.collectionsDocumentsBody,
    response: {
      200: CollectionsDocumentsModel.collectionsDocumentsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsDocumentsModel.collectionsDocumentsResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve a collections document structure',
      description:
        'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
      operationId: 'collectionsDocuments',
    },
  })
