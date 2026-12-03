import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertWeightSchema } from '../components'

export const convertWeightHandler = new Hono().post(
  '/ConvertWeight',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertWeightSchema)),
  (c) => { throw new Error('Not implemented') },
)
