import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputJsonConversionXMLSchema } from '../components'

export const jsoNtoXmlHandler = new Hono().post(
  '/JSONtoXML',
  tbValidator('json', InputJsonConversionXMLSchema),
  (c) => { throw new Error('Not implemented') },
)
