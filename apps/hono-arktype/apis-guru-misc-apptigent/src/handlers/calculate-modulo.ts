import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCalculateNumbersSchema } from '../components'

export const calculateModuloHandler = new Hono().post(
  '/CalculateModulo',
  sValidator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
