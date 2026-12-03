import { Hono } from 'hono'
import { postQueryXMLHandler } from '../routes'

export const queryXmlHandler = new Hono().post(
  '/QueryXML',
  postQueryXMLHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
