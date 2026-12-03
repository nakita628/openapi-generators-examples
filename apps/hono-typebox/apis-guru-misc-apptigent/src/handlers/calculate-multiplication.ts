import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateMultiplicationHandler = new Hono().post(
  '/CalculateMultiplication',
  tbValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
