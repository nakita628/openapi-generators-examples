import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathHandler = new Hono()
  .get(
    '/:path',
    tbValidator('param', Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    tbValidator('query', Type.Object({ parameters: Type.Optional(Type.Any()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    tbValidator('param', Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    tbValidator('query', Type.Object({ parameters: Type.Optional(Type.Any()) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    tbValidator('param', Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    tbValidator('query', Type.Object({ parameters: Type.Optional(Type.Any()) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    tbValidator('param', Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    tbValidator('query', Type.Object({ parameters: Type.Optional(Type.Any()) })),
    (c) => { throw new Error('Not implemented') },
  )
