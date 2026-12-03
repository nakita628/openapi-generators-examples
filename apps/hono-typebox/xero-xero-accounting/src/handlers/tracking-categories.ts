import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrackingCategorySchema, TrackingOptionSchema } from '../components'

export const trackingCategoriesHandler = new Hono()
  .get(
    '/TrackingCategories',
    tbValidator(
      'query',
      Type.Object({
        where: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        includeArchived: Type.Optional(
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
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TrackingCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TrackingCategories/:TrackingCategoryID',
    tbValidator('param', Type.Object({ TrackingCategoryID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID',
    tbValidator('param', Type.Object({ TrackingCategoryID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TrackingCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID',
    tbValidator('param', Type.Object({ TrackingCategoryID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories/:TrackingCategoryID/Options',
    tbValidator('param', Type.Object({ TrackingCategoryID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TrackingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    tbValidator(
      'param',
      Type.Object({
        TrackingCategoryID: Type.String({ format: 'uuid' }),
        TrackingOptionID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TrackingOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    tbValidator(
      'param',
      Type.Object({
        TrackingCategoryID: Type.String({ format: 'uuid' }),
        TrackingOptionID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
