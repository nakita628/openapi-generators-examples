import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateAdditionHandler = new Hono().post(
  '/CalculateAddition',
  sValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
