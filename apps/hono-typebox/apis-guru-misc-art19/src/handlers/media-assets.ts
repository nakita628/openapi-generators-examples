import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mediaAssetsHandler = new Hono()
  .get(
    '/media_assets',
    tbValidator(
      'query',
      Type.Object({ 'ids[]': Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_assets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
