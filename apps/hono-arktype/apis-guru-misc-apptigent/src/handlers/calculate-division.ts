import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateDivisionHandler = new Hono().post(
  '/CalculateDivision',
  sValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
