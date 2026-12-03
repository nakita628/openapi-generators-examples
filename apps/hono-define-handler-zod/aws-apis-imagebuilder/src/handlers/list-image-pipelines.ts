import { Hono } from 'hono'
import { postListImagePipelinesHandler } from '../routes'

export const listImagePipelinesHandler = new Hono().post(
  '/ListImagePipelines',
  postListImagePipelinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
