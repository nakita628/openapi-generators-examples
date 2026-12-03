import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono()
  .get(
    '/providers/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/persons/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/persons/:personId',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/persons/:personId',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/persons/:personId/contact',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/persons/:personId/customFields',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/persons/:personId/notification/invitation',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/priceLists/:priceListId',
    sValidator('param', z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ embed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/providers/:providerId',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/address',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/competencies',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/contact',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/correspondenceAddress',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId/customFields',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/providers/:providerId/notification/invitation',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
