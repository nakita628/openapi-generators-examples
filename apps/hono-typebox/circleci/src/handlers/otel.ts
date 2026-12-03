import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateExporterRequestSchema } from '../components'

export const otelHandler = new Hono()
  .get(
    '/otel/exporters',
    tbValidator('query', Type.Object({ 'org-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/otel/exporters', tbValidator('json', CreateExporterRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/otel/exporters/:otel_exporter_id',
    tbValidator('param', Type.Object({ otel_exporter_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
