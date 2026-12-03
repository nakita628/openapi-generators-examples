import { Hono } from 'hono'
import { postTracesHandler } from '../routes'

export const tracesHandler = new Hono().post(
  '/Traces',
  postTracesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
