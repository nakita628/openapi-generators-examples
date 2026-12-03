import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CommPrefsInputSchema } from '../components'

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  sValidator('json', Schema.toStandardSchemaV1(CommPrefsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
