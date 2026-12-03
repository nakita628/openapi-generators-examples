import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertDurationSchema } from '../components'

export const convertDurationHandler = new Hono().post(
  '/ConvertDuration',
  tbValidator('json', InputConvertDurationSchema),
  (c) => { throw new Error('Not implemented') },
)
