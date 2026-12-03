import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('json', CreateCategoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() })),
    sValidator('json', RenameCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/images',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), importUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('json', BulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/library',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        eventLogUuid: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        offset: z.string().exactOptional(),
        all: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('query', z.object({ returnEntity: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ProductCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        uuid: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('json', CreateSlugRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    sValidator('query', z.object({ sort: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    sValidator('param', z.object({ organizationUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', FullProductUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    sValidator('param', z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
