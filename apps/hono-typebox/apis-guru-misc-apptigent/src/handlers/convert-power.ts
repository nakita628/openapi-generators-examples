import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertPowerSchema } from '../components'

export const convertPowerHandler = new Hono().post(
  '/ConvertPower',
  tbValidator('json', InputConvertPowerSchema),
  (c) => { throw new Error('Not implemented') },
)
