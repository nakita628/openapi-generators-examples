import { Hono } from 'hono'
import { postCancelWorldGenerationJobHandler } from '../routes'

export const cancelWorldGenerationJobHandler = new Hono().post(
  '/cancelWorldGenerationJob',
  postCancelWorldGenerationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
