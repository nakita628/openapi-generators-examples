import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertAngleSchema } from '../components'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  sValidator('json', InputConvertAngleSchema),
  (c) => { throw new Error('Not implemented') },
)
