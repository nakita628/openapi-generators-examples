import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const proxyHandler = new Hono()
  .get(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy',
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string(),
        'x-apideck-downstream-url': z.string(),
        'x-apideck-downstream-authorization': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
