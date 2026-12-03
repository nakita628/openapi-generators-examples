import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get('/datasources', (c) => { throw new Error('Not implemented') })
  .put('/datasources', sValidator('json', DatasourceSchema), (c) => { throw new Error('Not implemented') })
  .post('/datasources/reload', (c) => { throw new Error('Not implemented') })
  .post(
    '/datasources/reload/:datasourceId',
    sValidator(
      'param',
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
    ),
    sValidator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
