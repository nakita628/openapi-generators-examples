import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateCosineHandler = new Hono().post(
  '/CalculateCosine',
  tbValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
