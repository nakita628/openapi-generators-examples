import { Hono } from 'hono'
import {
  getIngestGeoipDatabaseIdHandler,
  putIngestGeoipDatabaseIdHandler,
  deleteIngestGeoipDatabaseIdHandler,
  getIngestIpLocationDatabaseIdHandler,
  putIngestIpLocationDatabaseIdHandler,
  deleteIngestIpLocationDatabaseIdHandler,
  getIngestPipelineIdHandler,
  putIngestPipelineIdHandler,
  deleteIngestPipelineIdHandler,
  getIngestGeoipStatsHandler,
  getIngestGeoipDatabaseHandler,
  getIngestIpLocationDatabaseHandler,
  getIngestPipelineHandler,
  getIngestProcessorGrokHandler,
  getIngestPipelineSimulateHandler,
  postIngestPipelineSimulateHandler,
  getIngestPipelineIdSimulateHandler,
  postIngestPipelineIdSimulateHandler,
  getIngestSimulateHandler,
  postIngestSimulateHandler,
  getIngestIndexSimulateHandler,
  postIngestIndexSimulateHandler,
} from '../routes'

export const ingestHandler = new Hono()
  .get(
    '/_ingest/geoip/database/:id',
    getIngestGeoipDatabaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ingest/geoip/database/:id',
    putIngestGeoipDatabaseIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ingest/geoip/database/:id',
    deleteIngestGeoipDatabaseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/ip_location/database/:id',
    getIngestIpLocationDatabaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ingest/ip_location/database/:id',
    putIngestIpLocationDatabaseIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    deleteIngestIpLocationDatabaseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/pipeline/:id',
    getIngestPipelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ingest/pipeline/:id',
    putIngestPipelineIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ingest/pipeline/:id',
    deleteIngestPipelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/geoip/stats',
    getIngestGeoipStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/geoip/database',
    getIngestGeoipDatabaseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/ip_location/database',
    getIngestIpLocationDatabaseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/pipeline',
    getIngestPipelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/processor/grok',
    getIngestProcessorGrokHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/pipeline/_simulate',
    getIngestPipelineSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ingest/pipeline/_simulate',
    postIngestPipelineSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    getIngestPipelineIdSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    postIngestPipelineIdSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/_simulate',
    getIngestSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ingest/_simulate',
    postIngestSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/:index/_simulate',
    getIngestIndexSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ingest/:index/_simulate',
    postIngestIndexSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
