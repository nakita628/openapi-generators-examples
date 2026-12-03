import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputXmlConversionJSONSchema } from '../components'

export const xmLtoJsonHandler = new Hono().post(
  '/XMLtoJSON',
  sValidator('json', InputXmlConversionJSONSchema),
  (c) => { throw new Error('Not implemented') },
)
