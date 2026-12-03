import { Hono } from 'hono'
import { postSetupCommPrefsHandler } from '../routes'

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  postSetupCommPrefsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
