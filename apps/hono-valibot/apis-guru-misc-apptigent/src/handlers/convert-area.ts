import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertAreaSchema } from '../components'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  sValidator('json', InputConvertAreaSchema),
  (c) => { throw new Error('Not implemented') },
)
