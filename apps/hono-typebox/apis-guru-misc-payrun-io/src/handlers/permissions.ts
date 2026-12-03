import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const permissionsHandler = new Hono()
  .get(
    '/Permissions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Permissions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tag/:TagId',
    tbValidator('param', Type.Object({ TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tags',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
