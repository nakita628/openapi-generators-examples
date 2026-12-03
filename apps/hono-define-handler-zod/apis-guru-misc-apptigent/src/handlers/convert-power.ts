import { Hono } from 'hono'
import { postConvertPowerHandler } from '../routes'

export const convertPowerHandler = new Hono().post(
  '/ConvertPower',
  postConvertPowerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
