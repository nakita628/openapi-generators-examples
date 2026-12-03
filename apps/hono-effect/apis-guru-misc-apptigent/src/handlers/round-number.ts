import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCalculateNumberSchema } from '../components'

export const roundNumberHandler = new Hono().post(
  '/RoundNumber',
  sValidator('json', Schema.toStandardSchemaV1(InputCalculateNumberSchema)),
  (c) => { throw new Error('Not implemented') },
)
