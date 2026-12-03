import { Hono } from 'hono'
import { postEmployersSearchHandler } from '../routes'

export const employersHandler = new Hono().post(
  '/employers/search',
  postEmployersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
