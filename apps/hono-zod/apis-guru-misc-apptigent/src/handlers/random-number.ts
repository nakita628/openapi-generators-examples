import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputNumberRangeSchema } from '../components'

export const randomNumberHandler = new Hono().post(
  '/RandomNumber',
  sValidator('json', InputNumberRangeSchema),
  (c) => { throw new Error('Not implemented') },
)
