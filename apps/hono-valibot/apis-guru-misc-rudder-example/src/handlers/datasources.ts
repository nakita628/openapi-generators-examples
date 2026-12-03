import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get('/datasources', (c) => { throw new Error('Not implemented') })
  .put('/datasources', sValidator('json', DatasourceSchema), (c) => { throw new Error('Not implemented') })
  .post('/datasources/reload', (c) => { throw new Error('Not implemented') })
  .post(
    '/datasources/reload/:datasourceId',
    sValidator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    sValidator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
