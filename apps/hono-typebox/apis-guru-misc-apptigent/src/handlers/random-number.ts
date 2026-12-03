import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputNumberRangeSchema } from '../components'

export const randomNumberHandler = new Hono().post(
  '/RandomNumber',
  tbValidator('json', InputNumberRangeSchema),
  (c) => { throw new Error('Not implemented') },
)
