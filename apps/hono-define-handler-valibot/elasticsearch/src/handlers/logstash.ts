import { Hono } from 'hono'
import {
  getLogstashPipelineIdHandler,
  putLogstashPipelineIdHandler,
  deleteLogstashPipelineIdHandler,
  getLogstashPipelineHandler,
} from '../routes'

export const logstashHandler = new Hono()
  .get(
    '/_logstash/pipeline/:id',
    getLogstashPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_logstash/pipeline/:id',
    putLogstashPipelineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_logstash/pipeline/:id',
    deleteLogstashPipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_logstash/pipeline',
    getLogstashPipelineHandler(async (c) => { throw new Error('Not implemented') }),
  )
