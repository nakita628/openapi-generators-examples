import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertSpeedSchema } from '../components'

export const convertSpeedHandler = new Hono().post(
  '/ConvertSpeed',
  tbValidator('json', InputConvertSpeedSchema),
  (c) => { throw new Error('Not implemented') },
)
