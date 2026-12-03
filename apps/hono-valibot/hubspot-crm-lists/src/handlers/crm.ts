import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        includeFilters: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        listIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09', sValidator('json', ListCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/folders',
    sValidator(
      'query',
      v.object({ folderId: v.pipe(v.optional(v.string(), '0'), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/folders', sValidator('json', ListFolderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/crm/lists/2026-09/folders/move-list', sValidator('json', ListMoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/crm/lists/2026-09/folders/:folderId',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/move/:newParentFolderId',
    sValidator(
      'param',
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        newParentFolderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/folders/:folderId/rename',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ newFolderName: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/idmapping',
    sValidator(
      'query',
      v.partial(v.object({ legacyListId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/lists/2026-09/idmapping',
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/object-type-id/:objectTypeId/name/:listName',
    sValidator(
      'param',
      v.object({
        listName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        includeFilters: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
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
    sValidator(
      'param',
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/lists/2026-09/search', sValidator('json', ListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/lists/2026-09/:listId',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.object({
        includeFilters: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        before: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ examples: [null], default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/memberships',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-and-remove',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', MembershipChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/add-from/:sourceListId',
    sValidator(
      'param',
      v.object({
        listId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        sourceListId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/memberships/join-order',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        before: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ examples: [null], default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/memberships/remove',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/restore',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', PublicListConversionTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/lists/2026-09/:listId/schedule-conversion',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/lists/2026-09/:listId/size-and-edits-history/between',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          endDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          startDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-filters',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.object({
        enrollObjectsInWorkflows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    sValidator('json', ListFilterUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/lists/2026-09/:listId/update-list-name',
    sValidator('param', v.object({ listId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.object({
        includeFilters: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
        listName: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
