import { Hono } from 'hono'
import { postConvertAngleHandler } from '../routes'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  postConvertAngleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
