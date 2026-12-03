import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userHandler = new Hono()
  .get(
    '/User/:UserId',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/User/:UserId',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/User/:UserId',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/User/:UserId',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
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
    '/User/:UserId/Permissions',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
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
    '/User/:UserId/Tag/:TagId',
    tbValidator('param', Type.Object({ UserId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/User/:UserId/Tag/:TagId',
    tbValidator('param', Type.Object({ UserId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/User/:UserId/Tag/:TagId',
    tbValidator('param', Type.Object({ UserId: Type.String(), TagId: Type.String() })),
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
    '/User/:UserId/Tags',
    tbValidator('param', Type.Object({ UserId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
