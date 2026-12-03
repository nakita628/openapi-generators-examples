import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputRecordIdInputSchema,
  ListCreateRequestSchema,
  ListFilterUpdateRequestSchema,
  ListFolderCreateRequestSchema,
  ListMoveRequestSchema,
  ListSearchRequestSchema,
  MembershipChangeRequestSchema,
  PublicListConversionTimeSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/lists/2026-09',
    tbValidator(
      'query',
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
        listIds: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09', tbValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/folders',
    tbValidator(
      'query',
      Type.Object({ folderId: Type.Optional(Type.String({ examples: [null], default: '0' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/folders', tbValidator('json', ListFolderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/crm/lists/2026-09/folders/move-list',
    tbValidator('json', ListMoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    tbValidator('param', Type.Object({ folderId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    tbValidator(
      'param',
      Type.Object({
        folderId: Type.String({ examples: [null] }),
        newParentFolderId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    tbValidator('param', Type.Object({ folderId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({ newFolderName: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    tbValidator(
      'query',
      Type.Object({ legacyListId: Type.Optional(Type.String({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/idmapping',
    tbValidator('json', Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    tbValidator(
      'param',
      Type.Object({
        listName: Type.String({ examples: [null] }),
        objectTypeId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/records/memberships/batch/read',
    tbValidator('json', BatchInputRecordIdInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/records/:objectTypeId/:recordId/memberships',
    tbValidator(
      'param',
      Type.Object({
        objectTypeId: Type.String({ examples: [null] }),
        recordId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/search', tbValidator('json', ListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/:listId',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator('json', Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator('json', MembershipChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    tbValidator(
      'param',
      Type.Object({
        listId: Type.String({ examples: [null] }),
        sourceListId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator('json', Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator('json', PublicListConversionTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        endDate: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        startDate: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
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
    tbValidator('json', ListFilterUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    tbValidator('param', Type.Object({ listId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
