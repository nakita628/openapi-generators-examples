import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCaseConversionSchema } from '../components'

export const convertCaseHandler = new Hono().post(
  '/ConvertCase',
  sValidator('json', Schema.toStandardSchemaV1(InputCaseConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
