import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputVerifyHashSchema } from '../components'

export const verifyHashHandler = new Hono().post(
  '/VerifyHash',
  sValidator('json', Schema.toStandardSchemaV1(InputVerifyHashSchema)),
  (c) => { throw new Error('Not implemented') },
)
