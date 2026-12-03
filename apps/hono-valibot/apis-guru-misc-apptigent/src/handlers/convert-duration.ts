import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertDurationSchema } from '../components'

export const convertDurationHandler = new Hono().post(
  '/ConvertDuration',
  sValidator('json', InputConvertDurationSchema),
  (c) => { throw new Error('Not implemented') },
)
