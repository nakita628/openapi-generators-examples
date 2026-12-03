import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RowSchema, TableSchema, RowSearchSchema, NameSearchSchema } from '../components'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    tbValidator('param', Type.Object({ tableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    tbValidator('param', Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    tbValidator('param', Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    tbValidator('param', Type.Object({ tableId: Type.String(), rowId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:tableId/rows/search',
    tbValidator('param', Type.Object({ tableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    tbValidator('param', Type.Object({ tableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId',
    tbValidator('param', Type.Object({ tableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    tbValidator('param', Type.Object({ tableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/search',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
