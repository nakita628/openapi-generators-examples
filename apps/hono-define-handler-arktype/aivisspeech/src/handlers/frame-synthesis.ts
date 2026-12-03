import { Hono } from 'hono'
import { postFrameSynthesisHandler } from '../routes'

export const frameSynthesisHandler = new Hono().post(
  '/frame_synthesis',
  postFrameSynthesisHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
