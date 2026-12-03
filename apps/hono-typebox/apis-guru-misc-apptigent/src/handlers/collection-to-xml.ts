import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionConversionXMLSchema } from '../components'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  tbValidator('json', InputCollectionConversionXMLSchema),
  (c) => { throw new Error('Not implemented') },
)
