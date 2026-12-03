import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateNumbersSchema } from '../components'

export const calculateModuloHandler = new Hono().post(
  '/CalculateModulo',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateNumbersSchema)),
  (c) => { throw new Error('Not implemented') },
)
