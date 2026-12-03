import { Hono } from 'hono'
import { getMetadataDimensionsHandler, getMetadataMetricsHandler } from '../routes'

export const metadataHandler = new Hono()
  .get(
    '/metadata/dimensions',
    getMetadataDimensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata/metrics',
    getMetadataMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
