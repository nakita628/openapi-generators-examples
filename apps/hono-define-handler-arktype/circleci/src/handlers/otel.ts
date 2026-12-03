import { Hono } from 'hono'
import {
  getOtelExportersHandler,
  postOtelExportersHandler,
  deleteOtelExportersOtelExporterIdHandler,
} from '../routes'

export const otelHandler = new Hono()
  .get(
    '/otel/exporters',
    getOtelExportersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/otel/exporters',
    postOtelExportersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/otel/exporters/:otel_exporter_id',
    deleteOtelExportersOtelExporterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
