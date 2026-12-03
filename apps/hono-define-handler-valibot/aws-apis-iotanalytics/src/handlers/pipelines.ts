import { Hono } from 'hono'
import {
  deletePipelinesPipelineNameReprocessingReprocessingIdHandler,
  getPipelinesHandler,
  postPipelinesHandler,
  getPipelinesPipelineNameHandler,
  putPipelinesPipelineNameHandler,
  deletePipelinesPipelineNameHandler,
  postPipelinesPipelineNameReprocessingHandler,
} from '../routes'

export const pipelinesHandler = new Hono()
  .delete(
    '/pipelines/:pipelineName/reprocessing/:reprocessingId',
    deletePipelinesPipelineNameReprocessingReprocessingIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/pipelines',
    getPipelinesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pipelines',
    postPipelinesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pipelines/:pipelineName',
    getPipelinesPipelineNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/pipelines/:pipelineName',
    putPipelinesPipelineNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/pipelines/:pipelineName',
    deletePipelinesPipelineNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pipelines/:pipelineName/reprocessing',
    postPipelinesPipelineNameReprocessingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
