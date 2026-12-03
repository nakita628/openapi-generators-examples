import { Hono } from 'hono'
import { postConnectWavesHandler } from '../routes'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  postConnectWavesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
