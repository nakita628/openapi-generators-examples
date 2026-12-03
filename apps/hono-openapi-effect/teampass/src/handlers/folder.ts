import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FolderNodeSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WritableFolderSchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatedResultSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(FolderCreateBodySchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderUpdateResultSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(FolderUpdateBodySchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FolderDeleteResultSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
