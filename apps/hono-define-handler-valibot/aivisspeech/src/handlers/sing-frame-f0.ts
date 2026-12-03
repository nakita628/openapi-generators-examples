import { Hono } from 'hono'
import { postSingFrameF0Handler } from '../routes'

export const singFrameF0Handler = new Hono().post(
  '/sing_frame_f0',
  postSingFrameF0Handler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
