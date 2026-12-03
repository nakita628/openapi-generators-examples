import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DashboardElementSchema } from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    tbValidator(
      'query',
      Type.Object({
        'page[limit]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[cursor]': Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dashboards', tbValidator('json', DashboardElementSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    tbValidator('json', DashboardElementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
