import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
  InboxModelPatchSchema,
  InboxModelPostSchema,
} from '../components'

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

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    describeRoute({
      description: 'Simply return the list of inboxes',
      operationId: 'get_inboxes_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InboxModelGetSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get list of inboxes',
      tags: ['inboxes'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes',
    describeRoute({
      description:
        'Create a new inbox in the given **project**\n\n**Permission required:** create_inbox',
      operationId: 'post_inboxes_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboxModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Project Not Found' },
      },
      summary: 'Create an inbox',
      tags: ['inboxes'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InboxModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    describeRoute({
      description: 'Get the given inbox attributes\n\n**Permission required:** view_list',
      operationId: 'get_inbox_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboxModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Inbox attributes',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id',
    describeRoute({
      description:
        'Delete the given inbox.\n\n**WARNING** This will completely remove the inbox, this is not recoverable',
      operationId: 'delete_inbox_resource',
      responses: { '204': { description: 'Success' }, '404': { description: 'Not Found' } },
      summary: 'Delete an inbox',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id',
    describeRoute({
      description:
        'Update the given inbox with the provided arguments\n\n**Permission required:** view_list',
      operationId: 'patch_inbox_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InboxModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update inbox',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InboxModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    describeRoute({
      operationId: 'get_inbox_document_versions_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    describeRoute({
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_document_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    describeRoute({
      description:
        'in the given inbox.\n\nhow parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\nwhat parameter: if what == "DONE", we will only delete files which have status_data.feedback == True\nif what == "ALL" we will delete all files\n\nStart_date and end_date: when specified we will only delete files which are received after (respectively before) the timestamp\n\n**WARNING** This will completely remove the documents, this is **not recoverable**',
      operationId: 'delete_inbox_document_resource',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not Found' } },
      summary: 'Delete documents',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          how: Type.Optional(
            Type.Union([Type.Literal('FULL'), Type.Literal('SOURCE_FILES')], { default: 'FULL' }),
          ),
          what: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('DONE')], { default: 'ALL' }),
          ),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    describeRoute({
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_paginated_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentModelPaginatedSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get paginated list of documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start_receive_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_receive_date: Type.Optional(Type.String({ format: 'date-time' })),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    describeRoute({
      description:
        'This endpoint schedule reprocessing for documents in the given inbox; this will call the async processing,\njust like async document upload\n\n\n**Permission required:** upload',
      operationId: 'post_inbox_reprocess_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Schedule inbox reprocessing',
      tags: ['inboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inbox_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ default: 'predicted' })),
          reviewer: Type.Optional(
            Type.Union([Type.Literal('Human'), Type.Literal('Machine')], { default: 'Machine' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          hints: Type.Optional(
            Type.String({
              description:
                'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
