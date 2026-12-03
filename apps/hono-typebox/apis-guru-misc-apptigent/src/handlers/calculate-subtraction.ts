import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateSubtractionHandler = new Hono().post(
  '/CalculateSubtraction',
  tbValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
