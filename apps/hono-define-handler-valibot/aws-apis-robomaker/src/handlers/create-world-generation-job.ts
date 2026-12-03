import { Hono } from 'hono'
import { postCreateWorldGenerationJobHandler } from '../routes'

export const createWorldGenerationJobHandler = new Hono().post(
  '/createWorldGenerationJob',
  postCreateWorldGenerationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
