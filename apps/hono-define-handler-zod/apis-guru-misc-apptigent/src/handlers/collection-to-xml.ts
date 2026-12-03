import { Hono } from 'hono'
import { postCollectionToXMLHandler } from '../routes'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  postCollectionToXMLHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
