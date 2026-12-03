import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiCollectionResponseJoinTimeAndRecordIdSchema,
  ApiCollectionResponseRecordListMembershipSchema,
  BatchInputRecordIdInputSchema,
  BatchResponseRecordIdWithMembershipsSchema,
  BatchResponseRecordIdWithMembershipsWithErrorsSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListFetchResponseSchema,
  ListFilterUpdateRequestSchema,
  ListFolderCreateRequestSchema,
  ListFolderCreateResponseSchema,
  ListFolderFetchResponseSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  ListSearchResponseSchema,
  ListSizeAndEditHistoryResponseSchema,
  ListUpdateResponseSchema,
  ListsByIdResponseSchema,
  MembershipChangeRequestSchema,
  MembershipsUpdateResponseSchema,
  PublicBatchMigrationMappingSchema,
  PublicListConversionResponseSchema,
  PublicListConversionTimeSchema,
  PublicMigrationMappingSchema,
  ErrorResponse,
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

export const crmHandler = new Hono()
  .get(
    '/crm/lists/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List',
      description:
        'Retrieve a list of CRM lists in your HubSpot account. This endpoint allows you to filter the lists by their IDs and optionally include filters applied to the lists. It is useful for managing and organizing your CRM data by accessing specific lists.',
      operationId: 'get-/crm/lists/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListsByIdResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeFilters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          listIds: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create List',
      description:
        'Create a new list in your HubSpot account using the specified parameters. This endpoint allows you to define the properties and criteria for the list, which can be used for organizing and managing contacts or other CRM objects.',
      operationId: 'post-/crm/lists/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCreateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write'] },
        { oauth2: ['crm.segments.write'] },
      ],
    }),
    validator('json', toStandardSchemaV1(ListCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/folders',
    describeRoute({
      tags: ['Basic'],
      summary: 'List folders',
      description:
        'Retrieve a list of folders within the CRM lists. This endpoint can be used to navigate through the folder structure by specifying a folder ID. It is useful for organizing and managing lists within folders.',
      operationId: 'get-/crm/lists/2026-09/folders',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFolderFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ folderId: Type.Optional(Type.String({ examples: [null], default: '0' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/folders',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create Folder',
      description:
        'Create a new folder within the CRM lists in your HubSpot account. This operation allows you to organize your lists into folders for better management and accessibility.',
      operationId: 'post-/crm/lists/2026-09/folders',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFolderCreateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator('json', toStandardSchemaV1(ListFolderCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/move-list',
    describeRoute({
      tags: ['Basic'],
      summary: 'Move List',
      description:
        'Move a list to a different folder within your HubSpot account. This operation requires specifying the list and the target folder. It is useful for organizing lists into different categories or structures.',
      operationId: 'put-/crm/lists/2026-09/folders/move-list',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator('json', toStandardSchemaV1(ListMoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete folder',
      description:
        "Delete a specific folder within the CRM lists by providing the folder's unique identifier. This operation is useful for removing folders that are no longer needed or to clean up the folder structure within your CRM lists.",
      operationId: 'delete-/crm/lists/2026-09/folders/{folderId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ folderId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Move Folder',
      description:
        'Move a folder to a new parent folder within the CRM lists. This operation is useful for reorganizing your folder structure by changing the parent folder of a specified folder.',
      operationId: 'put-/crm/lists/2026-09/folders/{folderId}/move/{newParentFolderId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFolderFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          folderId: Type.String({ examples: [null] }),
          newParentFolderId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    describeRoute({
      tags: ['Basic'],
      summary: 'Rename folder',
      description:
        "Rename an existing folder in the CRM lists by specifying the folder's ID and the new desired name. This can be useful for organizing and updating folder structures within your account.",
      operationId: 'put-/crm/lists/2026-09/folders/{folderId}/rename',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFolderFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ folderId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ newFolderName: Type.Optional(Type.String({ examples: [null] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve ID Mapping',
      description:
        'Retrieve the mapping of legacy list IDs to their current IDs in the HubSpot system. This endpoint is useful for migrating or updating systems that rely on legacy list identifiers.',
      operationId: 'get-/crm/lists/2026-09/idmapping',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicMigrationMappingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ legacyListId: Type.Optional(Type.String({ examples: [null] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/idmapping',
    describeRoute({
      tags: ['Basic'],
      summary: 'Map IDs',
      description:
        'Map legacy list IDs to their corresponding new IDs in the HubSpot system. This endpoint is useful for migrating data from older systems to the current HubSpot structure, ensuring that all list references are updated correctly.',
      operationId: 'post-/crm/lists/2026-09/idmapping',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicBatchMigrationMappingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve List',
      description:
        'Retrieve a specific list by its name and object type ID in your HubSpot account. This endpoint allows you to access the details of a list, which can be useful for managing and analyzing your CRM data. You can also choose to include filters in the response.',
      operationId: 'get-/crm/lists/2026-09/object-type-id/{objectTypeId}/name/{listName}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          listName: Type.String({ examples: [null] }),
          objectTypeId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeFilters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/records/memberships/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch read memberships',
      description:
        'Retrieve batch membership information for records within specified lists. This endpoint is useful for obtaining membership details in bulk, allowing for efficient data retrieval when dealing with multiple records.',
      operationId: 'post-/crm/lists/2026-09/records/memberships/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchResponseRecordIdWithMembershipsSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(BatchResponseRecordIdWithMembershipsWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator('json', toStandardSchemaV1(BatchInputRecordIdInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/records/:objectTypeId/:recordId/memberships',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve memberships',
      description:
        'Retrieve the list memberships for a specific record within a specified object type. This endpoint is useful for understanding which lists a particular record is a member of, based on the object type and record ID provided.',
      operationId: 'get-/crm/lists/2026-09/records/{objectTypeId}/{recordId}/memberships',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCollectionResponseRecordListMembershipSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          recordId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/search',
    describeRoute({
      tags: ['Search'],
      summary: 'Search Lists',
      description:
        'Search for lists within your HubSpot account using various criteria. This endpoint allows you to filter and retrieve lists based on specific search parameters, making it easier to manage and organize your lists effectively.',
      operationId: 'post-/crm/lists/2026-09/search',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSearchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator('json', toStandardSchemaV1(ListSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve list',
      description:
        "Retrieve details of a specific list in your HubSpot account using the list's unique identifier. This endpoint allows you to optionally include filters associated with the list in the response.",
      operationId: 'get-/crm/lists/2026-09/{listId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFetchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeFilters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific list in your HubSpot account using its unique identifier. This operation will permanently remove the list and its associated data, ensuring it is no longer accessible.',
      operationId: 'delete-/crm/lists/2026-09/{listId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    describeRoute({
      tags: ['Basic'],
      summary: 'List memberships',
      description:
        'Retrieve the memberships of a specific list in your HubSpot account. This endpoint allows you to paginate through the list memberships using cursor-based pagination. It is useful for obtaining detailed membership information for a given list.',
      operationId: 'get-/crm/lists/2026-09/{listId}/memberships',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete memberships',
      description:
        'Delete all memberships associated with a specific list in your HubSpot account. This operation is useful when you need to remove all members from a list, effectively clearing its membership data.',
      operationId: 'delete-/crm/lists/2026-09/{listId}/memberships',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    describeRoute({
      tags: ['Basic'],
      summary: 'Add memberships',
      description:
        'Add memberships to a specified list in your HubSpot account. This endpoint allows you to add multiple memberships to a list identified by the listId. It is useful for managing list memberships in bulk, ensuring that the specified records are included in the list.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MembershipsUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update memberships',
      description:
        'Update the memberships of a list by adding and removing members in a single operation. This endpoint allows you to efficiently manage list memberships by specifying which members to add and which to remove in one request.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add-and-remove',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MembershipsUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(MembershipChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Add memberships',
      description:
        'Add memberships to a specified list from another source list. This operation is useful for consolidating list memberships by transferring members from one list to another. The endpoint does not return any content upon successful execution.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/add-from/{sourceListId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          listId: Type.String({ examples: [null] }),
          sourceListId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve join order',
      description:
        'Retrieve the join order of memberships for a specific list in your HubSpot account. This endpoint allows you to view the order in which records joined the list, which can be useful for tracking membership changes over time.',
      operationId: 'get-/crm/lists/2026-09/{listId}/memberships/join-order',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    describeRoute({
      tags: ['Basic'],
      summary: 'Remove memberships',
      description:
        'Remove memberships from a specific list in your HubSpot account. This operation is useful for managing list memberships by removing specified records from the list. The request requires a list of record IDs to be removed from the specified list.',
      operationId: 'put-/crm/lists/2026-09/{listId}/memberships/remove',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MembershipsUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    describeRoute({
      tags: ['Basic'],
      summary: 'Restore',
      description:
        'Restore a previously deleted list in your HubSpot account. This operation allows you to recover lists that have been removed, ensuring that any associated data or configurations are reinstated. This can be useful for retrieving lists that were mistakenly deleted or are needed again for ongoing operations.',
      operationId: 'put-/crm/lists/2026-09/{listId}/restore',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve',
      description:
        'Retrieve the scheduled conversion details for a specific list in your HubSpot account. This endpoint provides information about any scheduled conversions for the specified list, allowing you to manage and track list conversions effectively.',
      operationId: 'get-/crm/lists/2026-09/{listId}/schedule-conversion',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicListConversionResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    describeRoute({
      tags: ['Basic'],
      summary: 'Schedule Conversion',
      description:
        'Schedule a conversion for a specific list in your HubSpot account. This operation allows you to set a conversion time for the list identified by the listId. Use this endpoint to manage the conversion schedule of your lists effectively.',
      operationId: 'put-/crm/lists/2026-09/{listId}/schedule-conversion',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicListConversionResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(PublicListConversionTimeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete schedule conversion',
      description:
        'Delete a scheduled conversion for a specific list in your HubSpot account. This operation is useful when you need to cancel a previously scheduled conversion for a list identified by its listId.',
      operationId: 'delete-/crm/lists/2026-09/{listId}/schedule-conversion',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve history',
      description:
        'Retrieve the size and edits history of a specific list within a defined date range. This endpoint is useful for tracking changes and understanding the evolution of list size over time.',
      operationId: 'get-/crm/lists/2026-09/{listId}/size-and-edits-history/between',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSizeAndEditHistoryResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.segments.read'] }, { oauth2: ['crm.lists.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endDate: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          startDate: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update list filters',
      description:
        'Update the filters for a specific list in your HubSpot account. This operation allows you to modify the criteria used to include objects in the list. You can also specify whether objects should be enrolled in workflows based on the updated filters.',
      operationId: 'put-/crm/lists/2026-09/{listId}/update-list-filters',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          enrollObjectsInWorkflows: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListFilterUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update list name',
      description:
        "Update the name of a specific list in your HubSpot account. This endpoint allows you to change the list's name by specifying the new name as a query parameter. It is useful for keeping your lists organized and up-to-date with relevant titles.",
      operationId: 'put-/crm/lists/2026-09/{listId}/update-list-name',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.lists.write', 'crm.segments.read'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.lists.read'] },
        { oauth2: ['crm.segments.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.segments.write'] },
        { oauth2: ['crm.lists.read', 'crm.lists.write'] },
        { oauth2: ['cms.membership.access_groups.write', 'crm.segments.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ listId: Type.String({ examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeFilters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          listName: Type.Optional(Type.String({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
