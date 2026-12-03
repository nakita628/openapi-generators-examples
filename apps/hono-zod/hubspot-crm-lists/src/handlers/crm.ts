import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        includeFilters: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        listIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/folders',
    sValidator(
      'query',
      z.object({
        folderId: z
          .string()
          .default('0')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/folders', sValidator('json', ListFolderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/crm/lists/2026-09/folders/move-list', sValidator('json', ListMoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    sValidator(
      'param',
      z.object({
        folderId: z.string().meta({ examples: [null] }),
        newParentFolderId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    sValidator('param', z.object({ folderId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        newFolderName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    sValidator(
      'query',
      z.object({
        legacyListId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/idmapping',
    sValidator('json', z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    sValidator(
      'param',
      z.object({
        listName: z.string().meta({ examples: [null] }),
        objectTypeId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        includeFilters: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/records/memberships/batch/read',
    sValidator('json', BatchInputRecordIdInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/records/:objectTypeId/:recordId/memberships',
    sValidator(
      'param',
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        recordId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/search', sValidator('json', ListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/:listId',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeFilters: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator('json', z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator('json', MembershipChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    sValidator(
      'param',
      z.object({
        listId: z.string().meta({ examples: [null] }),
        sourceListId: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator('json', z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PublicListConversionTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        enrollObjectsInWorkflows: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ListFilterUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    sValidator('param', z.object({ listId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeFilters: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        listName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
