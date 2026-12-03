import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DocumentRequestSchema,
  GetversionSchema,
  ListversionSchema,
  PutindicesRequestSchema,
  SaveschemabynameRequestSchema,
  UsingFieldsAllSchema,
  CreateUpdateAddressRequestsSchema,
  CreateUpdateProfileRequestsSchema,
  DocumentResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/dataentities/Address/documents',
    describeRoute({
      deprecated: false,
      description:
        'Creates new customer address. \r\n\r\n> You can use this request to create customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'CreateNewCustomerAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Address/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'AD-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create new customer address',
      tags: ['Addresses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateAddressRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a customer address.',
      operationId: 'DeleteCustomerAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Address/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'AD-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete customer address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'Partially updates a customer address.\r\n\r\n> You can use this request to update customer addresses according to any `AD` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'UpdateCustomerAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Address/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'AD-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update customer address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateAddressRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/Client/documents',
    describeRoute({
      deprecated: false,
      description:
        'Creates new customer profile.\r\n\r\n> You can use this request to create customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'CreateNewCustomerProfilev2',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create new customer profile',
      tags: ['Customer profiles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateProfileRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a customer profile.',
      operationId: 'DeleteCustomerProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete customer profile',
      tags: ['Customer profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'Partially updates a customer profile.\r\n\r\n> You can use this request to update customer profiles according to any `CL` schema. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for the schemas you are using. Learn more about how to use [Master Data v2 schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle).',
      operationId: 'UpdateCustomerProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update customer profile',
      tags: ['Customer profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateProfileRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    describeRoute({
      deprecated: false,
      description:
        'This request allows you to create a new document corresponding to a given data entity. For example, you can create a new customer profile or address.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to create.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a new customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nFor a new address, the data entity is `AD` and the request would look like this:\r\n\r\nPOST\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
      operationId: 'Createnewdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create new document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    describeRoute({
      deprecated: false,
      description:
        'This request allows you to partially update a document corresponding to a given data entity.\r\n\r\n> You can use this request to create documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to create a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
      operationId: 'Createorupdatepartialdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create partial document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'Gets document by ID.\n\r\n\r> Assign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
      operationId: 'Getdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                accountId: '14af940d-9300-4279-9355-61d44c2ff879',
                accountName: 'my-store-name',
                dataEntityId: 'Client',
                id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(UsingFieldsAllSchema)),
            },
          },
          description: 'Sucessful response',
          headers: {},
        },
      },
      summary: 'Get document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'Update an existing document corresponding to a given data entity. For example, you can update a customer profile or address.\r\n\r\n> You can use this request to update documents in any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update an existing customer profile, choose the `CL` data entity and send a request similar to this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "email": "clark.kent@examplemail.com",\r\n    "firstName": "Clark",\r\n    "lastName": "Kent",\r\n    "phone": "+12025550195",\r\n    "documentType": "CPF",\r\n    "document": "12345678900"\r\n    "isCorporate": false,\r\n    "isNewsletterOptIn": false,\r\n    "localeDefault": "en-US"\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nTo update an address, the data entity is `AD` and the request would look like this:\r\n\r\nPUT\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "addressName": "My House",\r\n    "addressType": "residential",\r\n    "city": "Metropolis",\r\n    "complement": "",\r\n    "country": "USA",\r\n    "postalCode": "11375",\r\n    "receiverName": "Clark Kent",\r\n    "reference": null,\r\n    "state": "MP",\r\n    "street": "Baker Street",\r\n    "neighborhood": "Upper east side",\r\n    "number": "21",\r\n    "userId": "7e03m794-a33a-11e9-84rt6-0adfa64s5a8e"\r\n}\r\n```',
      operationId: 'Updateentiredocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update entire document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    describeRoute({
      deprecated: false,
      description: 'It allows to delete a document.',
      operationId: 'Deletedocument',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'This request allows you to partially update a document corresponding to a given data entity. For example, you can update some fields of a customer profile or address.\r\n\r\n> You can use this request to update documents for any given data entity. Because of this, you are not restricted to using the fields exemplified below in your requests. But you should be aware of the fields allowed or required for each document you wish to update.\r\n\r\n## Example use cases\r\n\r\n### Client profile\r\n\r\nIn order to update a customer profile\'s `phone` and `isNewsletterOptIn` fields, choose the `CL` data entity and send a request similar to this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Client/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "phone": "+12025550195",\r\n    "isNewsletterOptIn": false\r\n }\r\n```\r\n\r\n### Client address\r\n\r\nIn order to update the `receiverName` of an existing address, the data entity is `AD` and the request would look like this:\r\n\r\nPATCH\r\n```\r\nhttps://examplestore.vtexcommercestable.com.br/api/dataentities/Address/documents/123456789abc\r\n```\r\n\r\nRequest body\r\n```json\r\n{\r\n    "receiverName": "Lois Lane"\r\n}\r\n```',
      operationId: 'Updatepartialdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update partial document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    describeRoute({
      deprecated: false,
      description:
        'Check if a document is present in one or more clusters (specific set of field values).\r\n\r\n> There is a limit of five rules per request.',
      operationId: 'Validatedocumentbyclusters',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Validate document by clusters',
      tags: ['Clusters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.pipe(
          Schema.withDecodingDefault(
            Effect.succeed(
              '[\n    {\n        "name": "male",        \n        "rule": "gender=male"\n    },\n    {\n        "name": "complex",\n        "rule": "((gender=male AND percent=0.35) AND any is null) AND (name=*go*)"\n    },    \n    {\n        "name": "complex2",\n        "rule": "((gender=male AND percent=0.35) AND any is not null) OR (name=*go*)"\n    },\n    {\n        "name": "createdIn",\n        "rule": "createdIn between 2015-10-28 AND 2015-10-30"\n    }\n]',
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    describeRoute({
      deprecated: false,
      description: 'Allows to list the versions of a document.',
      operationId: 'Listversions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  date: '2016-10-18T16:53:32+00:00',
                  document: {
                    createdBy: '81fc8b10-25b7-48de-b425-7b93554002cc',
                    dataEntityId: 'Client',
                    id: '72e7f8dd-1168-23ec-82ac-0e2b61663eb4',
                    isNewsletterOptIn: true,
                  },
                  id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPy_',
                },
                {
                  date: '2016-09-08T20:11:42+00:00',
                  document: {
                    createdBy: '81fc8b10-25b7-48de-b425-7b93554002cc',
                    dataEntityId: 'Client',
                    id: '72e7f8dd-1168-23ec-82ac-0e2b61663eb4',
                    isNewsletterOptIn: true,
                  },
                  id: '_E5SH9WXVvhPBNnbQtYAAGqrIysIeNYhV_',
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ListversionSchema))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List versions',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          load: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('id,dataEntityId,isNewsletterOptIn,createdBy'),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    describeRoute({
      deprecated: false,
      description: 'Returns the version of a document.',
      operationId: 'Getversion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                author: 'user-id',
                document: {
                  accountId: 'my-account-id',
                  accountName: 'my-account',
                  carttag: null,
                  checkouttag: null,
                  dataEntityId: 'Client',
                  departmentVisitedTag: {
                    DisplayValue: 'Ar e Ventilação',
                    Scores: {
                      'Ar e Ventilação': [
                        {
                          Date: '2016-10-18T16:53:31.0842607Z',
                          Point: 1,
                          Until: '2017-04-16T16:53:31.0842607Z',
                        },
                      ],
                    },
                  },
                  email: 'teste@mail.com',
                  followers: [],
                  id: 'my-id',
                  rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
                  rclastsessiondate: '2016-10-18T16:53:00',
                },
                id: 'version-id',
              },
              schema: resolver(Schema.toStandardSchemaV1(GetversionSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get version',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('123456789abc')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    describeRoute({
      deprecated: false,
      description: 'Updates document with version values.',
      operationId: 'Putversion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://api.vtex.com/my-store-name/dataentities/Client/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(DocumentResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Put version',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          id: Schema.String.annotate({
            jsonSchemaExamples: ['Client-b818cbda-e489-11e6-94f4-0ac138d2d42e'],
          }),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    describeRoute({
      deprecated: false,
      description: 'Returns the list of indices by data entity.',
      operationId: 'Getindices',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get indices',
      tags: ['Indices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    describeRoute({
      deprecated: false,
      description: 'Create an index.',
      operationId: 'Putindices',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Put indices',
      tags: ['Indices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutindicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    describeRoute({
      deprecated: false,
      description: 'Returns an index.',
      operationId: 'Getindexbyname',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get index by name',
      tags: ['Indices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    describeRoute({
      deprecated: false,
      description: 'Delete an index.',
      operationId: 'Deleteindexbyname',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete index by name',
      tags: ['Indices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          index_name: Schema.String.annotate({ jsonSchemaExamples: ['{{index_name}}'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    describeRoute({
      deprecated: false,
      description: 'Return the schemas saved.',
      operationId: 'Getschemas',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get schemas',
      tags: ['Schemas'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    describeRoute({
      deprecated: false,
      description: 'Returns an existing schema for a given data entity.',
      operationId: 'Getschemabyname',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get schema by name',
      tags: ['Schemas'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    describeRoute({
      deprecated: false,
      description:
        'Creates or edits a data entity schema. Learn more about [Master Data schemas](https://developers.vtex.com/vtex-rest-api/docs/master-data-schema-lifecycle)\r\n\r\n> Note that if you send a `schemaName` that does not exist for that data entity, this request will create it.\r\n\r\nThis request can also be used to [create or edit Master Data v2 triggers](https://developers.vtex.com/vtex-rest-api/docs/setting-up-triggers-in-master-data-v2).',
      operationId: 'Saveschemabyname',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Save schema by name',
      tags: ['Schemas'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveschemabynameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    describeRoute({
      deprecated: false,
      description: 'Deletes an existing schema for a given data entity.',
      operationId: 'Deleteschemabyname',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete schema by name',
      tags: ['Schemas'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
          schemaName: Schema.String.annotate({ jsonSchemaExamples: ['{{schema}}'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    describeRoute({
      deprecated: false,
      description:
        "In the first request, the `X-VTEX-MD-TOKEN` token will be returned in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\r\n\r\n## Request examples\r\n\r\nFirst request:\r\n```\r\n/dataentities/Client/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nRetrieve the token in the header `X-VTEX-MD-TOKEN` from the first request's response and use it to make the next requests.\r\n\r\nSubsequent requests:\r\n```\r\n/dataentities/Client/scroll?_token={tokenValueExample}\r\n```",
      operationId: 'Scrolldocuments',
      responses: {
        '200': { description: 'OK', headers: {} },
        '429': {
          content: {
            'application/json': {
              example: {},
              schema: {
                description:
                  'Wildcard queries temporarily blocked due to excessive usage. Consider adjusting your code to remove them or reduce the rate of search requests with wildcards (*). This temporary block may also be due to excessive use of requests with the parameter `keyword`.',
              },
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Scroll documents',
      tags: ['Scroll'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _token: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{tokenValueExample}')),
          ),
          _fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
          ),
          _sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName ASC')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'rest-range': Schema.String.annotate({ jsonSchemaExamples: ['resources=0-10'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves documents' information, while choosing which fields will be returned and filtering documents by specific fields.\r\n\r\n> The response header `REST-Content-Range` indicates the total amount of results for that specific search. For example, it may return `resources 0-100/136108`, which indicates it has returned results from 0 to 100 of a total 136108.\r\n\r\nBelow you can see some query examples and learn more about each query parameter.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.\r\n\r\n## Query examples\r\n\r\n### Simple filter\r\n\r\n```\r\n/dataentities/Client/search?email=my@email.com\r\n```\r\n\r\n### Complex filter\r\n\r\n```\r\n/dataentities/Client/search?_where=(firstName=Jon OR lastName=Smith) OR (createdIn between 2001-01-01 AND 2016-01-01)\r\n```\r\n\r\n### Date Range\r\n\r\n```\r\n/dataentities/Client/search?_where=createdIn between 2001-01-01 AND 2016-01-01\r\n```\r\n\r\n### Range numeric fields\r\n\r\n```\r\n/dataentities/Client/search?_where=age between 18 AND 25\r\n```\r\n\r\n### Partial filter\r\n\r\n```\r\n/dataentities/Client/search?firstName=*Maria*\r\n```\r\n\r\n### Filter for null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is null\r\n```\r\n\r\n### Filter for non-null values\r\n\r\n```\r\n/dataentities/Client/search?_where=firstName is not null\r\n```\r\n\r\n### Filter for difference\r\n```\r\n/dataentities/Client/search?_where=firstName<>maria\r\n```\r\n\r\n### Filter greater than or less than\r\n```\r\n/dataentities/Client/search?_where=number>5\r\n/dataentities/Client/search?_where=date<2001-01-01\r\n```",
      operationId: 'Searchdocuments',
      responses: {
        '200': { description: 'OK' },
        '503': {
          content: {
            'application/json': {
              example: {},
              schema: {
                description:
                  'Wildcard queries temporarily blocked due to excessive usage. Consider adjusting your code to remove them or reduce the rate of search requests with wildcards (*). This temporary block may also be due to excessive use of requests with the parameter `keyword`.',
              },
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Search documents',
      tags: ['Search'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataEntityName: Schema.String.annotate({ jsonSchemaExamples: ['Client'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['firstName is not null.'] }),
          ),
          _schema: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['schema'] })),
          _keyword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['String to search'] }),
          ),
          _sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName ASC')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'rest-range': Schema.String.annotate({ jsonSchemaExamples: ['resources=0-10'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
