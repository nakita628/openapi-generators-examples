import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateMultiplicationHandler = new Hono().post(
  '/CalculateMultiplication',
  sValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
