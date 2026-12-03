import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { FolderSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/Folders',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves folders',
      operationId: 'getFolders',
      description: 'By passing in the appropriate options, you can search for available folders',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FolderSchema))),
              example:
                '[ { "Name":"Inbox", "FileCount":14, "Email":"xero.inbox.jpf4.6oo29retajkhtfus@xerofiles.com", "IsInbox":true, "Id":"bf924975-7097-46f2-a143-1ecfbab3c8c3" }, { "Name":"Contracts", "FileCount":7, "IsInbox":false, "Id":"554ff1ad-4b94-4266-9b45-e29bcb75e6bf" } ]',
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
              jsonSchemaExamples: ['CreatedDateUTC DESC'],
            }),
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
    '/Folders',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Creates a new folder',
      operationId: 'createFolder',
      description: 'By passing in the appropriate properties, you can create a new folder',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderSchema)),
              example:
                '{ "Name": "My Docs", "FileCount": 0, "IsInbox": false, "Id": "913970ad-8c8e-4666-8294-35b9cac23206" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Validation", "title":"Validation failure", "detail":"Name contains one or more bad characters" } ]',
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
    validator('json', Schema.toStandardSchemaV1(FolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Folders/:FolderId',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves specific folder by using a unique folder ID',
      operationId: 'getFolder',
      description: 'By passing in the appropriate ID, you can search for specific folder',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderSchema)),
              example:
                '{ "Name": "My Docs", "FileCount": 0, "IsInbox": false, "Id": "4c5f3fe4-2516-4863-ac88-3029351773bf" }',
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Folders/:FolderId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Updates an existing folder',
      operationId: 'updateFolder',
      description: 'By passing in the appropriate ID and properties, you can update a folder',
      responses: {
        '200': {
          description: 'return the updated object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderSchema)),
              example:
                '{ "Name": "Your Docs", "FileCount": 0, "IsInbox": false, "Id": "4c5f3fe4-2516-4863-ac88-3029351773bf" }',
            },
          },
        },
        '400': {
          description: 'invalid input, object invalid',
          content: {
            'application/json': {
              example:
                '[ { "type":"Validation", "title":"Validation failure", "detail":"Name contains one or more bad characters" } ]',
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
    validator('json', Schema.toStandardSchemaV1(FolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Folders/:FolderId',
    describeRoute({
      security: [{ OAuth2: ['files'] }],
      tags: ['Files'],
      summary: 'Deletes a folder',
      operationId: 'deleteFolder',
      description: 'By passing in the appropriate ID, you can delete a folder',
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
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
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
