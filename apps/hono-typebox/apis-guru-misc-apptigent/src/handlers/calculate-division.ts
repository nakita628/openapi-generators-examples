import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateDivisionHandler = new Hono().post(
  '/CalculateDivision',
  tbValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
