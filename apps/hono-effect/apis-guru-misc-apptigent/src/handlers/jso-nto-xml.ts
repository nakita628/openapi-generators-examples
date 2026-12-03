import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputJsonConversionXMLSchema } from '../components'

export const jsoNtoXmlHandler = new Hono().post(
  '/JSONtoXML',
  sValidator('json', Schema.toStandardSchemaV1(InputJsonConversionXMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
