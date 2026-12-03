import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateCosineHandler = new Hono().post(
  '/CalculateCosine',
  sValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
