import { Hono } from 'hono'
import { postSingFrameVolumeHandler } from '../routes'

export const singFrameVolumeHandler = new Hono().post(
  '/sing_frame_volume',
  postSingFrameVolumeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
