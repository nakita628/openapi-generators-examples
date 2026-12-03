import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateExporterRequestSchema } from '../components'

export const otelHandler = new Hono()
  .get('/otel/exporters', sValidator('query', z.object({ 'org-id': z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/otel/exporters', sValidator('json', CreateExporterRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/otel/exporters/:otel_exporter_id',
    sValidator('param', z.object({ otel_exporter_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
