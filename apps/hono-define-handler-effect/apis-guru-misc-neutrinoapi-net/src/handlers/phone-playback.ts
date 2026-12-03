import { Hono } from 'hono'
import { postPhonePlaybackHandler } from '../routes'

export const phonePlaybackHandler = new Hono().post(
  '/phone-playback',
  postPhonePlaybackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
