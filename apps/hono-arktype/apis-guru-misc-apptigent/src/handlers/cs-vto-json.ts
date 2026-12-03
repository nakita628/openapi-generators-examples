import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCsvConversionJSONSchema } from '../components'

export const csVtoJsonHandler = new Hono().post(
  '/CSVtoJSON',
  sValidator('json', InputCsvConversionJSONSchema),
  (c) => { throw new Error('Not implemented') },
)
