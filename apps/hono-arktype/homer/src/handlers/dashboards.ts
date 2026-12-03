import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DashboardElementSchema } from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dashboards', sValidator('json', DashboardElementSchema), (c) => { throw new Error('Not implemented') })
  .get('/dashboards/:dashboardId', sValidator('param', type({ dashboardId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string' })),
    sValidator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
