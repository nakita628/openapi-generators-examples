import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateLogarithmHandler = new Hono().post(
  '/CalculateLogarithm',
  tbValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
