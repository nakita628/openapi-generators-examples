import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputGenerateHashSchema } from '../components'

export const generateHashHandler = new Hono().post(
  '/GenerateHash',
  sValidator('json', Schema.toStandardSchemaV1(InputGenerateHashSchema)),
  (c) => { throw new Error('Not implemented') },
)
