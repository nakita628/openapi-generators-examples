import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
} from '../components'

export const browserHandler = new Hono()
  .get(
    '/browser',
    sValidator(
      'query',
      z.object({
        viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        additionalOrder: z.string().exactOptional(),
        useDeferredColumns: z.string().exactOptional(),
        maxRows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/csv',
    sValidator(
      'query',
      z.object({
        viewId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        separator: z.string().exactOptional(),
        secondarySeparator: z.string().exactOptional(),
        additionalOrder: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className',
    sValidator('param', z.object({ className: z.string() })),
    sValidator('query', z.object({ placeName: z.string().default('default').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      z.object({ className: z.string(), viewId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ placeName: z.string().default('default').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      z.object({ className: z.string(), viewId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        'place name (denotes specific place in system with the table)': z
          .string()
          .default('default')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/for/:className',
    sValidator('param', z.object({ className: z.string() })),
    sValidator('query', z.object({ placeName: z.string().default('default').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/for/:className',
    sValidator('param', z.object({ className: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId/columns/:columnName',
    sValidator(
      'param',
      z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      z.object({ viewId: z.coerce.bigint().pipe(z.int64()), columnName: z.string() }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/filter',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter/:filterProperty',
    sValidator(
      'param',
      z.object({ viewId: z.coerce.bigint().pipe(z.int64()), filterProperty: z.string() }),
    ),
    sValidator('json', FilterPropertyDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/order',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/order',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/permissions',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/permissions',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', PermissionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SettingsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings/local',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings/local',
    sValidator('param', z.object({ viewId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', LocalSettingsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
