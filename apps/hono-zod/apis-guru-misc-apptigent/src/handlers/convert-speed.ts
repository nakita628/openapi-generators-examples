import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertSpeedSchema } from '../components'

export const convertSpeedHandler = new Hono().post(
  '/ConvertSpeed',
  sValidator('json', InputConvertSpeedSchema),
  (c) => { throw new Error('Not implemented') },
)
