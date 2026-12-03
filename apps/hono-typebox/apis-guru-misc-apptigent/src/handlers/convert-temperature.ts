import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertTemperatureSchema } from '../components'

export const convertTemperatureHandler = new Hono().post(
  '/ConvertTemperature',
  tbValidator('json', InputConvertTemperatureSchema),
  (c) => { throw new Error('Not implemented') },
)
