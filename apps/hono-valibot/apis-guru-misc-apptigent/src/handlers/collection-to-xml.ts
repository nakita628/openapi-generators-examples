import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionConversionXMLSchema } from '../components'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  sValidator('json', InputCollectionConversionXMLSchema),
  (c) => { throw new Error('Not implemented') },
)
