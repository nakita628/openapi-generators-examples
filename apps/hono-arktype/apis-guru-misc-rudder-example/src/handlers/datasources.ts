import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get('/datasources', (c) => { throw new Error('Not implemented') })
  .put('/datasources', sValidator('json', DatasourceSchema), (c) => { throw new Error('Not implemented') })
  .post('/datasources/reload', (c) => { throw new Error('Not implemented') })
  .post(
    '/datasources/reload/:datasourceId',
    sValidator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    sValidator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    sValidator('param', type({ datasourceId: 'string' })),
    sValidator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    sValidator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
