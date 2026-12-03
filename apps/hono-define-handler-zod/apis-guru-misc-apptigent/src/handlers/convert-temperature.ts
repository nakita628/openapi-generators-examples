import { Hono } from 'hono'
import { postConvertTemperatureHandler } from '../routes'

export const convertTemperatureHandler = new Hono().post(
  '/ConvertTemperature',
  postConvertTemperatureHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
