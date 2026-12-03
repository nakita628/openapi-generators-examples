import { Hono } from 'hono'
import { postEmulationOutputHandler } from '../routes'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  postEmulationOutputHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
