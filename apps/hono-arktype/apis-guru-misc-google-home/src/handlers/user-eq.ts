import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SetEqualizerValuesRequestSchema } from '../components'

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  sValidator('json', SetEqualizerValuesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
