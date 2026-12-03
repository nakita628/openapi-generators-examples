import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get('/datasources', (c) => { throw new Error('Not implemented') })
  .put('/datasources', tbValidator('json', DatasourceSchema), (c) => { throw new Error('Not implemented') })
  .post('/datasources/reload', (c) => { throw new Error('Not implemented') })
  .post(
    '/datasources/reload/:datasourceId',
    tbValidator(
      'param',
      Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    tbValidator(
      'param',
      Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    tbValidator(
      'param',
      Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
    ),
    tbValidator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    tbValidator(
      'param',
      Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
