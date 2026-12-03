import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    tbValidator(
      'header',
      Type.Object({
        'x-apideck-consumer-id': Type.String(),
        'x-apideck-app-id': Type.String(),
        'x-apideck-service-id': Type.String(),
        'x-apideck-downstream-url': Type.String(),
        'x-apideck-downstream-authorization': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
