import { Hono } from 'hono'
import { getGetImagePipelineImagePipelineArnHandler } from '../routes'

export const getImagePipelineImagePipelineArnHandler = new Hono().get(
  '/GetImagePipeline#imagePipelineArn',
  getGetImagePipelineImagePipelineArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
