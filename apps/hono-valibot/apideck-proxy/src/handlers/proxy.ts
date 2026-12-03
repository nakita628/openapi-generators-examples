import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.string(),
        'x-apideck-downstream-url': v.string(),
        'x-apideck-downstream-authorization': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
