import { Hono } from 'hono'
import { postCalculatePowerHandler } from '../routes'

export const calculatePowerHandler = new Hono().post(
  '/CalculatePower',
  postCalculatePowerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
