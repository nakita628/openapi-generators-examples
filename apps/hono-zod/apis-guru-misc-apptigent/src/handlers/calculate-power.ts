import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculatePowerSchema } from '../components'

export const calculatePowerHandler = new Hono().post(
  '/CalculatePower',
  sValidator('json', InputCalculatePowerSchema),
  (c) => { throw new Error('Not implemented') },
)
