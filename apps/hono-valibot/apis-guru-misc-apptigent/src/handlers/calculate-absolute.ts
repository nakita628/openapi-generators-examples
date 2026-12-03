import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateAbsoluteHandler = new Hono().post(
  '/CalculateAbsolute',
  sValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
