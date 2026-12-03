import { Hono } from 'hono'
import { deleteDeleteImagePipelineImagePipelineArnHandler } from '../routes'

export const deleteImagePipelineImagePipelineArnHandler = new Hono().delete(
  '/DeleteImagePipeline#imagePipelineArn',
  deleteDeleteImagePipelineImagePipelineArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
