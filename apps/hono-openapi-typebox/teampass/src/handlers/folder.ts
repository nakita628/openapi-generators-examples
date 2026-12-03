import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FolderCreateBodySchema,
  FolderUpdateBodySchema,
  CreatedResultSchema,
  FolderUpdateResultSchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  WritableFolderSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  MethodNotAllowedResponse,
  ConflictResponse,
  UnprocessableEntityResponse,
  InternalErrorResponse,
  RateLimitedResponse,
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

export const folderHandler = new Hono()
  .get(
    '/folder/listFolders',
    describeRoute({
      operationId: 'folderListFolders',
      summary: 'List the folder tree accessible to the user',
      description:
        "Returns a hierarchical tree. Pagination ('offset'/'limit') applies to the root-level entries; X-Total-Count is the total number of root entries.",
      responses: {
        '200': {
          description: 'Folder tree (empty array when the user has no accessible folder)',
          headers: { 'X-Total-Count': { $ref: '#/components/headers/X-Total-Count' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FolderNodeSchema))),
            },
          },
        },
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folder/writableFolders',
    describeRoute({
      operationId: 'folderWritableFolders',
      summary: 'List accessible folders with item and folder-management capabilities',
      description:
        "Historical name — returns ALL accessible folders. access_type, is_readonly, can_create, can_edit and can_delete describe operations on items contained in the folder. The can_*_folder fields describe folder-management UI capabilities and never replace the authoritative checks performed by POST /folder/create, PUT /folder/update and DELETE /folder/delete. Rows are ordered by 'position' (MPTT pre-order), so parent_id + level + position rebuild the exact folder hierarchy, sibling order included.",
      responses: {
        '200': {
          description: 'Flat folder list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WritableFolderSchema))),
            },
          },
        },
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folder/create',
    describeRoute({
      operationId: 'folderCreate',
      summary: 'Create a new folder',
      responses: {
        '201': {
          description:
            'Folder created (no Location header: the API has no folder get-by-id endpoint yet; the body carries newId)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreatedResultSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '405': MethodNotAllowedResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FolderCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folder/update',
    describeRoute({
      operationId: 'folderUpdate',
      summary: 'Update an existing folder (partial update)',
      description:
        "PUT only. Every field except 'id' is optional; unspecified fields keep their current value. 'access_rights' is not updatable here (roles-management concern). Only administrators may change deletion_protected. Personal root folders cannot be renamed or moved, and cross-domain (personal ↔ shared) moves are rejected.",
      responses: {
        '200': {
          description: 'Folder updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderUpdateResultSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '422': UnprocessableEntityResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FolderUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder/delete',
    describeRoute({
      operationId: 'folderDelete',
      summary: 'Soft-delete a folder and its descendants',
      description:
        'DELETE only. The folder and all its descendants go to the recycle bin (restorable from Utilities → Recycled bin); contained items are soft-deleted. Personal root folders and folder id 0 cannot be deleted. The operation returns 409 when the subtree contains a deletion-protected folder or, while LAPR is enabled, an active item linked to a managed account or endpoint credential.',
      responses: {
        '200': {
          description: 'Folder deleted',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderDeleteResultSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': MethodNotAllowedResponse,
        '409': ConflictResponse,
        '429': RateLimitedResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
