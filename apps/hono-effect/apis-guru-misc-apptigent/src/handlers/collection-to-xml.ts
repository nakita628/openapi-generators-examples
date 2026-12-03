import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionConversionXMLSchema } from '../components'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionConversionXMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
