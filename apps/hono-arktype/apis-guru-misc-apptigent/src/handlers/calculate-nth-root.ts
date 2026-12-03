import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateNthRootHandler = new Hono().post(
  '/CalculateNthRoot',
  sValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
