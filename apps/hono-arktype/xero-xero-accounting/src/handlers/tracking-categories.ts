import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrackingCategorySchema, TrackingOptionSchema } from '../components'

export const trackingCategoriesHandler = new Hono()
  .get(
    '/TrackingCategories',
    sValidator(
      'query',
      type({
        'where?': 'string',
        'order?': 'string',
        'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TrackingCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator('param', type({ TrackingCategoryID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator('param', type({ TrackingCategoryID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TrackingCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID',
    sValidator('param', type({ TrackingCategoryID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories/:TrackingCategoryID/Options',
    sValidator('param', type({ TrackingCategoryID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TrackingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    sValidator(
      'param',
      type({ TrackingCategoryID: 'string.uuid', TrackingOptionID: 'string.uuid' }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TrackingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    sValidator(
      'param',
      type({ TrackingCategoryID: 'string.uuid', TrackingOptionID: 'string.uuid' }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
