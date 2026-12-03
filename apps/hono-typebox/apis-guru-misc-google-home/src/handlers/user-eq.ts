import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SetEqualizerValuesRequestSchema } from '../components'

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  tbValidator('json', SetEqualizerValuesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
