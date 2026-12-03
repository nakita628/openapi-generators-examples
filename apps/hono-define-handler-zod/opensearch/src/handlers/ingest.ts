import { Hono } from 'hono'
import {
  getIngestPipelineHandler,
  getIngestPipelineSimulateHandler,
  postIngestPipelineSimulateHandler,
  getIngestPipelineIdHandler,
  putIngestPipelineIdHandler,
  deleteIngestPipelineIdHandler,
  getIngestPipelineIdSimulateHandler,
  postIngestPipelineIdSimulateHandler,
  getIngestProcessorGrokHandler,
} from '../routes'

export const ingestHandler = new Hono()
  .get(
    '/_ingest/pipeline',
    getIngestPipelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
    '/_ingest/pipeline/:id/_simulate',
    getIngestPipelineIdSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    postIngestPipelineIdSimulateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ingest/processor/grok',
    getIngestProcessorGrokHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
