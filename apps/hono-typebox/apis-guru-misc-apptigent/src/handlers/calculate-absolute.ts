import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateAbsoluteHandler = new Hono().post(
  '/CalculateAbsolute',
  tbValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
