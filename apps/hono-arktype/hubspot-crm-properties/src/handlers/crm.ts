import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ objectType: 'string' })),
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
        'locale?': 'string',
        'properties?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', BatchInputPropertyCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('json', BatchReadInputPropertyNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    sValidator('param', type({ objectType: 'string' })),
    sValidator('json', PropertyGroupCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator('param', type({ groupName: 'string', objectType: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator('param', type({ groupName: 'string', objectType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    sValidator('param', type({ groupName: 'string', objectType: 'string' })),
    sValidator('json', PropertyGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator('param', type({ objectType: 'string', propertyName: 'string' })),
    sValidator(
      'query',
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dataSensitivity?': "'highly_sensitive' | 'non_sensitive' | 'sensitive'",
        'locale?': 'string',
        'properties?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator('param', type({ objectType: 'string', propertyName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    sValidator('param', type({ objectType: 'string', propertyName: 'string' })),
    sValidator('json', PropertyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
