import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculatePowerSchema } from '../components'

export const calculatePowerHandler = new Hono().post(
  '/CalculatePower',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculatePowerSchema)),
  (c) => { throw new Error('Not implemented') },
)
