import { Hono } from 'hono'
import { postSendAudioHandler } from '../routes'

export const sendAudioHandler = new Hono().post(
  '/sendAudio',
  postSendAudioHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
