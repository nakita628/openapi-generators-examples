import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputJsonConversionXMLSchema } from '../components'

export const jsoNtoXmlHandler = new Hono().post(
  '/JSONtoXML',
  sValidator('json', InputJsonConversionXMLSchema),
  (c) => { throw new Error('Not implemented') },
)
