import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputXmlConversionJSONSchema } from '../components'

export const xmLtoJsonHandler = new Hono().post(
  '/XMLtoJSON',
  sValidator('json', Schema.toStandardSchemaV1(InputXmlConversionJSONSchema)),
  (c) => { throw new Error('Not implemented') },
)
