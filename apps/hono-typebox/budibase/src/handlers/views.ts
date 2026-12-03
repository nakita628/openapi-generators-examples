import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RowSearchSchema, NameSearchSchema, ViewSchema } from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    tbValidator('param', Type.Object({ viewId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    tbValidator('param', Type.Object({ viewId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    tbValidator('param', Type.Object({ viewId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    tbValidator('param', Type.Object({ viewId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
