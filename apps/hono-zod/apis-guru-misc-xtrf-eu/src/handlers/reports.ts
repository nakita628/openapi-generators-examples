import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportsHandler = new Hono()
  .post('/reports/export/xml', (c) => { throw new Error('Not implemented') })
  .post('/reports/import/xml', (c) => { throw new Error('Not implemented') })
  .delete(
    '/reports/:reportId',
    sValidator('param', z.object({ reportId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:reportId/duplicate',
    sValidator('param', z.object({ reportId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reports/:reportId/preferred',
    sValidator('param', z.object({ reportId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:reportId/result/csv',
    sValidator('param', z.object({ reportId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:reportId/result/printerFriendly',
    sValidator('param', z.object({ reportId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
