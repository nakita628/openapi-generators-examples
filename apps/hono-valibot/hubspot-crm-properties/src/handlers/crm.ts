import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BatchInputPropertyCreateSchema,
  BatchInputPropertyNameSchema,
  BatchReadInputPropertyNameSchema,
  PropertyCreateSchema,
  PropertyGroupCreateSchema,
  PropertyGroupUpdateSchema,
  PropertyUpdateSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/properties/2026-09/:objectType',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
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
        dataSensitivity: v.pipe(
          v.optional(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            'non_sensitive',
          ),
          v.metadata({ examples: [null] }),
        ),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    sValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator(
      'param',
      v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ locale: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator(
      'param',
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        archived: v.pipe(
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
        dataSensitivity: v.pipe(
          v.optional(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            'non_sensitive',
          ),
          v.metadata({ examples: [null] }),
        ),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator(
      'param',
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator('json', PropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
