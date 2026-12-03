import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    sValidator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id': 'string',
        'x-apideck-downstream-url': 'string',
        'x-apideck-downstream-authorization?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
