import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputGenerateUniqueIDSchema } from '../components'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  sValidator('json', Schema.toStandardSchemaV1(InputGenerateUniqueIDSchema)),
  (c) => { throw new Error('Not implemented') },
)
