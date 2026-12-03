import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateAdditionHandler = new Hono().post(
  '/CalculateAddition',
  tbValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
