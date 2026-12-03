import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateCategoriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        categoryUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        categoryUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', RenameCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        discountUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        discountUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', DiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        discountUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/images',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        importUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BulkImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/library',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        eventLogUuid: Type.Optional(Type.String({ format: 'uuid' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        returnEntity: Type.Optional(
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
    tbValidator('json', ProductCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ uuid: Type.Array(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CreateSlugRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    tbValidator('param', Type.Object({ organizationUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        productUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', FullProductUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        productUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    tbValidator(
      'param',
      Type.Object({
        organizationUuid: Type.String({ format: 'uuid' }),
        productUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
