import { Elysia, t } from 'elysia'
import {
  ArEVentilaOSchema,
  DepartmentVisitedTagSchema,
  DocumentSchema,
  DocumentRequestSchema,
  GetversionSchema,
  ListversionSchema,
  NameSchema,
  PropertiesSchema,
  PutindicesRequestSchema,
  SaveschemabynameRequestSchema,
  ScoresSchema,
  UsingFieldsAllSchema,
  CreateUpdateAddressRequestsSchema,
  CreateUpdateProfileRequestsSchema,
  DocumentResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ArEVentilaO: ArEVentilaOSchema,
    DepartmentVisitedTag: DepartmentVisitedTagSchema,
    Document: DocumentSchema,
    DocumentRequest: DocumentRequestSchema,
    Getversion: GetversionSchema,
    Listversion: ListversionSchema,
    Name: NameSchema,
    Properties: PropertiesSchema,
    PutindicesRequest: PutindicesRequestSchema,
    SaveschemabynameRequest: SaveschemabynameRequestSchema,
    Scores: ScoresSchema,
    UsingFieldsAll: UsingFieldsAllSchema,
    CreateUpdateAddressRequests: CreateUpdateAddressRequestsSchema,
    CreateUpdateProfileRequests: CreateUpdateProfileRequestsSchema,
    DocumentResponse: DocumentResponseSchema,
  })
  .post('/api/dataentities/Address/documents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CreateNewCustomerAddressQuery,
    headers: ApiModel.CreateNewCustomerAddressHeaders,
    body: 'CreateUpdateAddressRequests',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Create new customer address',
      description:
        'Creates new customer address. \r\n\r\n> You can use this request to create customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'CreateNewCustomerAddress',
    },
  })
  .delete('/api/dataentities/Address/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomerAddressParams,
    headers: ApiModel.DeleteCustomerAddressHeaders,
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Delete customer address',
      description: 'Deletes a customer address.',
      operationId: 'DeleteCustomerAddress',
    },
  })
  .patch('/api/dataentities/Address/documents/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomerAddressParams,
    query: ApiModel.UpdateCustomerAddressQuery,
    headers: ApiModel.UpdateCustomerAddressHeaders,
    body: 'CreateUpdateAddressRequests',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Addresses'],
      summary: 'Update customer address',
      description:
        'Partially updates a customer address.\r\n\r\n> You can use this request to update customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'UpdateCustomerAddress',
    },
  })
  .post('/api/dataentities/Client/documents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CreateNewCustomerProfilev2Query,
    headers: ApiModel.CreateNewCustomerProfilev2Headers,
    body: 'CreateUpdateProfileRequests',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Customer profiles'],
      summary: 'Create new customer profile',
      description:
        'Creates new customer profile.\r\n\r\n> You can use this request to create customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'CreateNewCustomerProfilev2',
    },
  })
  .delete('/api/dataentities/Client/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomerProfileParams,
    headers: ApiModel.DeleteCustomerProfileHeaders,
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Customer profiles'],
      summary: 'Delete customer profile',
      description: 'Deletes a customer profile.',
      operationId: 'DeleteCustomerProfile',
    },
  })
  .patch('/api/dataentities/Client/documents/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomerProfileParams,
    query: ApiModel.UpdateCustomerProfileQuery,
    headers: ApiModel.UpdateCustomerProfileHeaders,
    body: 'CreateUpdateProfileRequests',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Customer profiles'],
      summary: 'Update customer profile',
      description:
        'Partially updates a customer profile.\r\n\r\n> You can use this request to update customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'UpdateCustomerProfile',
    },
  })
  .post('/api/dataentities/:dataEntityName/documents', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreatenewdocumentParams,
    query: ApiModel.CreatenewdocumentQuery,
    headers: ApiModel.CreatenewdocumentHeaders,
    body: 'DocumentRequest',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Documents'],
      summary: 'Create new document',
      description:
        'This request allows you to create a new document corresponding to a given data entity. For example, you can create a new customer profile or address.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to create.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a new customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nFor a new address, the data entity is `AD` and the request would look like this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
      operationId: 'Createnewdocument',
    },
  })
  .patch('/api/dataentities/:dataEntityName/documents', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateorupdatepartialdocumentParams,
    query: ApiModel.CreateorupdatepartialdocumentQuery,
    headers: ApiModel.CreateorupdatepartialdocumentHeaders,
    body: 'DocumentRequest',
    response: { 200: 'DocumentResponse' },
    detail: {
      tags: ['Documents'],
      summary: 'Create partial document',
      description:
        'This request allows you to partially update a document corresponding to a given data entity.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
      operationId: 'Createorupdatepartialdocument',
    },
  })
  .get('/api/dataentities/:dataEntityName/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetdocumentParams,
    headers: ApiModel.GetdocumentHeaders,
    response: { 200: 'UsingFieldsAll' },
    detail: {
      tags: ['Documents'],
      summary: 'Get document',
      description:
        'Gets document by ID.\n\r\n\r> Assign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
      operationId: 'Getdocument',
    },
  })
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateentiredocumentParams,
      query: ApiModel.UpdateentiredocumentQuery,
      headers: ApiModel.UpdateentiredocumentHeaders,
      body: 'DocumentRequest',
      response: { 200: 'DocumentResponse' },
      detail: {
        tags: ['Documents'],
        summary: 'Update entire document',
        description:
          'Update an existing document corresponding to a given data entity. For example, you can update a customer profile or address.\r\n\r\n> You can use this request to update documents in any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update an existing customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nTo update an address, the data entity is `AD` and the request would look like this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
        operationId: 'Updateentiredocument',
      },
    },
  )
  .delete('/api/dataentities/:dataEntityName/documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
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
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdatepartialdocumentParams,
      query: ApiModel.UpdatepartialdocumentQuery,
      headers: ApiModel.UpdatepartialdocumentHeaders,
      body: 'DocumentRequest',
      response: { 200: 'DocumentResponse' },
      detail: {
        tags: ['Documents'],
        summary: 'Update partial document',
        description:
          'This request allows you to partially update a document corresponding to a given data entity. For example, you can update some fields of a customer profile or address.\r\n\r\n> You can use this request to update documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
        operationId: 'Updatepartialdocument',
      },
    },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ValidatedocumentbyclustersParams,
      headers: ApiModel.ValidatedocumentbyclustersHeaders,
      body: ApiModel.ValidatedocumentbyclustersBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Clusters'],
        summary: 'Validate document by clusters',
        description:
          'Check if a document is present in one or more clusters (specific set of field values).\r\n\r\n> There is a limit of five rules per request.',
        operationId: 'Validatedocumentbyclusters',
      },
    },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListversionsParams,
      query: ApiModel.ListversionsQuery,
      headers: ApiModel.ListversionsHeaders,
      response: { 200: ApiModel.ListversionsResponse200 },
      detail: {
        tags: ['Versions'],
        summary: 'List versions',
        description: 'Allows to list the versions of a document.',
        operationId: 'Listversions',
      },
    },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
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
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PutversionParams,
      headers: ApiModel.PutversionHeaders,
      response: { 200: 'DocumentResponse' },
      detail: {
        tags: ['Versions'],
        summary: 'Put version',
        description: 'Updates document with version values.',
        operationId: 'Putversion',
      },
    },
  )
  .get('/api/dataentities/:dataEntityName/indices', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetindicesParams,
    headers: ApiModel.GetindicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indices'],
      summary: 'Get indices',
      description: 'Returns the list of indices by data entity.',
      operationId: 'Getindices',
    },
  })
  .put('/api/dataentities/:dataEntityName/indices', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutindicesParams,
    body: 'PutindicesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Indices'],
      summary: 'Put indices',
      description: 'Create an index.',
      operationId: 'Putindices',
    },
  })
  .get('/api/dataentities/:dataEntityName/indices/:index_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetindexbynameParams,
    headers: ApiModel.GetindexbynameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indices'],
      summary: 'Get index by name',
      description: 'Returns an index.',
      operationId: 'Getindexbyname',
    },
  })
  .delete('/api/dataentities/:dataEntityName/indices/:index_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteindexbynameParams,
    headers: ApiModel.DeleteindexbynameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Indices'],
      summary: 'Delete index by name',
      description: 'Delete an index.',
      operationId: 'Deleteindexbyname',
    },
  })
  .get('/api/dataentities/:dataEntityName/schemas', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetschemasParams,
    headers: ApiModel.GetschemasHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schemas'],
      summary: 'Get schemas',
      description: 'Return the schemas saved.',
      operationId: 'Getschemas',
    },
  })
  .get('/api/dataentities/:dataEntityName/schemas/:schemaName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetschemabynameParams,
    headers: ApiModel.GetschemabynameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schemas'],
      summary: 'Get schema by name',
      description: 'Returns an existing schema for a given data entity.',
      operationId: 'Getschemabyname',
    },
  })
  .put('/api/dataentities/:dataEntityName/schemas/:schemaName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SaveschemabynameParams,
    body: 'SaveschemabynameRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Schemas'],
      summary: 'Save schema by name',
      description:
        'Creates or edits a data entity schema. Learn more about [Master Data schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle)\r\n\r\n> Note that if you send a `schemaName` that does not exist for that data entity, this request will create it.\r\n\r\nThis request can also be used to [create or edit Master Data v2 triggers](https://developers.vtex.com/vtex-rest-api/docs/setting-up-triggers-in-master-data-v2).',
      operationId: 'Saveschemabyname',
    },
  })
  .delete('/api/dataentities/:dataEntityName/schemas/:schemaName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteschemabynameParams,
    headers: ApiModel.DeleteschemabynameHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Schemas'],
      summary: 'Delete schema by name',
      description: 'Deletes an existing schema for a given data entity.',
      operationId: 'Deleteschemabyname',
    },
  })
  .get('/api/dataentities/:dataEntityName/scroll', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ScrolldocumentsParams,
    query: ApiModel.ScrolldocumentsQuery,
    headers: ApiModel.ScrolldocumentsHeaders,
    response: { 200: t.Void(), 429: ApiModel.ScrolldocumentsResponse429 },
    detail: {
      tags: ['Scroll'],
      summary: 'Scroll documents',
      description:
        "In the first request, the `X-VTEX-MD-TOKEN` token will be returned in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\r\n\r\n## Request examples\r\n\r\nFirst request:\r\n```\r\n/dataentities/Client/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nRetrieve the token in the header `X-VTEX-MD-TOKEN` from the first request's response and use it to make the next requests.\r\n\r\nSubsequent requests:\r\n```\r\n/dataentities/Client/scroll?_token={tokenValueExample}\r\n```",
      operationId: 'Scrolldocuments',
    },
  })
  .get('/api/dataentities/:dataEntityName/search', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SearchdocumentsParams,
    query: ApiModel.SearchdocumentsQuery,
    headers: ApiModel.SearchdocumentsHeaders,
    response: { 200: t.Void(), 503: ApiModel.SearchdocumentsResponse503 },
    detail: {
      tags: ['Search'],
      summary: 'Search documents',
      description:
        "Retrieves documents' information, while choosing which fields will be returned and filtering documents by specific fields.\r\n\r\n> The response header `REST-Content-Range` indicates the total amount of results for that specific search. For example, it may return `resources 0-100/136108`, which indicates it has returned results from 0 to 100 of a total 136108.\r\n\r\nBelow you can see some query examples and learn more about each query parameter.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.\r\n\r\n## Query examples\r\n\r\n### Simple filter\r\n\r\n```\r\n/dataentities/Client/search?email=my@email.com\r\n```\r\n\r\n### Complex filter\r\n\r\n```\r\n/dataentities/Client/search?_where=(firstName=Jon OR lastName=Smith) OR (createdIn between 2001-01-01 AND 2016-01-01)\r\n```\r\n\r\n### Date Range\r\n\r\n```\r\n/dataentities/Client/search?_where=createdIn between 2001-01-01 AND 2016-01-01\r\n```\r\n\r\n### Range numeric fields\r\n\r\n```\r\n/dataentities/Client/search?_where=age between 18 AND 25\r\n```\r\n\r\n### Partial filter\r\n\r\n```\r\n/dataentities/Client/search?firstName=*Maria*\r\n```\r\n\r\n### Filter for null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is null\r\n```\r\n\r\n### Filter for non-null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is not null\r\n```\r\n\r\n### Filter for difference\r\n```\r\n/dataentities/Client/search?_where=firstName<>maria\r\n```\r\n\r\n### Filter greater than or less than\r\n```\r\n/dataentities/Client/search?_where=number>5\r\n/dataentities/Client/search?_where=date<2001-01-01\r\n```",
      operationId: 'Searchdocuments',
    },
  })
