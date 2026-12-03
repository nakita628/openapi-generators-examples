import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FolderSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(FolderSchema))),
              example:
                '[ { "Name":"Inbox", "FileCount":14, "Email":"xero.inbox.jpf4.6oo29retajkhtfus@xerofiles.com", "IsInbox":true, "Id":"bf924975-7097-46f2-a143-1ecfbab3c8c3" }, { "Name":"Contracts", "FileCount":7, "IsInbox":false, "Id":"554ff1ad-4b94-4266-9b45-e29bcb75e6bf" } ]',
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('Name'), Type.Literal('Size'), Type.Literal('CreatedDateUTC')],
              { examples: ['CreatedDateUTC DESC'] },
            ),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(FolderSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FolderSchema)),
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
              schema: resolver(toStandardSchemaV1(FolderSchema)),
              example:
                '{ "Name": "My Docs", "FileCount": 0, "IsInbox": false, "Id": "4c5f3fe4-2516-4863-ac88-3029351773bf" }',
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(FolderSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FolderSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          FolderId: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
