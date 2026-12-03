import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputRequestSchema } from '../components'

export const inputHandler = new Hono().post(
  '/input',
  sValidator('json', Schema.toStandardSchemaV1(InputRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
