import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CommPrefsInputSchema } from '../components'

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  tbValidator('json', CommPrefsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
