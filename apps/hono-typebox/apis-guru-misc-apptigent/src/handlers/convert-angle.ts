import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertAngleSchema } from '../components'

export const convertAngleHandler = new Hono().post(
  '/ConvertAngle',
  tbValidator('json', InputConvertAngleSchema),
  (c) => { throw new Error('Not implemented') },
)
