import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCsvConversionJSONSchema } from '../components'

export const csVtoJsonHandler = new Hono().post(
  '/CSVtoJSON',
  tbValidator('json', InputCsvConversionJSONSchema),
  (c) => { throw new Error('Not implemented') },
)
