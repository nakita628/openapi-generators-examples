import { Hono } from 'hono'
import {
  getPipelineHandler,
  postPipelineContinueHandler,
  getPipelinePipelineIdHandler,
  getPipelinePipelineIdConfigHandler,
  getPipelinePipelineIdWorkflowHandler,
  getPipelinePipelineIdValuesHandler,
} from '../routes'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    getPipelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pipeline/continue',
    postPipelineContinueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pipeline/:pipeline-id',
    getPipelinePipelineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pipeline/:pipeline-id/config',
    getPipelinePipelineIdConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    getPipelinePipelineIdWorkflowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pipeline/:pipeline_id/values',
    getPipelinePipelineIdValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
