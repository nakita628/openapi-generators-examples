import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateNumberSchema } from '../components'

export const calculateTangentHandler = new Hono().post(
  '/CalculateTangent',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateNumberSchema)),
  (c) => { throw new Error('Not implemented') },
)
