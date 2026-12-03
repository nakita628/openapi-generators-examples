import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateModuloHandler = new Hono().post(
  '/CalculateModulo',
  tbValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
