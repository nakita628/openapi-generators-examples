import { Hono } from 'hono'
import { putCreateImagePipelineHandler } from '../routes'

export const createImagePipelineHandler = new Hono().put(
  '/CreateImagePipeline',
  putCreateImagePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
