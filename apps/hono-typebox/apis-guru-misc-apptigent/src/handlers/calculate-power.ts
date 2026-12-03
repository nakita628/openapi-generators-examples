import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculatePowerSchema } from '../components'

export const calculatePowerHandler = new Hono().post(
  '/CalculatePower',
  tbValidator('json', InputCalculatePowerSchema),
  (c) => { throw new Error('Not implemented') },
)
