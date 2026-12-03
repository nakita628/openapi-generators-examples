import { Elysia, t } from 'elysia'
import {
  ArEVentilaOSchema,
  CreatenewdocumentSchema,
  DeletescorebyfieldRequestSchema,
  DepartmentVisitedTagSchema,
  DocumentSchema,
  FieldSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
  PutversionSchema,
  ScoresSchema,
  UsingfiltersSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ArEVentilaO: ArEVentilaOSchema,
    Createnewdocument: CreatenewdocumentSchema,
    DeletescorebyfieldRequest: DeletescorebyfieldRequestSchema,
    DepartmentVisitedTag: DepartmentVisitedTagSchema,
    Document: DocumentSchema,
    Field: FieldSchema,
    Getdataentityfields: GetdataentityfieldsSchema,
    Getversion: GetversionSchema,
    Listdataentity: ListdataentitySchema,
    Listversion: ListversionSchema,
    PutscorebyfieldRequest: PutscorebyfieldRequestSchema,
    PutscoresRequest: PutscoresRequestSchema,
    Putversion: PutversionSchema,
    Scores: ScoresSchema,
    Usingfilters: UsingfiltersSchema,
  })
  .get('/api/dataentities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.ListdataentitiesHeaders,
    response: { 200: ApiModel.ListdataentitiesResponse200 },
    detail: {
      tags: ['Data Entities'],
      summary: 'List data entities',
      description:
        'Retrieves the list of existing data entities in the store.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity list\r\n\r\n> All headers listed below are required.',
      operationId: 'Listdataentities',
    },
  })
  .get('/api/dataentities/:acronym', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetdataentitystructureParams,
    headers: ApiModel.GetdataentitystructureHeaders,
    response: { 200: 'Getdataentityfields' },
    detail: {
      tags: ['Data Entities'],
      summary: 'Get data entity structure',
      description:
        'Returns the data entity structure with its respective fields and data type.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity structure\r\n\r\n> All headers listed below are required.',
      operationId: 'Getdataentitystructure',
    },
  })
  .put('/api/dataentities/:acronym/documents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateorupdateentiredocumentParams,
    headers: ApiModel.CreateorupdateentiredocumentHeaders,
    body: ApiModel.CreateorupdateentiredocumentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Create or update entire document',
      operationId: 'Createorupdateentiredocument',
    },
  })
  .post('/api/dataentities/:acronym/documents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreatenewdocumentParams,
    headers: ApiModel.CreatenewdocumentHeaders,
    body: ApiModel.CreatenewdocumentBody,
    response: { 200: 'Createnewdocument' },
    detail: {
      tags: ['Documents'],
      summary: 'Create new document',
      description:
        'Creates documents through a JSON object where the key is the name of the field.',
      operationId: 'Createnewdocument',
    },
  })
  .patch('/api/dataentities/:acronym/documents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateorupdatepartialdocumentParams,
    headers: ApiModel.CreateorupdatepartialdocumentHeaders,
    body: ApiModel.CreateorupdatepartialdocumentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Create or update partial document',
      operationId: 'Createorupdatepartialdocument',
    },
  })
  .get('/api/dataentities/:acronym/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetdocumentParams,
    headers: ApiModel.GetdocumentHeaders,
    response: { 200: 'Usingfilters' },
    detail: {
      tags: ['Documents'],
      summary: 'Get document',
      description:
        'Retrieves a document.\r\n\r\nAssign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
      operationId: 'Getdocument',
    },
  })
  .put('/api/dataentities/:acronym/documents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateentiredocumentParams,
    headers: ApiModel.UpdateentiredocumentHeaders,
    body: ApiModel.UpdateentiredocumentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Update entire document',
      operationId: 'Updateentiredocument',
    },
  })
  .delete('/api/dataentities/:acronym/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeletedocumentParams,
    headers: ApiModel.DeletedocumentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Delete document',
      description: 'It allows to delete a document.',
      operationId: 'Deletedocument',
    },
  })
  .patch('/api/dataentities/:acronym/documents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdatepartialdocumentParams,
    headers: ApiModel.UpdatepartialdocumentHeaders,
    body: ApiModel.UpdatepartialdocumentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Update partial document',
      operationId: 'Updatepartialdocument',
    },
  })
  .post('/api/dataentities/:acronym/documents/:id/clusters', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ValidateDocumentbyClustersParams,
    headers: ApiModel.ValidateDocumentbyClustersHeaders,
    body: ApiModel.ValidateDocumentbyClustersBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Clusters'],
      summary: 'Validate Document by Clusters',
      operationId: 'ValidateDocumentbyClusters',
    },
  })
  .put('/api/dataentities/:acronym/documents/:id/score', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutscoresParams,
    headers: ApiModel.PutscoresHeaders,
    body: ApiModel.PutscoresBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Score'],
      summary: 'Put scores',
      description: 'It allows punctuate in more than one field and more than one key.',
      operationId: 'Putscores',
    },
  })
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PutscorebyfieldParams,
      headers: ApiModel.PutscorebyfieldHeaders,
      body: 'PutscorebyfieldRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Score'],
        summary: 'Put score by field',
        description: 'It allows to punctuate in a specific field.',
        operationId: 'Putscorebyfield',
      },
    },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeletescorebyfieldParams,
      headers: ApiModel.DeletescorebyfieldHeaders,
      body: 'DeletescorebyfieldRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Score'],
        summary: 'Delete score by field',
        description: 'Allows you to remove a key from a specific field.',
        operationId: 'Deletescorebyfield',
      },
    },
  )
  .get('/api/dataentities/:acronym/documents/:id/versions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListversionsParams,
    headers: ApiModel.ListversionsHeaders,
    response: { 200: ApiModel.ListversionsResponse200 },
    detail: {
      tags: ['Versions'],
      summary: 'List versions',
      description: 'Allows to list the versions of a document.',
      operationId: 'Listversions',
    },
  })
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetversionParams,
      headers: ApiModel.GetversionHeaders,
      response: { 200: 'Getversion' },
      detail: {
        tags: ['Versions'],
        summary: 'Get version',
        description: 'Returns the version of a document.',
        operationId: 'Getversion',
      },
    },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PutversionParams,
      headers: ApiModel.PutversionHeaders,
      response: { 200: 'Putversion' },
      detail: {
        tags: ['Versions'],
        summary: 'Put version',
        description: 'Updates document with version values.',
        operationId: 'Putversion',
      },
    },
  )
  .post('/api/dataentities/:acronym/documents/:id/:field/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SaveattachmentParams,
    body: ApiModel.SaveattachmentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Save attachment',
      description:
        'This API allows you to save a file in a field of type `File`.\n\r\n\rWhen using in javascript, you must add the header `content-type` with value `multipart/form-data;`\n\r\n\rYou can upload more than one file. Just add a new field in the `form-data` with type `File`.',
      operationId: 'Saveattachment',
    },
  })
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveattachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Attachments'],
        summary: 'Retrieve attachment',
        description:
          'Use this API to retrieve a file.\r\n\r\nBe sure to include the file extension in the name. Like in this example:\r\n```\r\n/dataentities/CL/documents/123/file/attachments/image.png\r\n```',
        operationId: 'Retrieveattachment',
      },
    },
  )
  .get('/api/dataentities/:acronym/scroll', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ScrolldocumentsParams,
    headers: ApiModel.ScrolldocumentsHeaders,
    response: { 200: t.Void(), 429: ApiModel.ScrolldocumentsResponse429 },
    detail: {
      tags: ['Scroll'],
      summary: 'Scroll documents',
      description:
        'Scrolls through documents according to the query parameter filters.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\n\r\n\rUse all the features of `search` API to perform filters.\r\n\r\nIn the first request, the `X-VTEX-MD-TOKEN` token will be obtained in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\n**ATTENTION:** To inform the number of documents per request, use the query string parameter `_size`, which has the maximum value of 1000.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\r\n\r\n### First request example:\r\n```\r\n/dataentities/CL/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nAfter the first request, retrieve the token in the header `X-VTEX-MD-TOKEN` and make the next requests.\r\n\r\n### Example of subsequent requests:\r\n```\r\n/dataentities/CL/scroll?_token=tokenvalueexample\r\n```',
      operationId: 'Scrolldocuments',
    },
  })
  .get('/api/dataentities/:acronym/search', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SearchdocumentsParams,
    query: ApiModel.SearchdocumentsQuery,
    headers: ApiModel.SearchdocumentsHeaders,
    response: { 200: t.Void(), 503: ApiModel.SearchdocumentsResponse503 },
    detail: {
      tags: ['Search'],
      summary: 'Search documents',
      description:
        'Search documents by the query parameters described below.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.',
      operationId: 'Searchdocuments',
    },
  })
