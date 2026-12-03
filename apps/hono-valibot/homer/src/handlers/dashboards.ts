import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DashboardElementSchema } from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dashboards', sValidator('json', DashboardElementSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dashboards/:dashboardId',
    sValidator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    sValidator('param', v.object({ dashboardId: v.string() })),
    sValidator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    sValidator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
