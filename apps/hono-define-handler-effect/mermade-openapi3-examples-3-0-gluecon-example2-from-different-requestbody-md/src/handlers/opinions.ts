import { Hono } from 'hono'
import { postOpinionsHandler } from '../routes'

export const opinionsHandler = new Hono().post(
  '/opinions',
  postOpinionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
