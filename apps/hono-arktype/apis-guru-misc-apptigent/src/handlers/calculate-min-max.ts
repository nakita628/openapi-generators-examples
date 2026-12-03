import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateMinMaxSchema } from '../components'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  sValidator('json', InputCalculateMinMaxSchema),
  (c) => { throw new Error('Not implemented') },
)
