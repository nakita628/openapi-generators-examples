import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputXmlConversionJSONSchema } from '../components'

export const xmLtoJsonHandler = new Hono().post(
  '/XMLtoJSON',
  tbValidator('json', InputXmlConversionJSONSchema),
  (c) => { throw new Error('Not implemented') },
)
