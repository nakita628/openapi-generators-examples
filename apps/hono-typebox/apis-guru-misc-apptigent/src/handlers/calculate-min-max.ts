import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateMinMaxSchema } from '../components'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  tbValidator('json', InputCalculateMinMaxSchema),
  (c) => { throw new Error('Not implemented') },
)
