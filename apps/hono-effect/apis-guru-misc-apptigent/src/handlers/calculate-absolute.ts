import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateNumberSchema } from '../components'

export const calculateAbsoluteHandler = new Hono().post(
  '/CalculateAbsolute',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateNumberSchema)),
  (c) => { throw new Error('Not implemented') },
)
