import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCsvConversionJSONSchema } from '../components'

export const csVtoJsonHandler = new Hono().post(
  '/CSVtoJSON',
  sValidator('json', Schema.toStandardSchemaV1(InputCsvConversionJSONSchema)),
  (c) => { throw new Error('Not implemented') },
)
