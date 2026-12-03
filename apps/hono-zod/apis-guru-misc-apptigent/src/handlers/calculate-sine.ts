import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumberSchema } from '../components'

export const calculateSineHandler = new Hono().post(
  '/CalculateSine',
  sValidator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
