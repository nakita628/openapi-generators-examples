import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertAreaSchema } from '../components'

export const convertAreaHandler = new Hono().post(
  '/ConvertArea',
  tbValidator('json', InputConvertAreaSchema),
  (c) => { throw new Error('Not implemented') },
)
