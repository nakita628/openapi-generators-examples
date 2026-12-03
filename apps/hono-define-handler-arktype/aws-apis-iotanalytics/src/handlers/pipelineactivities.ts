import { Hono } from 'hono'
import { postPipelineactivitiesRunHandler } from '../routes'

export const pipelineactivitiesHandler = new Hono().post(
  '/pipelineactivities/run',
  postPipelineactivitiesRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
