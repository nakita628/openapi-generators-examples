import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertDistanceSchema } from '../components'

export const convertDistanceHandler = new Hono().post(
  '/ConvertDistance',
  tbValidator('json', InputConvertDistanceSchema),
  (c) => { throw new Error('Not implemented') },
)
