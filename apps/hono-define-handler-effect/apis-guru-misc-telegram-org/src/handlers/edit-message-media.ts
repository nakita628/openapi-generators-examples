import { Hono } from 'hono'
import { postEditMessageMediaHandler } from '../routes'

export const editMessageMediaHandler = new Hono().post(
  '/editMessageMedia',
  postEditMessageMediaHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
