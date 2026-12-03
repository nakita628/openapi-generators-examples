import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertDistanceSchema } from '../components'

export const convertDistanceHandler = new Hono().post(
  '/ConvertDistance',
  sValidator('json', InputConvertDistanceSchema),
  (c) => { throw new Error('Not implemented') },
)
