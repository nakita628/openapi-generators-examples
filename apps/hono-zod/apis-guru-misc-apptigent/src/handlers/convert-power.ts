import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertPowerSchema } from '../components'

export const convertPowerHandler = new Hono().post(
  '/ConvertPower',
  sValidator('json', InputConvertPowerSchema),
  (c) => { throw new Error('Not implemented') },
)
