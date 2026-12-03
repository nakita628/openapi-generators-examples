import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get('/datasources', (c) => { throw new Error('Not implemented') })
  .put('/datasources', sValidator('json', Schema.toStandardSchemaV1(DatasourceSchema)), (c) => { throw new Error('Not implemented') })
  .post('/datasources/reload', (c) => { throw new Error('Not implemented') })
  .post(
    '/datasources/reload/:datasourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DatasourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
