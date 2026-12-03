import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { FilesSchema, FileObjectSchema, UploadObjectSchema, AssociationSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/Files',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      operationId: 'getFiles',
      summary: 'Retrieves files',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FilesSchema)),
              example:
                '{ "TotalCount": 100, "Page": 1, "PerPage": 2, "Items": [ { "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-10T16:02:54.9930000", "UpdatedDateUtc": "2021-02-10T16:02:54.9930000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "3d413bfe-f40f-4807-b953-9a42f834ff15" }, { "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-09T21:16:00.6130000", "UpdatedDateUtc": "2021-02-09T21:16:00.6130000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "22f87409-cdfd-4813-a868-559481bcb052" } ] }',
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({ jsonSchemaExamples: [2] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
              jsonSchemaExamples: ['CreatedDateUTC'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Uploads a File to the inbox',
      operationId: 'uploadFile',
      responses: {
        '201': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileObjectSchema)),
              example:
                '{ "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-10T23:17:50.1930000", "UpdatedDateUtc": "2021-02-10T23:17:50.1930000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "22f87409-cdfd-4813-a868-559481bcb052" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Validation", "title":"Validation failure", "detail":"Extension: boo is not a valid File extension." } ]',
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(UploadObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves a file by a unique file ID',
      operationId: 'getFile',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileObjectSchema)),
              example:
                '{ "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-10T23:17:50.1930000", "UpdatedDateUtc": "2021-02-10T23:17:50.1930000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "efd77bfc-7018-4da1-b251-7aa2d438382c" }',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Files/:FileId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Update a file',
      operationId: 'updateFile',
      description: 'Updates file properties of a single file',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileObjectSchema)),
              example:
                '{ "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-10T23:17:50.1930000", "UpdatedDateUtc": "2021-02-10T23:58:54.1000000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "efd77bfc-7018-4da1-b251-7aa2d438382c" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Rename", "title":"Rename failed", "detail":"Unable to rename efd77bfc-7018-4da1-b251-7aa2d438382c to FooBar" } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FileObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Deletes a specific file',
      operationId: 'deleteFile',
      description: 'Delete a specific file',
      responses: {
        '204': {
          description: 'Successful deletion - return response 204 no content',
          'x-isEmpty': true,
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FolderId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Uploads a File to a specific folder',
      operationId: 'uploadFileToFolder',
      responses: {
        '201': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileObjectSchema)),
              example:
                '{ "Name": "helo-heros.jpg", "MimeType": "application/jpg", "Size": 2878711, "CreatedDateUtc": "2021-02-10T23:17:50.1930000", "UpdatedDateUtc": "2021-02-10T23:17:50.1930000", "User": { "Name": "sid.maestre@xero.com", "FirstName": "Sidney", "LastName": "Maestre", "FullName": "Sidney Maestre", "Id": "740add2a-a703-4b8a-a670-1093919c2040" }, "FolderId": "bf924975-7097-46f2-a143-1ecfbab3c8c3", "Id": "22f87409-cdfd-4813-a868-559481bcb052" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Validation", "title":"Validation failure", "detail":"Extension: boo is not a valid File extension." } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(UploadObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Content',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves the content of a specific file',
      operationId: 'getFileContent',
      description: 'By passing in the appropriate options, retrieve data for specific file',
      responses: {
        '200': {
          description: 'returns the byte array of the specific file based on id',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Associations',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves a specific file associations',
      operationId: 'getFileAssociations',
      description: 'By passing in the appropriate options, \n',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema))),
              example:
                '[ { "FileId":"6beccb4a-0d7d-4518-93f3-e0cd1dccb254", "ObjectId":"1270bf7c-5d18-473a-9231-1e36c4bd33ed", "ObjectType":"Business", "ObjectGroup":"Contact" } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FileId/Associations',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Creates a new file association',
      operationId: 'createFileAssociation',
      description: 'By passing in the appropriate options, you can create a new folder',
      responses: {
        '201': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssociationSchema)),
              example:
                '{ "FileId": "6beccb4a-0d7d-4518-93f3-e0cd1dccb254", "ObjectId": "1270bf7c-5d18-473a-9231-1e36c4bd33ed", "ObjectType": "Business", "ObjectGroup": "Contact" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Validation", "title":"Validation failure", "detail":"Object is not a Account" } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId/Associations/:ObjectId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Deletes an existing file association',
      operationId: 'deleteFileAssociation',
      description: 'By passing in the appropriate options, you can create a new folder',
      responses: {
        '204': {
          description: 'Successful deletion - return response 204 no content',
          'x-isEmpty': true,
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          ObjectId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
