import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BulkImportRequestSchema,
  CreateCategoriesRequestSchema,
  CreateSlugRequestSchema,
  DiscountRequestSchema,
  FullProductUpdateRequestSchema,
  ProductCreateRequestSchema,
  RenameCategoryRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organizationUuid/categories/v2',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator('json', CreateCategoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', categoryUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', categoryUuid: 'string.uuid' })),
    sValidator('json', RenameCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    sValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', discountUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/images',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', importUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator('json', BulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/library',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'eventLogUuid?': 'string.uuid',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
        'offset?': 'string',
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'returnEntity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ProductCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        uuid: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator('json', CreateSlugRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'sort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    sValidator('param', type({ organizationUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    sValidator('json', FullProductUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator('param', type({ organizationUuid: 'string.uuid', productUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
