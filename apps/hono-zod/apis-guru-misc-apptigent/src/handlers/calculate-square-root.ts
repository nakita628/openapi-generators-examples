import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateSquareRootHandler = new Hono().post(
  '/CalculateSquareRoot',
  sValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
