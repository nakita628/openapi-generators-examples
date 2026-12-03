import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateExporterRequestSchema } from '../components'

export const otelHandler = new Hono()
  .get('/otel/exporters', sValidator('query', type({ 'org-id': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/otel/exporters', sValidator('json', CreateExporterRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/otel/exporters/:otel_exporter_id',
    sValidator('param', type({ otel_exporter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
