import { Hono } from 'hono'
import { postCreateuploadurlIndexHandler } from '../routes'

export const createuploadurlHandler = new Hono().post(
  '/createuploadurl/',
  postCreateuploadurlIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
