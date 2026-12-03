import { Hono } from 'hono'
import { putUpdateImagePipelineHandler } from '../routes'

export const updateImagePipelineHandler = new Hono().put(
  '/UpdateImagePipeline',
  putUpdateImagePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
