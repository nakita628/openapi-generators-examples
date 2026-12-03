import { Hono } from 'hono'
import { postListImagePipelineImagesHandler } from '../routes'

export const listImagePipelineImagesHandler = new Hono().post(
  '/ListImagePipelineImages',
  postListImagePipelineImagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
