import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'listIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/folders',
    sValidator('query', type({ 'folderId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/folders', sValidator('json', ListFolderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/crm/lists/2026-09/folders/move-list', sValidator('json', ListMoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    sValidator('param', type({ folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    sValidator('param', type({ folderId: 'string', newParentFolderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    sValidator('param', type({ folderId: 'string' })),
    sValidator('query', type({ 'newFolderName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    sValidator('query', type({ 'legacyListId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/idmapping', sValidator('json', type('string[]')), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    sValidator('param', type({ listName: 'string', objectTypeId: 'string' })),
    sValidator(
      'query',
      type({
        'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    sValidator('param', type({ objectTypeId: 'string', recordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/search', sValidator('json', ListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/:listId',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/crm/lists/2026-09/:listId', sValidator('param', type({ listId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', type({ listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    sValidator('param', type({ listId: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    sValidator('param', type({ listId: 'string' })),
    sValidator('json', MembershipChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    sValidator('param', type({ listId: 'string', sourceListId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    sValidator('param', type({ listId: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    sValidator('param', type({ listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', type({ listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', type({ listId: 'string' })),
    sValidator('json', PublicListConversionTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', type({ listId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'enrollObjectsInWorkflows?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', ListFilterUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    sValidator('param', type({ listId: 'string' })),
    sValidator(
      'query',
      type({
        'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'listName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
