import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DashboardElementSchema } from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dashboards', sValidator('json', DashboardElementSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    sValidator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
