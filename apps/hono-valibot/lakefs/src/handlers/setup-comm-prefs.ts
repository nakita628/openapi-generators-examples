import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CommPrefsInputSchema } from '../components'

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  sValidator('json', CommPrefsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
