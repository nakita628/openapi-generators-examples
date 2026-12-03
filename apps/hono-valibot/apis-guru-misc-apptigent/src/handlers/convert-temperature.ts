import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertTemperatureSchema } from '../components'

export const convertTemperatureHandler = new Hono().post(
  '/ConvertTemperature',
  sValidator('json', InputConvertTemperatureSchema),
  (c) => { throw new Error('Not implemented') },
)
