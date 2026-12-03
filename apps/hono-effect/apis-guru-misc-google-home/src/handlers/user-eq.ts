import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SetEqualizerValuesRequestSchema } from '../components'

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  sValidator('json', Schema.toStandardSchemaV1(SetEqualizerValuesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
