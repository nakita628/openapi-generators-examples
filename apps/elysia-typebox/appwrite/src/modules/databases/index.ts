import { Elysia, t } from 'elysia'
import {
  AttributeBooleanSchema,
  AttributeDatetimeSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeFloatSchema,
  AttributeIntegerSchema,
  AttributeIpSchema,
  AttributeListSchema,
  AttributeRelationshipSchema,
  AttributeStringSchema,
  AttributeUrlSchema,
  CollectionSchema,
  CollectionListSchema,
  DatabaseSchema,
  DatabaseListSchema,
  DocumentSchema,
  DocumentListSchema,
  IndexSchema,
  IndexListSchema,
} from '../../components/schemas'
import { DatabasesModel } from './model'

export const databases = new Elysia()
  .model({
    AttributeBoolean: AttributeBooleanSchema,
    AttributeDatetime: AttributeDatetimeSchema,
    AttributeEmail: AttributeEmailSchema,
    AttributeEnum: AttributeEnumSchema,
    AttributeFloat: AttributeFloatSchema,
    AttributeInteger: AttributeIntegerSchema,
    AttributeIp: AttributeIpSchema,
    AttributeList: AttributeListSchema,
    AttributeRelationship: AttributeRelationshipSchema,
    AttributeString: AttributeStringSchema,
    AttributeUrl: AttributeUrlSchema,
    Collection: CollectionSchema,
    CollectionList: CollectionListSchema,
    Database: DatabaseSchema,
    DatabaseList: DatabaseListSchema,
    Document: DocumentSchema,
    DocumentList: DocumentListSchema,
    Index: IndexSchema,
    IndexList: IndexListSchema,
  })
  .get('/databases', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatabasesModel.databasesListQuery,
    response: { 200: 'DatabaseList' },
    detail: {
      tags: ['databases'],
      summary: 'List databases',
      description:
        'Get a list of all databases from the current Appwrite project. You can use the search parameter to filter your results.',
      operationId: 'databasesList',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/databases', ({ body }) => { throw new Error('Not implemented') }, {
    body: DatabasesModel.databasesCreateBody,
    response: { 201: 'Database' },
    detail: {
      tags: ['databases'],
      summary: 'Create database',
      description: 'Create a new Database.\n',
      operationId: 'databasesCreate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/databases/:databaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesGetParams,
    response: { 200: 'Database' },
    detail: {
      tags: ['databases'],
      summary: 'Get database',
      description:
        'Get a database by its unique ID. This endpoint response returns a JSON object with the database metadata.',
      operationId: 'databasesGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/databases/:databaseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesUpdateParams,
    body: DatabasesModel.databasesUpdateBody,
    response: { 200: 'Database' },
    detail: {
      tags: ['databases'],
      summary: 'Update database',
      description: 'Update a database by its unique ID.',
      operationId: 'databasesUpdate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/databases/:databaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['databases'],
      summary: 'Delete database',
      description:
        'Delete a database by its unique ID. Only API keys with with databases.write scope can delete a database.',
      operationId: 'databasesDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/databases/:databaseId/collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesListCollectionsParams,
    query: DatabasesModel.databasesListCollectionsQuery,
    response: { 200: 'CollectionList' },
    detail: {
      tags: ['databases'],
      summary: 'List collections',
      description:
        'Get a list of all collections that belong to the provided databaseId. You can use the search parameter to filter your results.',
      operationId: 'databasesListCollections',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/databases/:databaseId/collections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesCreateCollectionParams,
    body: DatabasesModel.databasesCreateCollectionBody,
    response: { 201: 'Collection' },
    detail: {
      tags: ['databases'],
      summary: 'Create collection',
      description:
        'Create a new Collection. Before using this route, you should create a new database resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      operationId: 'databasesCreateCollection',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/databases/:databaseId/collections/:collectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesGetCollectionParams,
    response: { 200: 'Collection' },
    detail: {
      tags: ['databases'],
      summary: 'Get collection',
      description:
        'Get a collection by its unique ID. This endpoint response returns a JSON object with the collection metadata.',
      operationId: 'databasesGetCollection',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/databases/:databaseId/collections/:collectionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesUpdateCollectionParams,
    body: DatabasesModel.databasesUpdateCollectionBody,
    response: { 200: 'Collection' },
    detail: {
      tags: ['databases'],
      summary: 'Update collection',
      description: 'Update a collection by its unique ID.',
      operationId: 'databasesUpdateCollection',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/databases/:databaseId/collections/:collectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesDeleteCollectionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['databases'],
      summary: 'Delete collection',
      description:
        'Delete a collection by its unique ID. Only users with write permissions have access to delete this resource.',
      operationId: 'databasesDeleteCollection',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/databases/:databaseId/collections/:collectionId/attributes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesListAttributesParams,
    query: DatabasesModel.databasesListAttributesQuery,
    response: { 200: 'AttributeList' },
    detail: {
      tags: ['databases'],
      summary: 'List attributes',
      description: 'List attributes in the collection.',
      operationId: 'databasesListAttributes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateBooleanAttributeParams,
      body: DatabasesModel.databasesCreateBooleanAttributeBody,
      response: { 202: 'AttributeBoolean' },
      detail: {
        tags: ['databases'],
        summary: 'Create boolean attribute',
        description: 'Create a boolean attribute.\n',
        operationId: 'databasesCreateBooleanAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateBooleanAttributeParams,
      body: DatabasesModel.databasesUpdateBooleanAttributeBody,
      response: { 200: 'AttributeBoolean' },
      detail: {
        tags: ['databases'],
        summary: 'Update boolean attribute',
        description:
          'Update a boolean attribute. Changing the `default` value will not update already existing documents.',
        operationId: 'databasesUpdateBooleanAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateDatetimeAttributeParams,
      body: DatabasesModel.databasesCreateDatetimeAttributeBody,
      response: { 202: 'AttributeDatetime' },
      detail: {
        tags: ['databases'],
        summary: 'Create datetime attribute',
        description: 'Create a date time attribute according to the ISO 8601 standard.',
        operationId: 'databasesCreateDatetimeAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateDatetimeAttributeParams,
      body: DatabasesModel.databasesUpdateDatetimeAttributeBody,
      response: { 200: 'AttributeDatetime' },
      detail: {
        tags: ['databases'],
        summary: 'Update dateTime attribute',
        description:
          'Update a date time attribute. Changing the `default` value will not update already existing documents.',
        operationId: 'databasesUpdateDatetimeAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateEmailAttributeParams,
      body: DatabasesModel.databasesCreateEmailAttributeBody,
      response: { 202: 'AttributeEmail' },
      detail: {
        tags: ['databases'],
        summary: 'Create email attribute',
        description: 'Create an email attribute.\n',
        operationId: 'databasesCreateEmailAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateEmailAttributeParams,
      body: DatabasesModel.databasesUpdateEmailAttributeBody,
      response: { 200: 'AttributeEmail' },
      detail: {
        tags: ['databases'],
        summary: 'Update email attribute',
        description:
          'Update an email attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateEmailAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateEnumAttributeParams,
      body: DatabasesModel.databasesCreateEnumAttributeBody,
      response: { 202: 'AttributeEnum' },
      detail: {
        tags: ['databases'],
        summary: 'Create enum attribute',
        description:
          'Create an enumeration attribute. The `elements` param acts as a white-list of accepted values for this attribute. \n',
        operationId: 'databasesCreateEnumAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateEnumAttributeParams,
      body: DatabasesModel.databasesUpdateEnumAttributeBody,
      response: { 200: 'AttributeEnum' },
      detail: {
        tags: ['databases'],
        summary: 'Update enum attribute',
        description:
          'Update an enum attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateEnumAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateFloatAttributeParams,
      body: DatabasesModel.databasesCreateFloatAttributeBody,
      response: { 202: 'AttributeFloat' },
      detail: {
        tags: ['databases'],
        summary: 'Create float attribute',
        description:
          'Create a float attribute. Optionally, minimum and maximum values can be provided.\n',
        operationId: 'databasesCreateFloatAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateFloatAttributeParams,
      body: DatabasesModel.databasesUpdateFloatAttributeBody,
      response: { 200: 'AttributeFloat' },
      detail: {
        tags: ['databases'],
        summary: 'Update float attribute',
        description:
          'Update a float attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateFloatAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateIntegerAttributeParams,
      body: DatabasesModel.databasesCreateIntegerAttributeBody,
      response: { 202: 'AttributeInteger' },
      detail: {
        tags: ['databases'],
        summary: 'Create integer attribute',
        description:
          'Create an integer attribute. Optionally, minimum and maximum values can be provided.\n',
        operationId: 'databasesCreateIntegerAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateIntegerAttributeParams,
      body: DatabasesModel.databasesUpdateIntegerAttributeBody,
      response: { 200: 'AttributeInteger' },
      detail: {
        tags: ['databases'],
        summary: 'Update integer attribute',
        description:
          'Update an integer attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateIntegerAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateIpAttributeParams,
      body: DatabasesModel.databasesCreateIpAttributeBody,
      response: { 202: 'AttributeIp' },
      detail: {
        tags: ['databases'],
        summary: 'Create IP address attribute',
        description: 'Create IP address attribute.\n',
        operationId: 'databasesCreateIpAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateIpAttributeParams,
      body: DatabasesModel.databasesUpdateIpAttributeBody,
      response: { 200: 'AttributeIp' },
      detail: {
        tags: ['databases'],
        summary: 'Update IP address attribute',
        description:
          'Update an ip attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateIpAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateRelationshipAttributeParams,
      body: DatabasesModel.databasesCreateRelationshipAttributeBody,
      response: { 202: 'AttributeRelationship' },
      detail: {
        tags: ['databases'],
        summary: 'Create relationship attribute',
        description:
          'Create relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
        operationId: 'databasesCreateRelationshipAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateStringAttributeParams,
      body: DatabasesModel.databasesCreateStringAttributeBody,
      response: { 202: 'AttributeString' },
      detail: {
        tags: ['databases'],
        summary: 'Create string attribute',
        description: 'Create a string attribute.\n',
        operationId: 'databasesCreateStringAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateStringAttributeParams,
      body: DatabasesModel.databasesUpdateStringAttributeBody,
      response: { 200: 'AttributeString' },
      detail: {
        tags: ['databases'],
        summary: 'Update string attribute',
        description:
          'Update a string attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateStringAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesCreateUrlAttributeParams,
      body: DatabasesModel.databasesCreateUrlAttributeBody,
      response: { 202: 'AttributeUrl' },
      detail: {
        tags: ['databases'],
        summary: 'Create URL attribute',
        description: 'Create a URL attribute.\n',
        operationId: 'databasesCreateUrlAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateUrlAttributeParams,
      body: DatabasesModel.databasesUpdateUrlAttributeBody,
      response: { 200: 'AttributeUrl' },
      detail: {
        tags: ['databases'],
        summary: 'Update URL attribute',
        description:
          'Update an url attribute. Changing the `default` value will not update already existing documents.\n',
        operationId: 'databasesUpdateUrlAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .get('/databases/:databaseId/collections/:collectionId/attributes/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesGetAttributeParams,
    response: { 200: DatabasesModel.databasesGetAttributeResponse200 },
    detail: {
      tags: ['databases'],
      summary: 'Get attribute',
      description: 'Get attribute by ID.',
      operationId: 'databasesGetAttribute',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/databases/:databaseId/collections/:collectionId/attributes/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesDeleteAttributeParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['databases'],
      summary: 'Delete attribute',
      description: 'Deletes an attribute.',
      operationId: 'databasesDeleteAttribute',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateRelationshipAttributeParams,
      body: DatabasesModel.databasesUpdateRelationshipAttributeBody,
      response: { 200: 'AttributeRelationship' },
      detail: {
        tags: ['databases'],
        summary: 'Update relationship attribute',
        description:
          'Update relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
        operationId: 'databasesUpdateRelationshipAttribute',
        security: [{ Project: [], Key: [] }],
      },
    },
  )
  .get('/databases/:databaseId/collections/:collectionId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesListDocumentsParams,
    query: DatabasesModel.databasesListDocumentsQuery,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['databases'],
      summary: 'List documents',
      description:
        "Get a list of all the user's documents in a given collection. You can use the query params to filter your results.",
      operationId: 'databasesListDocuments',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .put('/databases/:databaseId/collections/:collectionId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesUpsertDocumentsParams,
    body: DatabasesModel.databasesUpsertDocumentsBody,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['databases'],
      summary: 'Upsert documents',
      description:
        'Create or update Documents. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.\n',
      operationId: 'databasesUpsertDocuments',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/databases/:databaseId/collections/:collectionId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesCreateDocumentParams,
    body: DatabasesModel.databasesCreateDocumentBody,
    response: { 201: 'Document' },
    detail: {
      tags: ['databases'],
      summary: 'Create document',
      description:
        'Create a new Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      operationId: 'databasesCreateDocument',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .delete('/databases/:databaseId/collections/:collectionId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesDeleteDocumentsParams,
    body: DatabasesModel.databasesDeleteDocumentsBody,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['databases'],
      summary: 'Delete documents',
      description:
        'Bulk delete documents using queries, if no queries are passed then all documents are deleted.',
      operationId: 'databasesDeleteDocuments',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/databases/:databaseId/collections/:collectionId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesUpdateDocumentsParams,
    body: DatabasesModel.databasesUpdateDocumentsBody,
    response: { 200: 'DocumentList' },
    detail: {
      tags: ['databases'],
      summary: 'Update documents',
      description:
        'Update all documents that match your queries, if no queries are submitted then all documents are updated. You can pass only specific fields to be updated.',
      operationId: 'databasesUpdateDocuments',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesGetDocumentParams,
      query: DatabasesModel.databasesGetDocumentQuery,
      response: { 200: 'Document' },
      detail: {
        tags: ['databases'],
        summary: 'Get document',
        description:
          'Get a document by its unique ID. This endpoint response returns a JSON object with the document data.',
        operationId: 'databasesGetDocument',
        security: [{ Project: [], Session: [], Key: [], JWT: [] }],
      },
    },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpsertDocumentParams,
      body: DatabasesModel.databasesUpsertDocumentBody,
      response: { 200: 'Document' },
      detail: {
        tags: ['databases'],
        summary: 'Upsert document',
        description:
          'Create or update a Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
        operationId: 'databasesUpsertDocument',
        security: [{ Project: [], Session: [], Key: [], JWT: [] }],
      },
    },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesDeleteDocumentParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['databases'],
        summary: 'Delete document',
        description: 'Delete a document by its unique ID.',
        operationId: 'databasesDeleteDocument',
        security: [{ Project: [], Session: [], Key: [], JWT: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesUpdateDocumentParams,
      body: DatabasesModel.databasesUpdateDocumentBody,
      response: { 200: 'Document' },
      detail: {
        tags: ['databases'],
        summary: 'Update document',
        description:
          'Update a document by its unique ID. Using the patch method you can pass only specific fields that will get updated.',
        operationId: 'databasesUpdateDocument',
        security: [{ Project: [], Session: [], Key: [], JWT: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesDecrementDocumentAttributeParams,
      body: DatabasesModel.databasesDecrementDocumentAttributeBody,
      response: { 200: 'Document' },
      detail: {
        tags: ['databases'],
        summary: 'Decrement document attribute',
        description: 'Decrement a specific attribute of a document by a given value.',
        operationId: 'databasesDecrementDocumentAttribute',
        security: [{ Project: [], Key: [], Session: [], JWT: [] }],
      },
    },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DatabasesModel.databasesIncrementDocumentAttributeParams,
      body: DatabasesModel.databasesIncrementDocumentAttributeBody,
      response: { 200: 'Document' },
      detail: {
        tags: ['databases'],
        summary: 'Increment document attribute',
        description: 'Increment a specific attribute of a document by a given value.',
        operationId: 'databasesIncrementDocumentAttribute',
        security: [{ Project: [], Key: [], Session: [], JWT: [] }],
      },
    },
  )
  .get('/databases/:databaseId/collections/:collectionId/indexes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesListIndexesParams,
    query: DatabasesModel.databasesListIndexesQuery,
    response: { 200: 'IndexList' },
    detail: {
      tags: ['databases'],
      summary: 'List indexes',
      description: 'List indexes in the collection.',
      operationId: 'databasesListIndexes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/databases/:databaseId/collections/:collectionId/indexes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesCreateIndexParams,
    body: DatabasesModel.databasesCreateIndexBody,
    response: { 202: 'Index' },
    detail: {
      tags: ['databases'],
      summary: 'Create index',
      description:
        'Creates an index on the attributes listed. Your index should include all the attributes you will query in a single request.\nAttributes can be `key`, `fulltext`, and `unique`.',
      operationId: 'databasesCreateIndex',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/databases/:databaseId/collections/:collectionId/indexes/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesGetIndexParams,
    response: { 200: 'Index' },
    detail: {
      tags: ['databases'],
      summary: 'Get index',
      description: 'Get index by ID.',
      operationId: 'databasesGetIndex',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/databases/:databaseId/collections/:collectionId/indexes/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.databasesDeleteIndexParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['databases'],
      summary: 'Delete index',
      description: 'Delete an index.',
      operationId: 'databasesDeleteIndex',
      security: [{ Project: [], Key: [] }],
    },
  })
