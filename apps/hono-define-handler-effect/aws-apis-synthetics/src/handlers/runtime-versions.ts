import { Hono } from 'hono'
import { postRuntimeVersionsHandler } from '../routes'

export const runtimeVersionsHandler = new Hono().post(
  '/runtime-versions',
  postRuntimeVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
